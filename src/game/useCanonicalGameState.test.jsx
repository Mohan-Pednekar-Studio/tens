import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createInitialGameState } from './engine'
import { serializeSaveForExport } from './storage'
import { decodeOnlineGame, useCanonicalGameState } from './useCanonicalGameState'
import { OnlineSaveError, ONLINE_MAX_LIVE_WINDOW_MS } from 'services/onlineSaveProtocol'

const game = (bits = 0) => {
  const s = createInitialGameState()
  return { ...s, resources: { ...s.resources, base: bits } }
}
const payload = bits => serializeSaveForExport(game(bits))
const change = delta => state => ({ ...state, resources: { ...state.resources, base: state.resources.base + delta } })
const bits = result => result.current.state.resources.base

const ready = ({ revision = 1, value = 10, elapsed = 0, purchaseMode = false } = {}) => ({
  status: 'ready', revision, progress: payload(value), buyUnitMode: purchaseMode,
  confirmed: { revision, progress: payload(value) },
  liveWindow: { fromMs: 1000, observedMs: 1000 + elapsed, elapsedMs: elapsed },
})

const deferred = () => {
  let resolve, reject
  const promise = new Promise((a, b) => { resolve = a; reject = b })
  return { promise, resolve, reject }
}

// A fake transport owns only confirmed snapshots and lets the test explicitly
// lose, delay or acknowledge each submitted checkpoint. No provider or local
// persistence is mocked to report success before this boundary.
const harness = (start = ready()) => {
  let current = start
  const submitted = []
  const pending = []
  const session = {
    view: () => current,
    checkpoint: vi.fn(command => {
      const next = command.reduce(current)
      submitted.push({ command, next })
      const d = deferred()
      pending.push(d)
      return d.promise
    }),
    reset: vi.fn(command => {
      submitted.push({ command, next: { progress: command.progress } })
      const d = deferred()
      pending.push(d)
      return d.promise
    }),
    suspend: vi.fn(),
  }
  const hook = renderHook(
    props => useCanonicalGameState({ initialState: props.initial, session, view: props.view }),
    { initialProps: { initial: game(1), view: current } },
  )
  const update = view => {
    current = view
    hook.rerender({ initial: game(1), view })
  }
  const acknowledge = async () => {
    const next = submitted[submitted.length - 1].next
    const revision = current.revision + 1
    const view = { ...current, ...next, revision, confirmed: { revision, progress: next.progress } }
    await act(async () => {
      update(view)
      pending[pending.length - 1].resolve(view)
    })
  }
  return { ...hook, session, submitted, pending, update, acknowledge, current: () => current }
}

describe('decodeOnlineGame', () => {
  it('decodes a serialized valid save; malformed data fail closed', () => {
    expect(decodeOnlineGame(payload(42)).resources.base).toBe(42)
    expect(() => decodeOnlineGame('{not json')).toThrow(OnlineSaveError)
    try { decodeOnlineGame('{not json') } catch (e) { expect(e.code).toBe('invalid_json') }
  })
})

describe('useCanonicalGameState', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    localStorage.clear()
    vi.spyOn(document, 'visibilityState', 'get').mockReturnValue('visible')
    vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(true)
  })
  afterEach(() => {
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  it('without an authoritative session the local state setter remains independent', () => {
    const hook = renderHook(() => useCanonicalGameState({ initialState: game(3), session: null }))
    try {
      expect(bits(hook.result)).toBe(3)
      act(() => { expect(hook.result.current.dispatch(change(4))).toBe(true) })
      expect(bits(hook.result)).toBe(7)
      expect(hook.result.current.tick(change(1))).toBe(false)
    } finally { hook.unmount() }
  })

  it('uses the initial state without a confirmed snapshot, then only confirmed revisions', () => {
    const hook = harness({ status: 'starting' })
    try {
      expect(bits(hook.result)).toBe(1)
      expect(hook.result.current.dispatch(change(99))).toBe(false)
      act(() => hook.update(ready({ value: 10 })))
      expect(bits(hook.result)).toBe(10)
      act(() => hook.update(ready({ revision: 2, value: 15 })))
      expect(bits(hook.result)).toBe(15)
    } finally { hook.unmount() }
  })

  it('batches ordered actions, exposes no speculative state or local save, then publishes acknowledgement', async () => {
    const hook = harness()
    const write = vi.spyOn(Storage.prototype, 'setItem')
    try {
      await act(async () => {
        expect(hook.result.current.dispatch(change(2))).toBe(true)
        expect(hook.result.current.dispatch(change(5))).toBe(true)
      })
      expect(hook.session.checkpoint).toHaveBeenCalledTimes(1)
      expect(hook.submitted[0].command.expectedRevision).toBe(1)
      expect(decodeOnlineGame(hook.submitted[0].next.progress).resources.base).toBe(17)
      expect(bits(hook.result)).toBe(10)
      expect(write).not.toHaveBeenCalled()
      expect(hook.result.current.dispatch(change(99))).toBe(false)
      await hook.acknowledge()
      expect(bits(hook.result)).toBe(17)
      expect(write).not.toHaveBeenCalled()
      expect(hook.session.checkpoint).toHaveBeenCalledTimes(1)
    } finally { hook.unmount(); write.mockRestore() }
  })

  it('drops pending action on acknowledgement loss; any later confirmed snapshot is authoritative', async () => {
    const hook = harness()
    try {
      await act(async () => { hook.result.current.dispatch(change(8)) })
      expect(bits(hook.result)).toBe(10)
      await act(async () => hook.pending[0].reject(new OnlineSaveError('commit_unconfirmed')))
      expect(bits(hook.result)).toBe(10)
      act(() => hook.update(ready({ revision: 2, value: 11 })))
      expect(bits(hook.result)).toBe(11)
    } finally { hook.unmount() }
  })

  it('rejects stale progress, revision and server-window reducers before applying', async () => {
    const hook = harness()
    try {
      await act(async () => { hook.result.current.dispatch(change(1)) })
      const { reduce } = hook.submitted[0].command
      const current = hook.current()
      for (const altered of [
        { ...current, progress: payload(123) },
        { ...current, revision: 9 },
        { ...current, liveWindow: { ...current.liveWindow, fromMs: 2 } },
        { ...current, liveWindow: { ...current.liveWindow, observedMs: 2 } },
      ]) {
        try { reduce(altered); throw new Error('stale reducer accepted') }
        catch (e) { expect(e).toBeInstanceOf(OnlineSaveError); expect(e.code).toBe('stale_revision') }
      }
      await hook.acknowledge()
    } finally { hook.unmount() }
  })

  it('heartbeat uses the acknowledged elapsed server window rather than local 800 ms', async () => {
    const hook = harness(ready({ elapsed: 125 }))
    const advance = vi.fn((state, ms) => change(ms)(state))
    try {
      act(() => {
        expect(hook.result.current.tick(advance)).toBe(true)
        expect(hook.result.current.tick(advance)).toBe(true)
        vi.advanceTimersByTime(799)
      })
      expect(hook.session.checkpoint).not.toHaveBeenCalled()
      act(() => vi.advanceTimersByTime(1))
      expect(hook.session.checkpoint).toHaveBeenCalledTimes(1)
      expect(hook.submitted[0].command.elapsedMs).toBe(125)
      expect(advance).toHaveBeenCalledWith(expect.any(Object), 125, false, 1125)
      expect(bits(hook.result)).toBe(10)
      await hook.acknowledge()
      expect(bits(hook.result)).toBe(135)
    } finally { hook.unmount() }
  })

  it('settles time using the old buy mode before acknowledging a mode change', async () => {
    const hook = harness(ready({ elapsed: 100, purchaseMode: false }))
    const advance = vi.fn((state, ms) => change(ms)(state))
    try {
      act(() => hook.result.current.tick(advance))
      await act(async () => { expect(hook.result.current.setCanonicalBuyUnitMode(true, change(1))).toBe(true) })
      expect(advance).toHaveBeenCalledWith(expect.any(Object), 100, false, 1100)
      expect(hook.submitted[0].next.buyUnitMode).toBe(true)
      expect(bits(hook.result)).toBe(10)
      await hook.acknowledge()
      expect(bits(hook.result)).toBe(111)
    } finally { hook.unmount() }
  })

  it('clears queued heartbeat and actions when readiness is lost; never catches up local elapsed time', async () => {
    const hook = harness(ready({ elapsed: 100 }))
    try {
      act(() => { hook.result.current.tick(state => change(1)(state)) })
      await act(async () => {
        hook.result.current.dispatch(change(100))
        hook.update({ ...hook.current(), status: 'suspended' })
      })
      act(() => vi.advanceTimersByTime(1600))
      expect(hook.session.checkpoint).not.toHaveBeenCalled()
      expect(bits(hook.result)).toBe(10)
      expect(hook.result.current.dispatch(change(1))).toBe(false)
      act(() => hook.update(ready({ revision: 2, value: 20 })))
      act(() => vi.advanceTimersByTime(1600))
      expect(hook.session.checkpoint).not.toHaveBeenCalled()
      expect(bits(hook.result)).toBe(20)
    } finally { hook.unmount() }
  })

  it('refuses an excessive canonical elapsed window and suspends authority', async () => {
    const hook = harness(ready({ elapsed: ONLINE_MAX_LIVE_WINDOW_MS + 1 }))
    try {
      await act(async () => { hook.result.current.dispatch(change(1)) })
      expect(hook.session.suspend).toHaveBeenCalledTimes(1)
      expect(hook.session.checkpoint).not.toHaveBeenCalled()
      expect(bits(hook.result)).toBe(10)
    } finally { hook.unmount() }
  })

  it('unmount clears any pending heartbeat before timers are restored', () => {
    const hook = harness()
    act(() => hook.result.current.tick(state => state))
    hook.unmount()
    act(() => vi.advanceTimersByTime(1600))
    expect(hook.session.checkpoint).not.toHaveBeenCalled()
  })

  it('confirmed reset drops unsubmitted action and never publishes until the server confirms', async () => {
    const hook = harness()
    try {
      let result
      await act(async () => {
        hook.result.current.dispatch(change(99))
        result = hook.result.current.resetConfirmed(() => game(0))
      })
      expect(hook.session.reset).toHaveBeenCalledTimes(1)
      expect(hook.session.checkpoint).not.toHaveBeenCalled()
      expect(bits(hook.result)).toBe(10)
      await hook.acknowledge()
      expect(await result).toEqual({ ok: true })
      expect(bits(hook.result)).toBe(0)
    } finally { hook.unmount() }
  })
})
