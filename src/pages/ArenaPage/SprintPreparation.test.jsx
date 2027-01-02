import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ThemeProvider } from 'theme'
import { buildDailyCandidate, DAILY_MAX_GENERATION_ATTEMPTS, getPeriodId, readPreparedSprint,
  acceptPreparedSprint, createSprintEntryCache, createTrackedRun, getSprintStartingAutomation, isDailyAutomationOn, startDailyRun, tickDailyRuns } from 'game/dailyChallenges'
import { createInitialGameState } from 'game/engine'
import { DAILY_CHALLENGES_FEATURE } from 'game/layers'
import SprintsTab from './SprintsTab'

// The transport is controllable to put a late reply on the wire. The complete
// payload is the genuine first viable generator candidate, not a mocked recipe.
const generated = (period, id) => {
  for (let attempt = 0; attempt < DAILY_MAX_GENERATION_ATTEMPTS; attempt++) {
    const entry = buildDailyCandidate(period, id, attempt)
    if (entry) return structuredClone(entry)
  }
  return structuredClone(buildDailyCandidate(period, id, 'fallback'))
}
class DeferredWorker {
  static instances = []
  constructor() { DeferredWorker.instances.push(this) }
  postMessage(entries) { this.entries = entries }
  terminate() { this.terminated = true }
  reply(period, id, entry) { this.onmessage({ data: { period, id, entry } }) }
}
const initial = () => {
  const state = createInitialGameState()
  return { ...state, purge: { ...state.purge, count: 1 } }
}
const actions = () => new Proxy({}, { get: (target, key) => target[key] ?? (target[key] = vi.fn()) })
const ui = (state, callbacks, now) => <ThemeProvider mode="dark"><SprintsTab state={state} actions={callbacks} onlineTimeMs={now} /></ThemeProvider>
const open = id => fireEvent.click(screen.getByRole('button', { name: 'open sprint ' + id }))
const dialog = name => screen.getByRole('dialog', { name: name + ' Sprint' })
const close = name => fireEvent.click(within(dialog(name)).getByRole('button', { name: 'Close Sprint details' }))
const lastWorker = () => DeferredWorker.instances.at(-1)

afterEach(() => {
  vi.unstubAllGlobals()
  vi.useRealTimers()
  DAILY_CHALLENGES_FEATURE.enabled = false
  DeferredWorker.instances.length = 0
})

describe('prepared Sprint entry', () => {
  it('opens cold, switches details while loading, then starts the exact real ready definition', () => {
    DAILY_CHALLENGES_FEATURE.enabled = true
    vi.stubGlobal('Worker', DeferredWorker)
    const now = Date.UTC(2027, 0, 2, 12)
    const d = getPeriodId('10m', now), w = getPeriodId('1h', now)
    const daily = generated(d, '10m'), weekly = generated(w, '1h')
    expect(readPreparedSprint(d, '10m')).toBeNull()
    expect(readPreparedSprint(w, '1h')).toBeNull()
    const callbacks = actions(), state = initial()
    render(ui(state, callbacks, now))
    const worker = lastWorker()
    expect(worker.entries).toContainEqual({ period: w, id: '1h' })
    open('10m')
    expect(within(dialog('Daily')).getByRole('status')).toHaveTextContent('Preparing Sprint')
    expect(within(dialog('Daily')).queryByRole('button', { name: 'start sprint 10m' })).toBeNull()
    close('Daily')
    open('1h')
    act(() => worker.reply(d, '10m', daily))
    expect(within(dialog('Weekly')).getByRole('status')).toHaveTextContent('Preparing Sprint')
    expect(within(dialog('Weekly')).queryByText(daily.def.objective.label)).toBeNull()
    act(() => worker.reply(w, '1h', weekly))
    expect(within(dialog('Weekly')).getByText(weekly.def.objective.label)).toBeVisible()
    expect(getSprintStartingAutomation(w, '1h')).toEqual(Object.fromEntries(weekly.def.automations.map(key => [key, isDailyAutomationOn(weekly.startGame, key)])))
    expect(callbacks.dailyStart).not.toHaveBeenCalled()
    close('Weekly')
    open('1h')
    expect(within(dialog('Weekly')).getByText(weekly.def.objective.label)).toBeVisible()
    fireEvent.click(within(dialog('Weekly')).getByRole('button', { name: 'start sprint 1h' }))
    expect(callbacks.dailyStart).toHaveBeenCalledWith('1h', { period: w, automations: {} })
    const actualRun = startDailyRun('1h', now)(state).daily.runs['1h']
    expect(actualRun.def).toEqual(weekly.def)
    expect(actualRun.game).toEqual(weekly.startGame)
    expect(actualRun.startedAt).toBe(now)
  }, 30000)

  it('discards an expired request even if the terminated worker delivers later', () => {
    vi.stubGlobal('Worker', DeferredWorker)
    const now = Date.UTC(2027, 0, 4, 23, 59), later = Date.UTC(2027, 0, 5, 0, 1)
    const old = getPeriodId('10m', now), next = getPeriodId('10m', later)
    const oldEntry = generated(old, '10m'), nextEntry = generated(next, '10m')
    const callbacks = actions(), state = initial()
    const { rerender } = render(ui(state, callbacks, now))
    const first = lastWorker()
    open('10m')
    rerender(ui(state, callbacks, later))
    expect(first.terminated).toBe(true)
    act(() => first.reply(old, '10m', oldEntry))
    expect(readPreparedSprint(old, '10m')).toBeNull()
    expect(within(dialog('Daily')).getByRole('status')).toHaveTextContent('This period ended')
    expect(within(dialog('Daily')).queryByRole('button', { name: 'start sprint 10m' })).toBeNull()
    close('Daily')
    open('10m')
    const second = lastWorker()
    act(() => second.reply(old, '10m', oldEntry))
    expect(readPreparedSprint(old, '10m')).toBeNull()
    act(() => second.reply(next, '10m', nextEntry))
    expect(within(dialog('Daily')).getByText(nextEntry.def.objective.label)).toBeVisible()
    expect(callbacks.dailyStart).not.toHaveBeenCalled()
  }, 30000)

  it('uses the real local generator on worker failure, not a fabricated objective', async () => {
    vi.stubGlobal('Worker', DeferredWorker)
    const now = Date.UTC(2027, 0, 11, 12), period = getPeriodId('10m', now)
    const expected = generated(period, '10m')
    const callbacks = actions()
    render(ui(initial(), callbacks, now))
    open('10m')
    expect(within(dialog('Daily')).getByRole('status')).toHaveTextContent('Preparing Sprint')
    act(() => lastWorker().onerror())
    expect(await within(dialog('Daily')).findByText(expected.def.objective.label, {}, { timeout: 15000 })).toBeVisible()
    expect(readPreparedSprint(period, '10m')).toEqual(expected.def)
    expect(callbacks.dailyStart).not.toHaveBeenCalled()
  }, 30000)

  it('retains current keys at capacity and allows unrelated keys again after final release', () => {
    // Pure cache-policy witness, using labels only (never fake a playable entry).
    const cache = createSprintEntryCache(3)
    cache.set('daily', 'warm')
    cache.set('unrelated-1', 'old')
    cache.set('unrelated-2', 'old')
    const release = cache.retain(['daily', 'weekly', 'monthly'])
    const releaseDaily = cache.retain(['daily'])
    cache.set('weekly', 'cold reply')
    cache.set('monthly', 'cold reply')
    expect(cache.get('daily')).toBe('warm')
    expect(cache.get('weekly')).toBe('cold reply')
    expect(cache.get('monthly')).toBe('cold reply')
    cache.set('unrelated-3', 'new')
    expect(cache.has('unrelated-3')).toBe(false)
    release()
    cache.set('unrelated-4', 'new')
    expect(cache.get('daily')).toBe('warm')
    expect(cache.has('unrelated-4')).toBe(true)
    releaseDaily()
    cache.set('unrelated-5', 'new')
    expect(cache.has('daily')).toBe(false)
    expect(cache.has('unrelated-5')).toBe(true)
  })

  it('keeps a real warm Daily visible while two other current definitions arrive cold', () => {
    vi.stubGlobal('Worker', DeferredWorker)
    const now = Date.UTC(2027, 2, 15, 12)
    const d = getPeriodId('10m', now), w = getPeriodId('1h', now), m = getPeriodId('10h', now)
    const daily = generated(d, '10m'), weekly = generated(w, '1h'), monthly = generated(m, '10h')
    expect(acceptPreparedSprint(d, '10m', daily)).toBe(true)
    const callbacks = actions()
    render(ui(initial(), callbacks, now))
    const worker = lastWorker()
    expect(worker.entries).toEqual([{ id: '1h', period: w }, { id: '10h', period: m }])
    open('10m')
    expect(within(dialog('Daily')).getByText(daily.def.objective.label)).toBeVisible()
    act(() => worker.reply(w, '1h', weekly))
    act(() => worker.reply(m, '10h', monthly))
    expect(worker.terminated).toBe(true)
    expect(within(dialog('Daily')).getByText(daily.def.objective.label)).toBeVisible()
    expect(within(dialog('Daily')).getByRole('button', { name: 'start sprint 10m' })).toBeEnabled()
    expect(callbacks.dailyStart).not.toHaveBeenCalled()
  }, 30000)

  it('worker failure preserves a real active run and prepares restart before it can be confirmed', async () => {
    vi.stubGlobal('Worker', DeferredWorker)
    const now = Date.UTC(2027, 3, 5, 12), period = getPeriodId('10m', now)
    const entry = generated(period, '10m')
    const state = initial()
    state.daily = { ...state.daily, runs: { ...state.daily.runs, '10m': createTrackedRun(entry.def, entry.startGame, now) } }
    expect(readPreparedSprint(period, '10m')).toBeNull()
    const callbacks = actions()
    render(ui(state, callbacks, now))
    fireEvent.click(screen.getByRole('button', { name: 'sprint 10m details' }))
    const sheet = within(dialog('Daily'))
    expect(sheet.getByText(entry.def.objective.label)).toBeVisible()
    expect(sheet.getByRole('button', { name: 'restart sprint 10m' })).toBeDisabled()
    act(() => lastWorker().onerror())
    const restart = sheet.getByRole('button', { name: 'restart sprint 10m' })
    await waitFor(() => expect(restart).toBeEnabled(), { timeout: 15000 })
    expect(callbacks.dailyRestart).not.toHaveBeenCalled()
    expect(readPreparedSprint(period, '10m')).toEqual(entry.def)
    fireEvent.click(restart)
    fireEvent.click(sheet.getByRole('button', { name: 'Restart', exact: true }))
    expect(callbacks.dailyRestart).toHaveBeenCalledWith('10m', period)
  }, 30000)

  it.each([false, true])('offline %s (Replay if true) keeps displayed period at actual commit-time rollover', replay => {
    DAILY_CHALLENGES_FEATURE.enabled = true
    vi.stubGlobal('Worker', DeferredWorker)
    vi.useFakeTimers({ toFake: ['Date'] })
    const now = Date.UTC(2027, 4, replay ? 3 : 1, 23, 59, 59, 999)
    const period = getPeriodId('10m', now), future = getPeriodId('10m', now + 1)
    const entry = generated(period, '10m')
    expect(acceptPreparedSprint(period, '10m', entry)).toBe(true)
    let state = initial()
    if (replay) {
      // A genuine untouched run cannot reach its target. Its real expiry creates
      // the settled tile, rather than injecting a score or a fabricated result.
      const noon = now - 12 * 60 * 60 * 1000
      state = tickDailyRuns(noon + 600000)(startDailyRun('10m', noon)(state))
      expect(state.daily.results[period]['10m'].lastOutcome).toBe('expired')
      expect(state.daily.runs['10m']).toBeNull()
    }
    vi.setSystemTime(now)
    const callbacks = actions()
    let committed
    callbacks.dailyStart.mockImplementation((id, setup) => {
      // The visible action was admitted one millisecond before midnight, but
      // the actual engine reducer sees the next period.
      vi.setSystemTime(now + 1)
      committed = startDailyRun(id, Date.now(), setup)(state)
    })
    render(ui(state, callbacks, undefined))
    if (replay) fireEvent.click(screen.getByRole('button', { name: 'reattempt sprint 10m' }))
    else {
      open('10m')
      expect(within(dialog('Daily')).getByText(entry.def.objective.label)).toBeVisible()
      fireEvent.click(within(dialog('Daily')).getByRole('button', { name: 'start sprint 10m' }))
    }
    expect(callbacks.dailyStart).toHaveBeenCalledWith('10m', replay ? { period } : { period, automations: {} })
    expect(committed).toBe(state)
    expect(readPreparedSprint(future, '10m')).toBeNull()
  }, 30000)

  it('does not reuse a Monthly Replay confirmation across a UTC month boundary', () => {
    DAILY_CHALLENGES_FEATURE.enabled = true
    vi.stubGlobal('Worker', DeferredWorker)
    vi.useFakeTimers({ toFake: ['Date'] })
    const now = Date.UTC(2027, 4, 31, 23, 59, 59, 999)
    const period = getPeriodId('10h', now), future = getPeriodId('10h', now + 1)
    const entry = generated(period, '10h')
    expect(acceptPreparedSprint(period, '10h', entry)).toBe(true)
    const noon = now - 12 * 60 * 60 * 1000
    const state = tickDailyRuns(noon + 36000000)(startDailyRun('10h', noon)(initial()))
    expect(state.daily.results[period]['10h'].lastOutcome).toBe('expired')
    vi.setSystemTime(now)
    const callbacks = actions()
    render(ui(state, callbacks, undefined))
    fireEvent.click(screen.getByRole('button', { name: 'reattempt sprint 10h' }))
    vi.setSystemTime(now + 1)
    fireEvent.click(within(screen.getByRole('dialog', { name: 'Replay Monthly Sprint?' })).getByRole('button', { name: 'Replay' }))
    expect(callbacks.dailyStart).not.toHaveBeenCalled()
    expect(readPreparedSprint(future, '10h')).toBeNull()
    expect(within(dialog('Monthly')).getByRole('status')).toHaveTextContent('Preparing Sprint')
  }, 30000)

  it('rejects mismatched identity before cache adoption, never replaces a warm definition', () => {
    const period = '2027-02-01', id = '10m', entry = generated(period, id)
    expect(acceptPreparedSprint(period, '1h', entry)).toBe(false)
    expect(acceptPreparedSprint('2027-02-02', id, entry)).toBe(false)
    expect(acceptPreparedSprint(period, id, { ...entry, def: { ...entry.def, generatorVersion: -1 } })).toBe(false)
    expect(acceptPreparedSprint(period, id, { ...entry, def: { ...entry.def, seed: -1 } })).toBe(false)
    expect(acceptPreparedSprint(period, id, { ...entry, def: { ...entry.def, objective: { ...entry.def.objective, key: 'unknown' } } })).toBe(false)
    expect(acceptPreparedSprint(period, id, { ...entry, startGame: { ...entry.startGame, owned: null } })).toBe(false)
    expect(readPreparedSprint(period, id)).toBeNull()
    expect(acceptPreparedSprint(period, id, entry)).toBe(true)
    const ready = readPreparedSprint(period, id)
    expect(acceptPreparedSprint(period, id, structuredClone(entry))).toBe(true)
    expect(readPreparedSprint(period, id)).toBe(ready)
  }, 30000)
})
