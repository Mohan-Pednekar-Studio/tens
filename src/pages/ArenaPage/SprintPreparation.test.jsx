import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ThemeProvider } from 'theme'
import { buildDailyCandidate, DAILY_MAX_GENERATION_ATTEMPTS, getPeriodId, readPreparedSprint,
  acceptPreparedSprint, getSprintStartingAutomation, isDailyAutomationOn, startDailyRun } from 'game/dailyChallenges'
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

  it('rejects mismatched identity before cache adoption, never replaces a warm definition', () => {
    const period = '2027-02-01', id = '10m', entry = generated(period, id)
    expect(acceptPreparedSprint(period, '1h', entry)).toBe(false)
    expect(acceptPreparedSprint('2027-02-02', id, entry)).toBe(false)
    expect(acceptPreparedSprint(period, id, { ...entry, def: { ...entry.def, generatorVersion: -1 } })).toBe(false)
    expect(acceptPreparedSprint(period, id, { ...entry, def: { ...entry.def, seed: -1 } })).toBe(false)
    expect(readPreparedSprint(period, id)).toBeNull()
    expect(acceptPreparedSprint(period, id, entry)).toBe(true)
    const ready = readPreparedSprint(period, id)
    expect(acceptPreparedSprint(period, id, structuredClone(entry))).toBe(true)
    expect(readPreparedSprint(period, id)).toBe(ready)
  }, 30000)
})
