import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createInitialGameState, getDailyStreakMultiplier } from './engine'
import { startDailyRun } from './dailyChallenges'
import { catchUpTrials, computeInitialGame, computeOfflineCatchUp, prepareLoadedTrialClock, syncEnabledSprintViewing } from './gameSession'
import { loadGameState, saveGameState } from './storage'
import { getStatsSections } from './stats'
import { useIncrementalGame } from './useIncrementalGame'

const profile = vi.hoisted(() => ({ sprints: false }))
vi.mock('services/config', async importOriginal => ({
  ...await importOriginal(),
  get SPRINTS_ENABLED() { return profile.sprints },
}))

const T0 = Date.UTC(2026, 10, 12, 10)
const eligible = () => {
  const base = createInitialGameState()
  return { ...base, intro: { ...base.intro, mainGameUnlocked: true }, purge: { ...base.purge, count: 1 } }
}
const previousBeta = (now = T0) => {
  const playing = startDailyRun('10m', now)(eligible())
  expect(playing.daily.runs['10m']).toBeTruthy()
  return { ...playing, daily: {
    ...playing.daily, autoPause: { '10m': true },
    streak: 3, monthlySpeedWins: 2,
    // A completed but unreconciled monthly win must NOT be paid in public mode.
    results: { '2026-10': { '10h': { won: true, attempts: 1 } } },
  } }
}

let visibility
beforeEach(() => {
  profile.sprints = false
  localStorage.clear()
  vi.useFakeTimers()
  vi.setSystemTime(T0)
  visibility = vi.spyOn(document, 'visibilityState', 'get').mockReturnValue('visible')
})
afterEach(() => {
  visibility.mockRestore()
  vi.useRealTimers()
  localStorage.clear()
})

describe('public core-only Sprint boundary', () => {
  it('freezes active clock, pending rewards and streak across cold/offline catch-up without deleting earned bonuses', () => {
    saveGameState(previousBeta())
    const before = loadGameState()
    const later = T0 + 3600_000
    vi.setSystemTime(later)
    expect(catchUpTrials(later, '10m')(before)).toBe(before)
    expect(syncEnabledSprintViewing('10m', later)(before)).toBe(before)
    expect(prepareLoadedTrialClock(before)).toBe(before)
    const offline = computeOfflineCatchUp(3600, before)
    const cold = computeInitialGame()
    for (const progressed of [offline.state, cold.state]) {
      expect(progressed.daily).toEqual(before.daily)
      expect(getDailyStreakMultiplier(progressed)).toBe(getDailyStreakMultiplier(before))
    }
  })

  it('blocks Sprint actions and freezes stored records through live, hidden, and resumed ticks', () => {
    saveGameState(previousBeta())
    const before = loadGameState().daily
    const { result, unmount } = renderHook(useIncrementalGame)
    const a = result.current.actions
    act(() => {
      for (const result of [
        a.dailyStart('1h'), a.dailyRestart('10m'), a.dailyForfeit('10m'),
        a.dailyPlay('10m', 'buyTier', 'tier01'), a.dailyRepair(),
        a.setTrialViewing('10m', true), a.setTrialAutoPause('10m', false),
      ]) expect(result).toBe(false)
      vi.advanceTimersByTime(1500)
    })
    expect(result.current.state.daily).toEqual(before)
    act(() => {
      visibility.mockReturnValue('hidden')
      document.dispatchEvent(new Event('visibilitychange'))
      vi.advanceTimersByTime(3000)
      visibility.mockReturnValue('visible')
      document.dispatchEvent(new Event('visibilitychange'))
      vi.advanceTimersByTime(2000)
    })
    expect(result.current.state.daily).toEqual(before)
    expect(loadGameState().daily).toEqual(before)
    unmount()
  })

  it('keeps actual Dev advancement, reward reconciliation and actions available', () => {
    profile.sprints = true
    saveGameState(previousBeta())
    const { result, unmount } = renderHook(useIncrementalGame)
    const before = result.current.state.daily.runs['10m'].lastTickAt
    act(() => {
      result.current.actions.setTrialViewing('10m', true)
      vi.advanceTimersByTime(2000)
    })
    expect(result.current.state.daily.runs['10m'].lastTickAt).toBeGreaterThan(before)
    expect(result.current.state.daily.monthlySpeedWins).toBe(3)
    expect(result.current.state.daily.rewarded['2026-10|10h']).toBe('monthlySpeed')
    unmount()
  })

  it('omits live Sprint statistics but labels a previously earned production bonus intelligibly', () => {
    const state = previousBeta()
    const rows = enabled => getStatsSections(state, { sprintsEnabled: enabled }).flatMap(section => section.stats)
    expect(rows(false).map(x => x.id)).not.toContain('dailyWins')
    expect(rows(false).map(x => x.id)).not.toContain('dailyStreak')
    expect(rows(false).map(x => x.id)).not.toContain('dailyAttempts')
    expect(rows(false).find(x => x.id === 'trialStreak').label).toBe('Previously earned Sprint bonus')
    expect(rows(true).find(x => x.id === 'dailyWins')).toBeTruthy()
    expect(rows(true).find(x => x.id === 'trialStreak').label).toBe('Sprint bonus')
  })
})
