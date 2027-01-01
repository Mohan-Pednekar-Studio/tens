import { describe, expect, it } from 'vitest'
import * as standalone from '../../packages/tens-engine/src/index.js'
import * as legacyCurve from './foundryFillCurve.js'
import * as legacyTuning from './factoryTuning.js'
import { getFillCurveDelta, getFillCurveSeconds, getFillMultiplierPercent } from './engine.js'
import vectors from '../../packages/tens-engine/test/baseline-vectors.json'
import { matchesGoldenCurve } from '../../packages/tens-engine/test/curve-golden-tolerance.mjs'

describe('standalone TENS engine first-slice compatibility', () => {
  it('retains existing app imports and exact export identities', () => {
    for (const [name,value] of Object.entries({...legacyCurve,...legacyTuning})) expect(standalone[name]).toBe(value)
    expect(getFillCurveSeconds).toBe(standalone.getFillCurveSeconds)
    expect(getFillCurveDelta).toBe(standalone.getFillCurveDelta)
    expect(getFillMultiplierPercent).toBe(standalone.getFillMultiplierPercent)
  })
  it('replays the pre-extraction golden fill/tuning vectors through the app exports', () => {
    const check = (actual, expected, speed) => expect(matchesGoldenCurve(actual, expected, speed), `speed ${speed}: ${actual} vs ${expected}`).toBe(true)
    for (const v of vectors.rows) {
      check(getFillCurveSeconds(v.start,v.end,v.capacity,v.rate,v.speed),v.seconds,v.speed)
      check(getFillCurveDelta(v.start,v.capacity,v.rate,v.elapsed,v.speed),v.delta,v.speed)
      check(getFillMultiplierPercent(v.from,v.speed),v.multiplier,v.speed)
    }
    for (const v of vectors.tuning) {
      expect(legacyTuning.normalizeFactoryTuning(v.state)).toEqual(v.normalized)
      expect(legacyTuning.getFactoryTuningCost(v.state,'scaleUp')).toBe(v.scaleUpCost)
      expect(legacyTuning.getFactoryTuningCost(v.state,'overclock')).toBe(v.overclockCost)
    }
  })
})

import * as legacyHistory from './prestigeHistory.js'
import * as legacyTrends from './resetTrends.js'

it('retains exact history and reset-trend export identities with the app', () => {
  for (const [name,value] of Object.entries({...legacyHistory,...legacyTrends})) expect(standalone[name]).toBe(value)
})

import * as legacyTierCost from './engine/tierCost.js'
import * as legacyEngineCore from './engine/core.js'
import * as appTierRules from './layers.js'
import * as appEngine from './engine.js'
import tierGolden from '../../packages/tens-engine/test/tier-cost-baseline-vectors.json'

it('preserves legacy tier and engine consumer identities and exact tier-cost rules', () => {
  for (const [name,value] of Object.entries({...legacyTierCost,...legacyEngineCore})) expect(standalone[name]).toBe(value)
  for (const name of ['TIER_DEFINITIONS','TIER_BY_ID','TIER_INDEX_BY_ID','DEFAULT_PURCHASE_BLOCK_SIZE','PURCHASE_BLOCK_SIZE_GROWTH_INTERVAL_LEVELS','PURCHASE_BLOCK_SIZE_GROWTH_STEP','TIER_COST_SPACING_GROWTH_LEVELS']) expect(standalone[name]).toBe(appTierRules[name])
  for(const [name,value] of Object.entries(legacyTierCost)) expect(appEngine[name]).toBe(value)
  expect(Object.getPrototypeOf(appTierRules.TIER_INDEX_BY_ID)).toBe(null)
  expect(Object.getPrototypeOf(appTierRules.TIER_BY_ID)).toBe(null)
  for(const {tier,epochs} of tierGolden.tiers) for(const [epoch,expected] of epochs) {
    expect(appEngine.getTierCostExponent(tier,epoch)).toBe(expected)
    expect(appEngine.getTierCost(tier,epoch+1)).toBe(tier.baseCost*(10**(appEngine.getTierCostExponent(tier,Math.max(0,epoch))-1)))
  }
  for(const [level,expected] of tierGolden.blocks) expect(appEngine.getPurchaseBlockSize({purchaseLevels:{tier10:level,tier01:1001}})).toBe(expected)
})

import * as legacyMeta from './engine/metaProgression.js'
import eonGolden from '../../packages/tens-engine/test/eons-baseline-vectors.json'

it('maintains exact legacy Eon purchase interfaces and shared registry', () => {
  for (const name of ['getEonsAwarded','getHyperscalerEonCost','canBuyHyperscaler','buyHyperscaler','getEonUpgradeLevel','getEonUpgradeCost','isEonUpgradeMaxed','canBuyEonUpgrade','buyEonUpgrade','canBuyAutoHyperscaler','buyAutoHyperscaler','setAutoHyperscalerEnabled','tickAutoHyperscaler']) {
    expect(legacyMeta[name]).toBe(standalone[name])
    expect(appEngine[name]).toBe(standalone[name])
  }
  for(const name of ['HYPERSCALER_EON_COST_BASE','HYPERSCALER_EON_COST_MULTIPLIER','EON_AMPLIFIER_AWARD_BASE','EON_UPGRADE_DEFINITIONS','EON_UPGRADE_BY_ID','AUTO_HYPERSCALER_EON_COST']) expect(appTierRules[name]).toBe(standalone[name])
  for (const v of eonGolden.states) {
    expect(appEngine.buyHyperscaler(v.state)).toEqual(v.hyperscaler)
    expect(appEngine.tickAutoHyperscaler(v.state)).toEqual(v.autoTick)
    for(const u of v.upgrades) expect(appEngine.buyEonUpgrade(u.id)(v.state)).toEqual(u.after)
  }
})

import * as flopsPurchase from '../../packages/tens-engine/src/economy/flopsPurchases.js'
import * as flopsRules from '../../packages/tens-engine/src/economy/flopsRules.js'
import flopsGolden from '../../packages/tens-engine/test/flops-baseline-vectors.json'

it('maintains the exact shared Flops purchase registry, engine leaf and app barrel interfaces', () => {
  for (const [name,value] of Object.entries(flopsPurchase)) {
    expect(legacyMeta[name]).toBe(value)
    expect(standalone[name]).toBe(value)
    // The autobuyer tick remains an internal engine import, not a new app export.
    if (name === 'tickComputeFlopsAutobuyers') expect(appEngine[name]).toBeUndefined()
    else expect(appEngine[name]).toBe(value)
  }
  for (const [name,value] of Object.entries(flopsRules)) {
    expect(appTierRules[name]).toBe(value)
    expect(standalone[name]).toBe(value)
  }
  expect(Object.getPrototypeOf(appTierRules.COMPUTE_FLOPS_TIER_BY_ID)).toBe(null)
  expect(Object.getPrototypeOf(appTierRules.COMPUTE_FLOPS_TIER_INDEX_BY_ID)).toBe(null)
  for (const tier of appTierRules.COMPUTE_FLOPS_TIER_DEFINITIONS) expect(appTierRules.COMPUTE_FLOPS_TIER_BY_ID[tier.id]).toBe(tier)
  for (const v of flopsGolden.stateRows) {
    expect(appEngine.latchComputeFlopsPageUnlocked(v.state)).toEqual(v.latched)
    expect(appEngine.applyFlopsAutobuyerMilestones(v.state)).toEqual(v.milestones)
    for (const p of v.purchases) expect(appEngine.buyComputeFlopsTier(p.id,3)(v.state)).toEqual(p.bought)
    for (const t of v.ticks) expect(legacyMeta.tickComputeFlopsAutobuyers(t.elapsed)(v.state)).toEqual(t.result)
  }
})

import * as legacyChallenge from './engine/challenges.js'
import * as challengeDefinitions from '../../packages/tens-engine/src/challenges/challengeDefinitions.js'
import * as currencyRules from '../../packages/tens-engine/src/economy/currencyRules.js'
import challengeGolden from '../../packages/tens-engine/test/challenge-baseline-vectors.json'

it('retains Challenge and currency facade identities and the actual engine barrel boundaries', () => {
  for (const [name,value] of Object.entries({...challengeDefinitions,...currencyRules})) {
    expect(appTierRules[name]).toBe(value)
    expect(standalone[name]).toBe(value)
  }
  const originallyPublic = ['getActiveChallenge','isChallengeCompleted','mergeRunPeaks','getChallengeProductionMultiplier','getChallengeTier','getEffectiveTierCount','getEffectiveLastTier','getPurgeGoalBits','getLiveChallengeForAutomation']
  for (const [name,value] of Object.entries(legacyChallenge)) {
    expect(standalone[name]).toBe(value)
    if (originallyPublic.includes(name)) expect(appEngine[name]).toBe(value)
    else expect(appEngine[name]).toBeUndefined()
  }
  expect(appEngine.createChallengeRun).toBe(standalone.createChallengeRun)
  for(const name of ['tickChallengeClock','withChallengeRun','applyChallengePurchaseEffects','CHALLENGE_BOUNDARIES','applyChallengeMemoryLeak']) expect(appEngine[name]).toBeUndefined()
  const live = appTierRules.LIVE_CHALLENGE_IDS, prior=[...live]
  try {
    live.delete('F6')
    const state={challenges:{active:'F6'}}
    expect(appEngine.getActiveChallenge(state)).toBeNull()
    expect(appEngine.getEffectiveTierCount(state)).toBe(appTierRules.TIER_DEFINITIONS.length)
  } finally { live.clear(); prior.forEach(id=>live.add(id)) }
  for (const v of challengeGolden.selectors) {
    expect(appEngine.getEffectiveTierCount(v.state)).toBe(v.count)
    expect(appEngine.getPurgeGoalBits(v.state)).toBe(v.goal)
    expect(appEngine.mergeRunPeaks(challengeGolden.previous,v.state)).toEqual(v.peaks)
    for (const tier of v.tiers) expect(appEngine.getChallengeProductionMultiplier(v.state,tier.id)).toBe(tier.production)
  }
})

import * as computeMergeRules from '../../packages/tens-engine/src/compute/mergeRules.js'
import * as computeMergeTransitions from '../../packages/tens-engine/src/compute/mergeTransitions.js'
import computeMergeGolden from '../../packages/tens-engine/test/compute-merge-baseline-vectors.json'

it('keeps the Power merge layer registries and legacy engine exports identical', () => {
  expect(Object.keys(appEngine).sort()).toEqual(computeMergeGolden.engineKeys)
  expect(Object.keys(appTierRules).sort()).toEqual(computeMergeGolden.layerKeys)
  for (const [name,value] of Object.entries(computeMergeRules)) expect(appTierRules[name]).toBe(value)
  for (const [name,value] of Object.entries(computeMergeTransitions)) {
    if (name !== 'createComputeMergeBoundaryTicker') expect(appEngine[name]).toBe(value)
  }
})

it('replays source-derived reserve transitions with actual app-side Bandwidth duration on every boundary', () => {
  for (const row of computeMergeGolden.rows) {
    const state = structuredClone(row.s)
    expect(appEngine.getComputeMergeDurationSeconds(state,row.i)).toBe(row.duration)
    const actual = appEngine[row.keys.tick](row.elapsed)(state)
    expect(actual).toEqual(row.tick.after)
    expect(actual === state).toBe(row.tick.same)
    expect(state).toEqual(row.s)
  }
})

import * as dataLakeRules from '../../packages/tens-engine/src/storage/dataLakeRules.js'
import * as dataLakeTransitions from '../../packages/tens-engine/src/storage/dataLakeTransitions.js'
import dataLakeGolden from '../../packages/tens-engine/test/data-lake-baseline-vectors.json'

it('preserves Data Lake registry identities and the complete existing app export sets', () => {
  expect(Object.keys(appEngine).sort()).toEqual(dataLakeGolden.engineKeys)
  expect(Object.keys(appTierRules).sort()).toEqual(dataLakeGolden.layerKeys)
  for (const [name,value] of Object.entries(dataLakeRules)) expect(appTierRules[name]).toBe(value)
  for (const [name,value] of Object.entries(dataLakeTransitions)) {
    if (name in appEngine) expect(appEngine[name]).toBe(value)
  }
  expect(appEngine.createEmptyDataLakes()).toEqual(dataLakeGolden.empty)
})

it('replays the exact source-derived app-side Data Lake purchase and transfer state transitions', () => {
  for (const row of dataLakeGolden.rows) {
    const state=structuredClone(row.state)
    for (const [target,rate] of row.rates) expect(appEngine.getDataLakeTransferRate(state,row.tier,target)).toBe(rate)
    const after=appEngine.tickDataLakeTransfers(row.elapsed)(state)
    expect(after).toEqual(row.tick.after)
    expect(after===state).toBe(row.tick.same)
    const purchase=appEngine.buyBooster(row.tier,4)(state)
    expect(purchase).toEqual(row.buy.after)
    expect(purchase===state).toBe(row.buy.same)
    expect(state).toEqual(row.state)
  }
})

import * as boostRules from '../../packages/tens-engine/src/compute/boostRules.js'
import * as boostLanes from '../../packages/tens-engine/src/compute/boostLanes.js'
import boostGolden from '../../packages/tens-engine/test/power-boost-baseline-vectors.json'

it('retains Power Boost singleton presets, legacy lane identities and exact app export sets', () => {
  expect(Object.keys(appEngine).sort()).toEqual(boostGolden.engineKeys)
  expect(Object.keys(appTierRules).sort()).toEqual(boostGolden.layerKeys)
  for(const [name,value] of Object.entries(boostRules)) expect(appTierRules[name]).toBe(value)
  for(const [name,value] of Object.entries(boostLanes)) {
    if(name in appEngine) expect(appEngine[name]).toBe(value)
  }
})

it('uses the live achievement effect resolver and unchanged activation wrappers, including counters', () => {
  for(const row of boostGolden.vectors) {
    const s=structuredClone(row.state),p=row.preset
    for(const [kind,want] of Object.entries(row.effect)) expect(appEngine.getAchievementEffect(s,kind)).toBe(want)
    expect(appEngine.getComputeBoostMultiplier(s.intro,s)).toBe(row.multiple)
    expect(appEngine.getComputeBoostMaxStacks(s)).toBe(row.max)
    for(const [actual,want] of [
      [appEngine.activateComputeBoost(p,row.tier)(s),row.actions.activate],
      [appEngine.stackComputeBoost(p)(s),row.actions.stack],
      [appEngine.applyLoginAutoBoost(s),row.actions.auto],
      [appEngine.tickComputeBoost(row.elapsed)(s),row.actions.tick],
      [appEngine.tickComputeBoost(row.long)(s),row.actions.tickLong],
    ]) {
      expect(actual).toEqual(want.after)
      expect(actual===s).toBe(want.same)
    }
    expect(s).toEqual(row.state)
  }
})

import * as automationRules from '../../packages/tens-engine/src/automation/intervalRules.js'
import * as automationStatic from '../../packages/tens-engine/src/automation/intervalMechanics.js'
import * as siClean from '../../packages/tens-engine/src/numeric/siCleanSeries.js'
import automationGolden from '../../packages/tens-engine/test/automation-interval-baseline-vectors.json'

it('preserves the public automation and SI-ladder contracts and shared rule identities', () => {
  expect(Object.keys(appEngine).sort()).toEqual(automationGolden.engineKeys)
  expect(Object.keys(appTierRules).sort()).toEqual(automationGolden.layerKeys)
  for(const [name,value] of Object.entries(automationRules)) expect(appTierRules[name]).toBe(value)
  for(const [name,value] of Object.entries({...automationStatic,...siClean})) {
    if(name in appEngine) expect(appEngine[name]).toBe(value)
  }
})

it('retains actual app freeze and earned-effect admission, challenge gating and PP purchase achievement side effects', () => {
  const sameNumber=(actual,want)=>Object.is(actual,want) ||
    (!Number.isSafeInteger(want) && want!==0 && Number.isFinite(actual) &&
      Number.isFinite(want) && Math.abs(actual-want)<=8*Number.EPSILON*Math.abs(want))
  for(const row of automationGolden.intervalRows) {
    expect(sameNumber(appEngine.getAutobuyerIntervalSeconds(row.s,row.id),row.effective)).toBe(true)
  }
  for(const row of automationGolden.globalRows) {
    expect(sameNumber(appEngine.getAutomationIntervalSeconds(row.s,row.key),row.effective)).toBe(true)
  }
  for(const row of automationGolden.cases) {
    const s=structuredClone({...automationGolden.initial,...row.overrides})
    const before=structuredClone(s)
    expect(appEngine.isProductionFrozen(s)).toBe(row.frozen)
    const buy=row.kind==='tierAutobuyer'?appEngine.buyAutobuyerIntervalUpgrade:row.kind==='tierTickspeed'?appEngine.buyTierTickspeedIntervalUpgrade:appEngine.buyAutomationIntervalUpgrade
    const result=buy(row.key)(s)
    expect(result===s).toBe(row.after.same)
    expect(result).toEqual({...s,...row.after.changed})
    expect(s).toEqual(before)
  }
})

import * as purgeEconomy from '../../packages/tens-engine/src/economy/purgeEconomy.js'
import * as purgeEconomyRules from '../../packages/tens-engine/src/economy/purgeEconomyRules.js'
import purgeEconomyGolden from '../../packages/tens-engine/test/fixtures/purge-economy.json'

it('preserves Purge economy app exports, rules and achievement-bound awards', () => {
  expect(Object.keys(appEngine).sort()).toEqual(purgeEconomyGolden.engineKeys)
  expect(Object.keys(appTierRules).sort()).toEqual(purgeEconomyGolden.layerKeys)
  for (const [name,value] of Object.entries(purgeEconomyRules)) expect(appTierRules[name]).toBe(value)
  for (const [name,value] of Object.entries(purgeEconomy)) if (name in appEngine) expect(appEngine[name]).toBe(value)
  for (const row of purgeEconomyGolden.awards) {
    expect(appEngine.getAchievementEffect(row.state,'purgePointAward')).toBe(row.effect)
    expect(appEngine.getPrestigePointsAwarded(row.money,row.level,row.unbounded,row.state)).toBe(row.award)
  }
  for (const row of purgeEconomyGolden.speed) {
    expect(appEngine.getAchievementEffect(row.state,'purgeSpeedBonus')).toBe(row.effect)
    expect(appEngine.getPrestigeProductionMultiplier(row.count,row.unlocked,row.state)).toBeCloseTo(row.multiplier,10)
  }
})

import * as offlineRules from '../../packages/tens-engine/src/state/offlineRules.js'
import * as offlinePolicy from '../../packages/tens-engine/src/state/offlinePolicy.js'
import offlineGolden from '../../packages/tens-engine/test/fixtures/offline-policy.json'

it('preserves the exact offline policy app surface, cap array and earned capture', () => {
  expect(Object.keys(appEngine).sort()).toEqual(offlineGolden.engineKeys)
  expect(Object.keys(appTierRules).sort()).toEqual(offlineGolden.layerKeys)
  for (const [name,value] of Object.entries(offlineRules)) expect(appTierRules[name]).toBe(value)
  for (const [name,value] of Object.entries(offlinePolicy)) if (name in appEngine) expect(appEngine[name]).toBe(value)
  for (const row of offlineGolden.policy) expect(appEngine.getOfflineProgressPolicy(row.state)).toEqual(row.policy)
  for (const row of offlineGolden.plans) {
    const plan=appEngine.getOfflineProgressPlan(row.seconds,row.state)
    expect(plan).toEqual(row.actual)
    expect(Object.isFrozen(plan)).toBe(row.frozen)
  }
})

import * as tierTickspeedRules from '../../packages/tens-engine/src/economy/tierTickspeedRules.js'
import * as tierTickspeed from '../../packages/tens-engine/src/economy/tierTickspeed.js'
import tierTickspeedGolden from '../../packages/tens-engine/test/fixtures/tier-tickspeed.json'

it('preserves the app tier tickspeed keys, shared geometry and live Challenge and earned delivery callbacks', () => {
  expect(Object.keys(appEngine).sort()).toEqual(tierTickspeedGolden.engineKeys)
  expect(Object.keys(appTierRules).sort()).toEqual(tierTickspeedGolden.layerKeys)
  for (const [name,value] of Object.entries(tierTickspeedRules)) expect(appTierRules[name]).toBe(value)
  for (const [name,value] of Object.entries(tierTickspeed)) if (name in appEngine) expect(appEngine[name]).toBe(value)
  for (const row of tierTickspeedGolden.periods) {
    const state=tierTickspeedGolden.states[row.stateIndex]
    const actual=appEngine.getEffectiveTierTickSpeedSeconds(state,row.tierId)
    expect(Number.isFinite(actual) && actual>0).toBe(true)
    expect(Math.abs(actual-row.period)).toBeLessThanOrEqual(16*Number.EPSILON*row.period)
    for (const progress of row.progress) {
      expect(appEngine.getTierProductionProgressPercent(state,row.tierId,progress.previous,progress.elapsed)).toBe(progress.value)
    }
  }
})

import * as foundryBitrateRules from '../../packages/tens-engine/src/storage/foundryBitrateRules.js'
import * as foundryBitrate from '../../packages/tens-engine/src/storage/foundryBitrate.js'
import foundryBitrateGolden from '../../packages/tens-engine/test/fixtures/foundry-bitrate.json'

it('preserves the app Foundry Bitrate and Reclamation public surface and shared reward identities', () => {
  expect(Object.keys(appEngine).sort()).toEqual(foundryBitrateGolden.engineKeys)
  expect(Object.keys(appTierRules).sort()).toEqual(foundryBitrateGolden.layerKeys)
  for (const [name,value] of Object.entries(foundryBitrateRules)) expect(appTierRules[name]).toBe(value)
  for (const [name,value] of Object.entries(foundryBitrate)) expect(appEngine[name]).toBe(value)
  for (const row of foundryBitrateGolden.rates) {
    const intro={capacity:row.capacity,speedCapacity:row.speedCapacity,bitrateGainLevel:row.bitrateGainLevel,unlockedDiskSteps:row.mapIndex?30:1,poolExponentBonuses:foundryBitrateGolden.maps[row.mapIndex]}
    const rate=appEngine.getIntroProductionRate(intro)
    expect(Math.abs(rate-row.rate)).toBeLessThanOrEqual(16*Number.EPSILON*Math.abs(row.rate))
    expect(appEngine.getBitrateGainBits(intro)).toBe(row.gain)
    expect(appEngine.getNextSpeedBasisBits(intro)).toBe(row.next)
  }
})

import * as foundryCapacityRules from '../../packages/tens-engine/src/storage/foundryCapacityRules.js'
import * as foundryCapacity from '../../packages/tens-engine/src/storage/foundryCapacity.js'
import foundryCapacityGolden from '../../packages/tens-engine/test/fixtures/foundry-capacity.json'

it('preserves shared Foundry Capacity geometry and the app-owned live visibility wrapper', () => {
  expect(Object.keys(appEngine).sort()).toEqual(foundryCapacityGolden.engineKeys)
  expect(Object.keys(appTierRules).sort()).toEqual(foundryCapacityGolden.layerKeys)
  for (const [name,value] of Object.entries(foundryCapacityRules)) expect(appTierRules[name]).toBe(value)
  for (const [name,value] of Object.entries(foundryCapacity)) if (name in appEngine) expect(appEngine[name]).toBe(value)
  const decode=value=>value&&typeof value==='object'&&Object.hasOwn(value,'nonfinite')?Number(value.nonfinite):value
  for (const row of foundryCapacityGolden.poolCapacity) {
    const actual=appEngine.getStoragePoolCapacity({intro:{capacity:decode(row.bits)}},row.pool)
    const expected=decode(row.live)
    if (!Number.isFinite(actual)||!Number.isFinite(expected)||Number.isSafeInteger(expected)) expect(actual).toBe(expected)
    else expect(Math.abs(actual-expected)).toBeLessThanOrEqual(16*Number.EPSILON*Math.abs(expected))
  }
})

import * as scaleOverclockRules from '../../packages/tens-engine/src/economy/scaleOverclockRules.js'
import * as scaleOverclock from '../../packages/tens-engine/src/economy/scaleOverclock.js'
import scaleOverclockGolden from '../../packages/tens-engine/test/fixtures/scale-overclock.json'

it('preserves app Scale Up and Overclock projections, live achievement and isolation policies', () => {
  expect(Object.keys(appEngine).sort()).toEqual(scaleOverclockGolden.engineKeys)
  expect(Object.keys(appTierRules).sort()).toEqual(scaleOverclockGolden.layerKeys)
  for (const [name,value] of Object.entries(scaleOverclockRules)) expect(appTierRules[name]).toBe(value)
  for (const [name,value] of Object.entries(scaleOverclock)) if (name in appEngine) expect(appEngine[name]).toBe(value)
  const close = (actual,expected) => {
    if (!Number.isFinite(actual) || !Number.isFinite(expected) || Number.isSafeInteger(expected)) expect(actual).toBe(expected)
    else expect(Math.abs(actual-expected)).toBeLessThanOrEqual(16*Number.EPSILON*Math.abs(expected))
  }
  for (const row of scaleOverclockGolden.states) {
    const {state}=row
    expect(appEngine.getScaleUpTargetTier(state).id).toBe(row.target)
    expect(appEngine.getScaleUpRequirement(state)).toBe(row.requirement)
    expect(appEngine.getOverclockLevel(state)).toBe(row.overclockLevel)
    expect(appEngine.getOverclockRequirement(state)).toBe(row.overclockRequirement)
    expect(appEngine.getOverclockRequirementStep(state)).toBe(row.overclockStep)
    close(appEngine.getScaleUpStepMultiplier(state),row.step)
    for (let i=0;i<row.multipliers.length;i++) close(appEngine.getTierScaleUpMultiplier(state,`tier${String(i+1).padStart(2,'0')}`),row.multipliers[i])
  }
})

import * as accelerateRules from '../../packages/tens-engine/src/economy/accelerateRules.js'
import accelerateGolden from '../../packages/tens-engine/test/fixtures/accelerate.json'

it('preserves existing Accelerate price, affordability, earned effects and challenge clock projection', () => {
  expect(Object.keys(appEngine).sort()).toEqual(accelerateGolden.engineKeys)
  expect(Object.keys(appTierRules).sort()).toEqual(accelerateGolden.layerKeys)
  for (const [name,value] of Object.entries(accelerateRules)) expect(appTierRules[name]).toBe(value)
  const close=(actual,expected)=>{
    if (!Number.isFinite(actual)||!Number.isFinite(expected)||Number.isSafeInteger(expected)) expect(actual).toBe(expected)
    else expect(Math.abs(actual-expected)).toBeLessThanOrEqual(16*Number.EPSILON*Math.abs(expected))
  }
  for(const row of accelerateGolden.states){
    const {state}=row
    close(appEngine.getGlobalTickspeedMultiplierCost(state),row.cost)
    close(appEngine.getGlobalTickspeedMultiplierCostBits(state),row.bits)
    expect(appEngine.isGlobalTickspeedAffordable(state)).toBe(row.affordable)
    close(appEngine.getChallengeClockSpeedMultiplier(state),row.speed)
    close(appEngine.getChallengeClockSpeedStep(state),row.step)
  }
  for(const row of accelerateGolden.direct) close(appEngine.getGlobalTickspeedProductionMultiplier(row.level,row.overclock,row.tuning,row.state),row.production)
})

import * as foundrySpeedSelection from '../../packages/tens-engine/src/storage/foundrySpeedSelection.js'
import foundrySpeedSelectionGolden from '../../packages/tens-engine/test/fixtures/foundry-speed-selection.json'

it('preserves original Foundry speed selection and earned cooldown behavior without changing saves', () => {
  const decode=(k,v)=>v&&typeof v==='object'&&Object.hasOwn(v,'nonfinite')?Number(v.nonfinite):v
  const golden=JSON.parse(JSON.stringify(foundrySpeedSelectionGolden),decode)
  expect(Object.keys(appEngine).sort()).toEqual(golden.engineKeys)
  expect(Object.keys(appTierRules).sort()).toEqual(golden.layerKeys)
  for(const [name,value] of Object.entries(foundrySpeedSelection)) if(name in appEngine) expect(appEngine[name]).toBe(value)
  for(const row of golden.speed){
    expect(appEngine.getFoundrySpeedMaximum(row.intro)).toBe(row.limit)
    expect(appEngine.getFoundrySpeed(row.intro,row.maximum)).toBe(row.direct)
    expect(appEngine.getPoolFoundrySpeedOverride(row.intro,row.poolIndex)).toBe(row.override)
    expect(appEngine.getPoolFoundrySpeed(row.intro,row.poolIndex,row.maximum)).toBe(row.pool)
  }
  for(const row of golden.cooldown){
    expect(appEngine.getFoundrySpeedCooldownSeconds(row.state)).toBe(row.seconds)
    expect(appEngine.getFoundrySpeedRemainingSeconds(row.state,row.now)).toBe(row.remaining)
  }
})

import * as diskTierTopology from '../../packages/tens-engine/src/storage/diskTierTopology.js'
import diskTierTopologyGolden from '../../packages/tens-engine/test/fixtures/disk-tier-topology.json'

it('preserves original disk-to-tier geometry, stranded states and canonical write-cache size keys', () => {
  const decode=(k,v)=>v&&typeof v==='object'&&Object.hasOwn(v,'nonfinite')?Number(v.nonfinite):v
  const golden=JSON.parse(JSON.stringify(diskTierTopologyGolden),decode)
  expect(Object.keys(appEngine).sort()).toEqual(golden.engineKeys)
  expect(Object.keys(appTierRules).sort()).toEqual(golden.layerKeys)
  for(const [name,value] of Object.entries(diskTierTopology)) if(name in appEngine) expect(appEngine[name]).toBe(value)
  for(const row of golden.geometry){
    const size=row.sourceStep===undefined?row.size:appEngine.getDiskLadderSizeBits(row.sourceStep)
    expect(appEngine.getDiskRedeemTierName(row.state,size)).toBe(row.name)
    expect(appEngine.isDiskRedeemable(row.state,size)).toBe(row.redeemable)
    expect(appEngine.isDiskStrandedByAdvancedTier(row.state,size)).toBe(row.stranded)
    expect(appEngine.canDiskSizeFeedWriteCache(size)).toBe(row.canFeed)
    expect(appEngine.getNextDiskLadderSize(size)).toBe(row.next.step===null?row.next.raw:appEngine.getDiskLadderSizeBits(row.next.step))
  }
})

import * as diskCacheProjections from '../../packages/tens-engine/src/storage/diskCacheProjections.js'
import diskCacheProjectionsGolden from '../../packages/tens-engine/test/fixtures/disk-cache-projections.json'

it('preserves original read/write cache projection, legacy state interpretation and tier-claim pause behavior', () => {
  const decode=(k,v)=>v&&typeof v==='object'&&Object.hasOwn(v,'nonfinite')?Number(v.nonfinite):v
  const golden=JSON.parse(JSON.stringify(diskCacheProjectionsGolden),decode)
  expect(Object.keys(appEngine).sort()).toEqual(golden.engineKeys)
  expect(Object.keys(appTierRules).sort()).toEqual(golden.layerKeys)
  for(const [name,value] of Object.entries(diskCacheProjections)) if(name in appEngine) expect(appEngine[name]).toBe(value)
  for(const row of golden.merges){
    expect(appEngine.getDiskWriteCacheCollectedBits(row.merge)).toBe(row.bits)
    expect(appEngine.getDiskWriteCacheTransfers(row.merge)).toEqual(row.transfers)
    expect(appEngine.getDiskWriteCacheSegmentFill(row.merge)).toBe(row.segment)
    expect(appEngine.getDiskWriteCacheFlushFill(row.merge)).toBe(row.flush)
  }
  for(const row of golden.flushes) expect(appEngine.getDiskReadCacheFlushFill(row.flush)).toBe(row.fill)
  for(const row of golden.states){
    expect(appEngine.getDiskWriteCacheMerge(row.state,row.size)).toEqual(row.merge)
    expect(appEngine.getDiskReadCacheFlush(row.state,row.size)).toEqual(row.flush)
    expect(appEngine.isDiskFillExpedited(row.state,row.size)).toBe(row.expedited)
    expect(appEngine.isDiskWriteCacheCollectPaused(row.state,row.size)).toBe(row.writePaused)
    expect(appEngine.isDiskReadCacheFlushPaused(row.state,row.size)).toBe(row.readPaused)
  }
  for(const row of golden.sizes){
    const size=row.step===undefined?row.size:appEngine.getDiskLadderSizeBits(row.step)
    expect(appEngine.isDiskReadCacheEligible(size)).toBe(row.eligible)
  }
})
