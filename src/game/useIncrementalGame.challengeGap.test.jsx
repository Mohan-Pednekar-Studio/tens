import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { applyOfflineProgress, createInitialGameState, enterChallenge, getActiveChallenge, getOfflineProgressPlan } from './engine'
import { saveGameState } from './storage'
import { useIncrementalGame } from './useIncrementalGame'

// #1044: the live-tick background-gap replay must match the offline replay for a time-based
// challenge rule (the challenge clock `activeSeconds`), and leave the challenge active.
const GAP_SECONDS = 60

const seedActiveChallenge = () => {
  const fresh = createInitialGameState()
  const ready = {
    ...fresh,
    intro: { ...fresh.intro, mainGameUnlocked: true },
    owned: { ...fresh.owned, tier01: 5 },
    autoGlobalTickspeed: true,
    autoScaleUp: true,
    autoXpTickspeed: true,
    autoOverclock: true,
    autoPurge: 1,
    purge: { ...fresh.purge, points: 1e9, count: 1000 },
  }
  const entered = enterChallenge('F21')(ready)
  saveGameState(entered)
  localStorage.setItem('tens_last_save_timestamp', String(Date.now()))
  return entered
}

describe('useIncrementalGame background gap inside a challenge (#1044)', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.useFakeTimers()
    Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'visible' })
  })
  afterEach(() => {
    vi.useRealTimers()
    localStorage.clear()
  })

  it('replays a suspended-tab gap through the challenge clock like applyOfflineProgress', () => {
    seedActiveChallenge()
    const { result, unmount } = renderHook(() => useIncrementalGame())
    const before = result.current.state
    expect(getActiveChallenge(before)?.id).toBe('F21')

    const plan = getOfflineProgressPlan(GAP_SECONDS, before)
    expect(plan.effectiveSeconds).toBeGreaterThan(0)
    const expected = applyOfflineProgress(GAP_SECONDS, 1, plan)(before)

    vi.setSystemTime(Date.now() + GAP_SECONDS * 1000)
    act(() => { document.dispatchEvent(new Event('visibilitychange')) })

    const after = result.current.state
    expect(getActiveChallenge(after)?.id).toBe('F21')
    expect(after.challenges.activeSeconds).toBeGreaterThanOrEqual(expected.challenges.activeSeconds)
    expect(after.challenges.activeSeconds - before.challenges.activeSeconds).toBeGreaterThanOrEqual(plan.effectiveSeconds)
    expect(after.challenges.activeSeconds - before.challenges.activeSeconds).toBeLessThan(plan.effectiveSeconds + 1)
    unmount()
  })
})
