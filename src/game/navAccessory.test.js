import { describe, expect, it } from 'vitest'
import { activateComputeBoost, createInitialGameState, enterChallenge, getComputeBoostLanes, tickComputeBoost, getRunningUpgradeDraw, getDiskSize, getDiskProvisionPassesRequired, isProvisionDiskAvailable, getScaleUpTargetTier, getScaleUpRequirement } from 'game/engine'
import { INTRO_COMPUTE_CORE_UNLOCK_CAPACITY, MONEY_ID, PURGE_THRESHOLD } from 'game/layers'
import { startDailyRun, isTrackedRunOver } from 'game/dailyChallenges'
import { getNavAccessory } from 'game/navAccessory'

const nowMs = Date.UTC(2026, 10, 12, 10)
const base = () => {
  const state = createInitialGameState()
  return { ...state, intro: { ...state.intro, mainGameUnlocked: true, byteCreated: true,
    capacity: INTRO_COMPUTE_CORE_UNLOCK_CAPACITY * 2, computeMergePageUnlocked: true, computeCores: 3 },
    purge: { ...state.purge, count: 5 } }
}
const cue = (state, options = {}) => getNavAccessory(state, {
  nowMs, primary: 'settings', available: new Set(['game', 'foundry', 'boosters', 'arena', 'challenges']), ...options,
})
const boost = state => activateComputeBoost('sustain', 1)(state)

describe('contextual navigation accessory', () => {
  it('omits the accessory for a fresh player, locked route, blocking modal, or competitive mode', () => {
    expect(cue(createInitialGameState())).toBeNull()
    expect(cue(base())).toBeNull()
    const running = boost(base())
    expect(getComputeBoostLanes(running.intro)).toHaveLength(1)
    expect(cue(running, { available: new Set(['game']) })).toBeNull()
    expect(cue(running, { blocked: true })).toBeNull()
    expect(cue(running, { primary: 'minute' })).toBeNull()
    expect(cue(running, { primary: 'dev' })).toBeNull()
  })

  it('uses real boost lane duration, shrinks, and disappears when expired or already shown', () => {
    const running = boost(base())
    const before = cue(running)
    expect(before).toMatchObject({ page: 'boosters', progress: 1, boostTierIndex: 1 })
    const half = getComputeBoostLanes(running.intro)[0].remainingSeconds / 2
    expect(cue(tickComputeBoost(half)(running))).toMatchObject({ page: 'boosters', progress: 0.5 })
    expect(cue(tickComputeBoost(half * 2)(running))).toBeNull()
    for (const page of ['foundry', 'game', 'boosters']) expect(cue(running, { primary: page })).toBeNull()
    expect(cue(running, { secondary: 'boosters' })).toBeNull()
  })

  it('ranks a real active Sprint above a boost and does not offer a finished Sprint', () => {
    const running = startDailyRun('10m', nowMs)(boost(base()))
    const run = running.daily.runs['10m']
    expect(run).toBeTruthy()
    expect(isTrackedRunOver(run)).toBe(false)
    expect(cue(running)).toMatchObject({ page: 'arena', sprintFormat: '10m', label: 'Daily Sprint' })
    expect(cue(running, { primary: 'arena' })).toMatchObject({ page: 'boosters' })
    const expired = { ...running, daily: { ...running.daily, runs: { ...running.daily.runs,
      '10m': { ...run, simSeconds: run.def.limitSeconds } } } }
    expect(cue(expired)).toMatchObject({ page: 'boosters' })
    const paused = { ...running, daily: { ...running.daily, runs: { ...running.daily.runs,
      '10m': { ...run, pausedAt: nowMs } } } }
    expect(cue(paused)).toMatchObject({ detail: 'Paused', page: 'arena' })
  })

  it('only navigates to the existing Factory challenge and uses its actual goal', () => {
    const running = startDailyRun('1h', nowMs)(base())
    const challenge = enterChallenge('F1')({ ...running, autobuyers: { ...running.autobuyers, tier01: 1 } })
    expect(challenge.challenges.active).toBe('F1')
    expect(cue(challenge)).toMatchObject({ page: 'game', id: 'challenge:F1' })
    expect(cue(challenge, { primary: 'game' })).toMatchObject({ page: 'arena' })
    expect(cue(challenge, { primary: 'challenges' })).toMatchObject({ page: 'arena' })
  })

  it('offers only real background Foundry work and uses actual progress', () => {
    const state = base()
    const running = {...state, intro: {...state.intro, capacityUpgradeQueued: true}}
    const cost = getRunningUpgradeDraw(running.intro).cost
    running.intro.capacityUpgradeProgress = cost / 2
    expect(cue(running)).toMatchObject({page: 'foundry', label: 'Capacity upgrade', progress: 0.5, detail: '50%'})
    expect(cue(running, {primary: 'foundry'})).toBeNull()
    expect(cue(running, {secondary: 'foundry'})).toBeNull()
    expect(cue({...running, intro: {...running.intro, capacityUpgradeQueued: false}})).toBeNull()
    const timing = {...state, intro: {...state.intro, diskBuild: {size: 8000, remainingSeconds: 15, totalSeconds: 30}}}
    expect(cue(timing)).toMatchObject({page: 'foundry', label: 'Building 1 KB Disk', progress: 0.5, detail: '15s left'})
    expect(cue({...timing, intro: {...timing.intro, diskBuild: null}})).toBeNull()
    const size = getDiskSize(state)
    const passes = getDiskProvisionPassesRequired(state, size)
    const funding = {...state, intro: {...state.intro, diskBuildQueued: true,
      poolBuffers: {1: 0}, diskCache: {[size]: size},
      diskProvisionPasses: {[size]: passes / 2}}}
    expect(isProvisionDiskAvailable(funding)).toBe(true)
    expect(cue(funding)).toMatchObject({page: 'foundry', progress: 0.5, detail: '50%'})
    expect(cue({...funding, intro: {...funding.intro, diskBuildQueued: false}})).toBeNull()
  })

  it('shows a truly ready manual Scale Up without performing it', () => {
    const state = base()
    const tier = getScaleUpTargetTier(state)
    const ready = {...state, purchaseLevels: {...state.purchaseLevels, [tier.id]: getScaleUpRequirement(state) + 1}}
    expect(cue(ready)).toMatchObject({page: 'game', label: 'Scale Up', detail: 'Ready', progress: 1})
    expect(cue(ready, {primary: 'game'})).toBeNull()
    expect(cue({...ready, autoScaleUp: true, autoScaleUpEnabled: true})?.id).not.toBe('scale-up')
  })

  it('offers the real Purge milestone only when meaningful and manual', () => {
    const state = base()
    const ready = { ...state, resources: { ...state.resources, [MONEY_ID]: PURGE_THRESHOLD } }
    expect(cue(ready)).toMatchObject({ page: 'game', label: 'Purge', detail: 'Ready', progress: 1 })
    expect(cue({ ...ready, autoPurge: 1, autoPurgeEnabled: true })).toBeNull()
    expect(cue(ready, { primary: 'game' })).toBeNull()
  })
})
