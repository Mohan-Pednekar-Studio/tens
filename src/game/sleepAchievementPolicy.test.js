import { describe, expect, it } from 'vitest'
import {
  applyOfflineProgress, applyOfflineRewardBonus, createInitialGameState,
  getOfflineProgressPlan, getOfflineProgressPolicy, getOfflineRewardBonusSeconds, tickGame,
} from './engine.js'
import { computeOfflineCatchUp } from './gameSession.js'

const earned = (...ids) => {
  const state = createInitialGameState()
  return { ...state, achievements: { ...state.achievements,
    earned: Object.fromEntries(ids.map(id => [id, true])) } }
}

describe('earned Sleep mode policy', () => {
  it('uses the existing baseline and the independent approved effects', () => {
    const base = earned()
    expect(getOfflineProgressPlan(600, base).effectiveSeconds).toBe(600)
    expect(getOfflineProgressPlan(601, base).effectiveSeconds).toBe(300)
    expect(getOfflineProgressPlan(3600, earned('justGoogolIt')).effectiveSeconds).toBe(2160)
    expect(getOfflineProgressPlan(3600, earned('hibernate')).effectiveSeconds).toBe(3600)
    expect(getOfflineProgressPlan(3601, earned('hibernate')).effectiveSeconds).toBe(1800)
    expect(getOfflineProgressPlan(3601, earned('justGoogolIt', 'hibernate')).effectiveSeconds).toBe(2160)
    expect(getOfflineProgressPolicy({ ...earned('justGoogolIt','hibernate'), runLevers: {} }))
      .toEqual(getOfflineProgressPolicy(base))
  })

  it('extends the full-speed window to 20, 30, 40 and 60 minutes without stacking', () => {
    const ids = ['nap', 'siesta', 'sweetDreams', 'hibernate']
    for (const [index, minutes] of [20, 30, 40, 60].entries()) {
      const state = earned(...ids.slice(0, index + 1))
      const threshold = minutes * 60
      expect(getOfflineProgressPolicy(state).fullSpeedThresholdSeconds).toBe(threshold)
      expect(getOfflineProgressPlan(threshold, state).effectiveSeconds).toBe(threshold)
      expect(getOfflineProgressPlan(threshold + 1, state).effectiveSeconds).toBe(Math.floor((threshold + 1) / 2))
      expect(getOfflineProgressPolicy({ ...state, runLevers: {} }).fullSpeedThresholdSeconds).toBe(600)
    }
    expect(getOfflineProgressPolicy(earned('sweetDreams')).fullSpeedThresholdSeconds).toBe(2400)
    expect(computeOfflineCatchUp(1200, earned('nap')).offlineProgress).toBeNull()
  })

  it('captures the exact credited time and cap before replay or later reward unlock', () => {
    const before = earned('justGoogolIt')
    const plan = getOfflineProgressPlan(6 * 3600, before)
    expect(plan.capSeconds).toBe(4 * 3600)
    expect(plan.effectiveSeconds).toBe(8640)
    expect(Object.isFrozen(plan)).toBe(true)
    // A newer entitlement or cap must not reprice the already granted interval.
    expect(getOfflineRewardBonusSeconds(plan.elapsedRealSeconds, plan.capSeconds, plan.effectiveSeconds)).toBe(5760)
    expect(getOfflineRewardBonusSeconds(10, 10, 11)).toBe(0)
    expect(getOfflineRewardBonusSeconds(10, 10, -1)).toBe(0)
    expect(getOfflineRewardBonusSeconds(10, NaN, 5)).toBe(0)
  })

  it('replays exactly the captured base and complement, even when earned flags change', () => {
    const plan = getOfflineProgressPlan(610, earned())
    const newer = { ...earned('justGoogolIt','hibernate'), intro: { ...createInitialGameState().intro, mainGameUnlocked: true } }
    const afterBase = applyOfflineProgress(610, 1, plan)(newer)
    const ticks = (state, count) => {
      for (let i = 0; i < count; i++) state = tickGame(1, 1, { isActivePlay: false })(state)
      return state
    }
    expect(afterBase).toEqual(ticks(newer, plan.effectiveSeconds))
    expect(applyOfflineRewardBonus(610, 1, plan.capSeconds, plan.effectiveSeconds)(afterBase))
      .toEqual(ticks(afterBase, 610 - plan.effectiveSeconds))
  })

  it('keeps the extended full-speed window silent and labels an actual 60% return', () => {
    expect(computeOfflineCatchUp(3600, earned('hibernate')).offlineProgress).toBeNull()
    const result = computeOfflineCatchUp(1000, earned('justGoogolIt'))
    expect(result.offlineProgress).toMatchObject({ effectiveSeconds: 600, speedMultiplier: 0.6 })
  })
})
