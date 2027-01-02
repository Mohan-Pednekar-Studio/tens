import { StrictMode } from 'react'
import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { applyOfflineProgress, applyOfflineRewardBonus, createInitialGameState, enterChallenge, getActiveChallenge, getOfflineProgressPlan, getOfflineRewardBonusSeconds } from './engine'
import { BIT_ROT_GRACE_SECONDS, MONEY_ID, TIER_DEFINITIONS, TICK_RATE_MS } from './layers'
import { saveGameState } from './storage'
import { useIncrementalGame } from './useIncrementalGame'
import { useCanonicalGameState } from './useCanonicalGameState'
import { setWebAdPlaying } from 'services/monetization/webAdPause'

const AWAY_SECONDS = 2 * 3600

const seedSaveAway = (seconds, earned = {}) => {
  const fresh = createInitialGameState()
  // A producing Kilobytes tier, so catch-up and bonus seconds show up in the Bits balance.
  saveGameState({ ...fresh, intro: { ...fresh.intro, mainGameUnlocked: true }, owned: { ...fresh.owned, tier01: 5 }, achievements: { ...fresh.achievements, earned } })
  localStorage.setItem('tens_last_save_timestamp', String(Date.now() - seconds * 1000))
}

describe('useIncrementalGame claimOfflineAdReward', () => {
  beforeEach(() => localStorage.clear())
  afterEach(() => localStorage.clear())

  it('tops a reduced-speed absence up to 100% once, and marks the summary claimed', () => {
    seedSaveAway(AWAY_SECONDS)
    const { result, unmount } = renderHook(() => useIncrementalGame())
    const summary = result.current.offlineProgress
    expect(summary).toMatchObject({ effectiveSeconds: Math.floor(summary.elapsedRealSeconds / 2) })

    let claimed
    act(() => { claimed = result.current.claimOfflineAdReward(summary) })
    expect(claimed).toBe(true)
    expect(result.current.offlineProgress).toMatchObject({
      rewardClaimed: true,
      effectiveSeconds: summary.effectiveSeconds + getOfflineRewardBonusSeconds(summary.elapsedRealSeconds),
    })

    act(() => { claimed = result.current.claimOfflineAdReward(summary) })
    expect(claimed).toBe(false)
    act(() => { claimed = result.current.claimOfflineAdReward(result.current.offlineProgress) })
    expect(claimed).toBe(false)
    unmount()
  })

  it('tops up only the missing 40% under the earned Sleep mode effect', () => {
    seedSaveAway(AWAY_SECONDS, { justGoogolIt: true })
    const { result, unmount } = renderHook(() => useIncrementalGame())
    const summary = result.current.offlineProgress
    expect(summary.effectiveSeconds).toBe(Math.floor(summary.elapsedRealSeconds * 0.6))
    let claimed
    act(() => { claimed = result.current.claimOfflineAdReward(summary) })
    expect(claimed).toBe(true)
    expect(result.current.offlineProgress.effectiveSeconds).toBe(Math.floor(summary.elapsedRealSeconds))
    act(() => { claimed = result.current.claimOfflineAdReward(summary) })
    expect(claimed).toBe(false)
    unmount()
  })

  it('rejects an unissued copied summary and an old receipt after replacing the save', () => {
    seedSaveAway(AWAY_SECONDS)
    const { result, unmount } = renderHook(() => useIncrementalGame())
    const summary = result.current.offlineProgress
    act(() => { expect(result.current.claimOfflineAdReward({ ...summary })).toBe(false) })
    act(() => { result.current.resetGame() })
    act(() => { expect(result.current.claimOfflineAdReward(summary)).toBe(false) })
    unmount()
  })

  it('still pays out when the notice was dismissed during the video', () => {
    seedSaveAway(AWAY_SECONDS)
    const { result, unmount } = renderHook(() => useIncrementalGame())
    const summary = result.current.offlineProgress
    act(() => result.current.dismissOfflineProgress())
    const before = result.current.state
    let claimed
    act(() => { claimed = result.current.claimOfflineAdReward(summary) })
    expect(claimed).toBe(true)
    expect(result.current.state).not.toBe(before)
    expect(result.current.offlineProgress).toBeNull()
    unmount()
  })

  it('ignores a missing summary', () => {
    const { result, unmount } = renderHook(() => useIncrementalGame())
    expect(result.current.claimOfflineAdReward(null)).toBe(false)
    unmount()
  })
})

describe('useIncrementalGame background catch-up vs. a just-claimed bonus', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.useFakeTimers()
    Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'visible' })
  })

  // Claim + resume in the same batch, as when a rewarded video closes and the app is foregrounded.
  const resumeAfterVideo = claim => {
    seedSaveAway(AWAY_SECONDS)
    const { result, unmount } = renderHook(() => useIncrementalGame())
    const summary = result.current.offlineProgress
    vi.setSystemTime(Date.now() + 30_000)
    act(() => {
      if (claim) result.current.claimOfflineAdReward(summary)
      document.dispatchEvent(new Event('visibilitychange'))
    })
    const snapshot = { money: result.current.state.resources.base, offlineProgress: result.current.offlineProgress }
    unmount()
    return snapshot
  }

  it('keeps the bonus and the claimed notice when a short background gap is caught up', () => {
    const withoutClaim = resumeAfterVideo(false)
    localStorage.clear()
    const withClaim = resumeAfterVideo(true)
    vi.useRealTimers()
    expect(withClaim.money).toBeGreaterThan(withoutClaim.money)
    expect(withClaim.offlineProgress).toMatchObject({ rewardClaimed: true })
    expect(withoutClaim.offlineProgress).not.toBeNull()
  })
})

describe('useIncrementalGame hidden-tab ticks vs active playtime', () => {
  let visibility = 'visible'

  beforeEach(() => {
    localStorage.clear()
    vi.useFakeTimers()
    visibility = 'visible'
    Object.defineProperty(document, 'visibilityState', {
      configurable: true,
      get: () => visibility,
    })
  })

  afterEach(() => {
    localStorage.clear()
  })

  it('credits playtime while visible, not while hidden, and still ticks the game when hidden', () => {
    const fresh = createInitialGameState()
    saveGameState({
      ...fresh,
      intro: { ...fresh.intro, mainGameUnlocked: true },
      owned: { ...fresh.owned, tier01: 5 },
    })
    const { result, unmount } = renderHook(() => useIncrementalGame())
    const startPlay = result.current.state.activePlaySeconds

    act(() => { vi.advanceTimersByTime(TICK_RATE_MS) })
    const afterVisiblePlay = result.current.state.activePlaySeconds
    expect(afterVisiblePlay).toBeGreaterThan(startPlay)

    visibility = 'hidden'
    const moneyBeforeHidden = result.current.state.resources.base
    // 1s gap is under BACKGROUND_TICK_GAP_THRESHOLD_SECONDS (2s) — the throttled-hidden-tab case.
    vi.setSystemTime(Date.now() + 1000)
    // One live tick is 0.1s; Kilobytes produce once per second, so ten ticks are needed
    // to prove the hidden path still runs tickGame.
    for (let i = 0; i < 10; i += 1) {
      act(() => { vi.advanceTimersByTime(TICK_RATE_MS) })
    }
    expect(result.current.state.activePlaySeconds).toBe(afterVisiblePlay)
    expect(result.current.state.resources.base).toBeGreaterThan(moneyBeforeHidden)

    unmount()
    vi.useRealTimers()
  })
})

describe('web rewarded video production pause', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.useFakeTimers()
    Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'visible' })
  })
  afterEach(() => {
    setWebAdPlaying(false)
    vi.useRealTimers()
    localStorage.clear()
  })
  it('does not create a second rewardable absence when a browser timer is suspended during an ad', () => {
    seedSaveAway(AWAY_SECONDS)
    const { result, unmount } = renderHook(() => useIncrementalGame())
    try {
      const summary = result.current.offlineProgress
      const before = result.current.state
      act(() => { setWebAdPlaying(true); vi.setSystemTime(Date.now() + 30_000); setWebAdPlaying(false); document.dispatchEvent(new Event('visibilitychange')) })
      expect(result.current.offlineProgress).toBe(summary)
      expect(result.current.state.resources.base).toBe(before.resources.base)
      expect(result.current.state.activePlaySeconds).toBe(before.activePlaySeconds)
      act(() => { vi.advanceTimersByTime(TICK_RATE_MS) })
      expect(result.current.state.activePlaySeconds).toBeGreaterThan(before.activePlaySeconds)
    } finally { unmount() }
  })
})

it('preserves genuine post-ad offline production when no tick occurs until much later', () => {
  localStorage.clear()
  vi.useFakeTimers()
  Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'visible' })
  seedSaveAway(AWAY_SECONDS)
  const { result, unmount } = renderHook(() => useIncrementalGame())
  try {
    const start = Date.now()
    act(() => {
      setWebAdPlaying(true)
      vi.setSystemTime(start + 30_000)
      setWebAdPlaying(false)
      vi.setSystemTime(start + 60 * 60_000 + 30_000)
      document.dispatchEvent(new Event('visibilitychange'))
    })
    expect(result.current.offlineProgress.elapsedRealSeconds).toBeCloseTo(3600, 0)
    expect(result.current.offlineProgress.effectiveSeconds).toBe(1800)
    const next = result.current.offlineProgress
    let claimed
    act(() => { claimed = result.current.claimOfflineAdReward(next) })
    expect(claimed).toBe(true)
    act(() => { claimed = result.current.claimOfflineAdReward(next) })
    expect(claimed).toBe(false)
  } finally {
    unmount(); setWebAdPlaying(false); vi.useRealTimers(); localStorage.clear()
  }
})

// #1044: the live-tick background-gap replay must match the offline replay for a time-based
// challenge rule (the challenge clock `activeSeconds`), and leave the challenge active.
const CHALLENGE_GAP_SECONDS = 60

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

    const plan = getOfflineProgressPlan(CHALLENGE_GAP_SECONDS, before)
    expect(plan.effectiveSeconds).toBeGreaterThan(0)
    const expected = applyOfflineProgress(CHALLENGE_GAP_SECONDS, 1, plan)(before)

    vi.setSystemTime(Date.now() + CHALLENGE_GAP_SECONDS * 1000)
    act(() => { document.dispatchEvent(new Event('visibilitychange')) })

    const after = result.current.state
    expect(getActiveChallenge(after)?.id).toBe('F21')
    expect(after.challenges.activeSeconds).toBeGreaterThanOrEqual(expected.challenges.activeSeconds)
    expect(after.challenges.activeSeconds - before.challenges.activeSeconds).toBeGreaterThanOrEqual(plan.effectiveSeconds)
    expect(after.challenges.activeSeconds - before.challenges.activeSeconds).toBeLessThan(plan.effectiveSeconds + 1)
    unmount()
  })
})

const seedRottingRun = () => {
  const fresh = createInitialGameState()
  const entered = enterChallenge('F9')({
    ...fresh,
    purge: { ...fresh.purge, count: 1000 },
    autobuyers: Object.fromEntries(TIER_DEFINITIONS.map(tier => [tier.id, 1])),
    tierTickspeedAutobuyer: Object.fromEntries(TIER_DEFINITIONS.map(tier => [tier.id, true])),
  })
  return {
    ...entered,
    resources: { ...entered.resources, [MONEY_ID]: 5 },
    autobuyers: Object.fromEntries(TIER_DEFINITIONS.map(tier => [tier.id, null])),
    // Disable the standing preferences as well as current buyers: milestone unlocks
    // after a loss cannot silently restart production during this replay witness.
    autobuyersEnabled: Object.fromEntries(TIER_DEFINITIONS.map(tier => [tier.id, false])),
    tierTickspeedAutobuyerEnabled: Object.fromEntries(TIER_DEFINITIONS.map(tier => [tier.id, false])),
    challenges: { ...entered.challenges, bitRotLosses: 7, activeSeconds: BIT_ROT_GRACE_SECONDS + 200,
      run: { ...entered.challenges.run, cycleSeconds: BIT_ROT_GRACE_SECONDS + 200 } },
  }
}

describe('Bit Rot Sleep receipts', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.useFakeTimers()
    Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'visible' })
  })
  afterEach(() => { vi.useRealTimers(); localStorage.clear() })

  const saveRun = seconds => {
    saveGameState(seedRottingRun())
    localStorage.setItem('tens_last_save_timestamp', String(Date.now() - seconds * 1000))
  }

  it('commits short background losses and one receipt even under StrictMode', () => {
    saveRun(0)
    const { result, rerender, unmount } = renderHook(() => useIncrementalGame(), { wrapper: StrictMode })
    const before = result.current.state
    expect(before.challenges.active).toBe('F9')
    vi.setSystemTime(Date.now() + 3000)
    act(() => { document.dispatchEvent(new Event('visibilitychange')) })
    const after = result.current.state
    const receipt = result.current.offlineProgress
    const delta = after.challenges.bitRotLosses - before.challenges.bitRotLosses
    expect(delta).toBeGreaterThan(0)
    expect(receipt.bitRotLosses).toBe(delta)
    rerender()
    expect(result.current.offlineProgress).toBe(receipt)
    expect(result.current.state.challenges.bitRotLosses).toBe(after.challenges.bitRotLosses)
    act(() => result.current.dismissOfflineProgress())
    expect(result.current.offlineProgress).toBeNull()
    unmount()
  })

  it('adds only the losses from the actual bonus replay, never historical losses or a second claim', () => {
    saveRun(1200)
    const { result, unmount } = renderHook(() => useIncrementalGame())
    const summary = result.current.offlineProgress
    const before = result.current.state
    expect(summary.bitRotLosses).toBe(before.challenges.bitRotLosses - 7)
    const expected = applyOfflineRewardBonus(summary.elapsedRealSeconds, Number.MAX_SAFE_INTEGER, summary.capSeconds, summary.effectiveSeconds)(before)
    act(() => { expect(result.current.claimOfflineAdReward(summary)).toBe(true) })
    const after = result.current.state
    expect(after.challenges.bitRotLosses).toBe(expected.challenges.bitRotLosses)
    expect(after.challenges.bitRotLosses).toBeGreaterThan(before.challenges.bitRotLosses)
    expect(result.current.offlineProgress.bitRotLosses).toBe(after.challenges.bitRotLosses - 7)
    expect(result.current.offlineProgress.rewardClaimed).toBe(true)
    expect(Object.isFrozen(summary)).toBe(true)
    expect(Object.isFrozen(result.current.offlineProgress)).toBe(true)
    act(() => { expect(result.current.claimOfflineAdReward(summary)).toBe(false) })
    act(() => { expect(result.current.claimOfflineAdReward(result.current.offlineProgress)).toBe(false) })
    act(() => { expect(result.current.claimOfflineAdReward({ ...summary })).toBe(false) })
    expect(result.current.state.challenges.bitRotLosses).toBe(after.challenges.bitRotLosses)
    unmount()
  })
})

it('never uses a local Sleep replay transaction for an authoritative game', () => {
  const initialState = createInitialGameState()
  const session = {}
  const { result, unmount } = renderHook(() => useCanonicalGameState({ initialState, session, view: { status: 'offline' } }))
  const replay = vi.fn(previous => previous)
  act(() => { expect(result.current.dispatchLocalReplay(replay)).toBe(false) })
  expect(replay).not.toHaveBeenCalled()
  expect(result.current.state).toBe(initialState)
  expect(result.current.offlineProgress).toBeNull()
  unmount()
})
