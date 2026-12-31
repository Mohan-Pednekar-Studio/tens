import { ACCELERATE_REWARDED_START_COST_BYTES, ACCELERATE_START_COST_BYTES, GLOBAL_TICKSPEED_PRODUCTION_STEP } from './accelerateRules.js'
import { BITS_PER_BYTE, MONEY_ID } from './currencyRules.js'
import { clampNonNegative } from '../numeric/engineCore.js'
import { getActiveChallenge, hasChallengeEffect, getChallengeLever } from '../challenges/challengeRules.js'
import { getOverclockLevel, getOverclockMultiplier } from './scaleOverclock.js'

// Keep seeded runs on their existing tuning. Normal Factory uses the 1,000 B ladder
// until the home save earns Megahertz myth, which permanently restores a 10 B start.
export const isIsolatedAccelerateRun = state => Boolean(state.runLevers || getActiveChallenge(state))

// The app owns the achievement policy and isolated-run tuning, plus purchase and reveal state.
export const createAccelerateMechanics = ({ isAchievementEarned, getAchievementEffect, effectiveFactoryTuning }) => {
  const getGlobalTickspeedMultiplierCost = state => {
    const base = isIsolatedAccelerateRun(state) || isAchievementEarned(state, 'megahertzMyth')
      ? ACCELERATE_REWARDED_START_COST_BYTES
      : ACCELERATE_START_COST_BYTES
    return base * 10 ** clampNonNegative(state.globalTickspeedMultiplier)
  }
  const getGlobalTickspeedMultiplierCostBits = state => getGlobalTickspeedMultiplierCost(state) * BITS_PER_BYTE

  const isGlobalTickspeedAffordable = state =>
    (state.resources?.[MONEY_ID] ?? 0) >= getGlobalTickspeedMultiplierCostBits(state)

  // The speed multiplier every tier gets from Speed Up. Every level compounds the same base
  // production step, scaled by the permanent Overclock multiplier.
  const getGlobalTickspeedStep = (overclockLevel, tuning, state) =>
    GLOBAL_TICKSPEED_PRODUCTION_STEP * getOverclockMultiplier(overclockLevel, tuning) * getAchievementEffect(state, 'accelerateStep')

  const getGlobalTickspeedProductionMultiplier = (level, overclockLevel = 0, tuning = 0, state) =>
    (1 + getGlobalTickspeedStep(overclockLevel, tuning, state)) ** clampNonNegative(level ?? 0)

  // The Accelerate multiplier as it acts on production right now (F21 Base Clock: 1, Overclock has no effect with it;
  // `clockSpeedPower` lever: raised to that power). Shared by tier periods and MainPage's Accelerate card.
  const getChallengeClockSpeedMultiplier = state => hasChallengeEffect(state, 'clockSpeedDisabled')
    ? 1
    : getGlobalTickspeedProductionMultiplier(state.globalTickspeedMultiplier ?? null, getOverclockLevel(state) ?? 0, effectiveFactoryTuning(state, 'overclock'), state) ** getChallengeLever(state, 'clockSpeedPower', 1)

  // The Accelerate bonus one level currently adds, as a fraction (0.01 = +1%/level): the base step scaled by the Overclock
  // level, then the `clockSpeedPower` lever; 0 under F21 Base Clock. What MainPage's Accelerate card shows.
  const getChallengeClockSpeedStep = state => hasChallengeEffect(state, 'clockSpeedDisabled')
    ? 0
    : (1 + getGlobalTickspeedStep(getOverclockLevel(state) ?? 0, effectiveFactoryTuning(state, 'overclock'), state)) ** getChallengeLever(state, 'clockSpeedPower', 1) - 1

  return { getGlobalTickspeedMultiplierCost, getGlobalTickspeedMultiplierCostBits, isGlobalTickspeedAffordable, getGlobalTickspeedProductionMultiplier, getChallengeClockSpeedMultiplier, getChallengeClockSpeedStep, getGlobalTickspeedStep }
}
