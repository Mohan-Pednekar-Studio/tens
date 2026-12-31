import { SCALE_UP_MULTIPLIER_BASE, SCALE_UP_FINAL_TIER_REQUIREMENT_STEP, OVERCLOCK_MULTIPLIER_STEP, OVERCLOCK_REQUIREMENT_STEP } from './scaleOverclockRules.js'
import { normalizeFactoryTuningLevel } from './factoryTuning.js'
import { TIER_DEFINITIONS } from './tierDefinitions.js'
import { clampNonNegative } from '../numeric/engineCore.js'
import { getEffectiveTierCount, hasChallengeEffect, getChallengeEffectTier, getChallengeLever } from '../challenges/challengeRules.js'

export const getScaleUpTunedBase = level => SCALE_UP_MULTIPLIER_BASE + 0.5 * normalizeFactoryTuningLevel('scaleUp', level)
// Price steps add 1% to the bonus each time. Integer hundredths keep the purchased cap exact.
export const getOverclockTunedBase = level =>
  (Math.round((1 + OVERCLOCK_MULTIPLIER_STEP) * 100) + normalizeFactoryTuningLevel('overclock', level)) / 100

// The unconditional production-speed multiplier from Scale Up activations (see scaleUpGame):
// SCALE_UP_MULTIPLIER_BASE raised to scaleUpCount, so each activation doubles it (1x, 2x, 4x,
// 8x, …). the separate Purge Speed Bonus grows linearly once bought; this
// applies automatically as soon as scaleUpCount > 0.
export const getScaleUpMultiplier = (scaleUpCount, tuning = 0) =>
  getScaleUpTunedBase(tuning) ** clampNonNegative(scaleUpCount)

// The index (see state.scaleUpTargetTierIndex) clamped into TIER_DEFINITIONS' actual bounds —
// scaleUpTargetTierIndex itself is deliberately allowed to climb past the last tier (see its own
// comment in createInitialGameState), so this is the one place that clamp is applied.
export const getClampedScaleUpTargetTierIndex = state =>
  Math.min(clampNonNegative(state.scaleUpTargetTierIndex ?? 0), getEffectiveTierCount(state) - 1)

// The tier Scale Up's own requirement (see getScaleUpRequirement below) is currently measured
// against: state.scaleUpTargetTierIndex directly, clamped to the last tier once reached (there's no
// tier past it to keep targeting). Successful earlier Scale Up claims record each target before it
// becomes current; ordinary predecessor progress alone never records a first-time tier.
export const getScaleUpTargetTier = state => TIER_DEFINITIONS[getClampedScaleUpTargetTierIndex(state)]

// Scale Up's requirement, in COMPLETED levels (purchaseLevels - 1) of the current target tier.
// Each of the first TIER_DEFINITIONS.length claims requires 3 levels, letting every newly unlocked
// tier become the next target on the same cadence. Once all tiers have received a claim, repeated
// final-tier claims advance to 6, 9, 12, … completed levels.
export const getScaleUpRequirement = state =>
  SCALE_UP_FINAL_TIER_REQUIREMENT_STEP * (
    Math.max(0, clampNonNegative(state.scaleUpCount ?? 0) - (getEffectiveTierCount(state) - 1)) + 1
  )

// The Overclock level: the last tier's completed-level count at the most recent claim (this run),
// or null before the first claim. It is the ONLY Overclock state — nothing accumulates across
// claims. Legacy saves lacking it fall back to the old banked `overclockCount` field when > 0.
export const getOverclockLevel = state => {
  const level = state.overclockLastClaimCompletedLevels
    ?? (clampNonNegative(state.overclockCount ?? 0) > 0 ? state.overclockCount : null)
  return level === null || level === undefined ? null : clampNonNegative(level)
}

// Overclock's growth factor: compounds OVERCLOCK_MULTIPLIER_STEP (10%, i.e. ×1.1) per Overclock
// level (the completed final-tier level reached at the last claim). Folded directly into
// getGlobalTickspeedProductionMultiplier above — it scales the
// (Money-funded) global tickspeed multiplier's single per-level step, so Overclock
// still has zero effect while that track itself is at level 0/not yet bought (there's no level for
// the boosted step to compound over yet), same as before Overclock existed.
export const getOverclockMultiplier = (overclockLevel, tuning = 0) =>
  getOverclockTunedBase(tuning) ** clampNonNegative(overclockLevel)

// Shared by actual claims and the paid head start. Only advance ladder progress:
// the head start must not simulate purchases, trigger resets or earn achievements.
export const advanceScaleUpProgress = state => {
  const targetTierIndex = getClampedScaleUpTargetTierIndex(state)
  const targetTier = TIER_DEFINITIONS[targetTierIndex]
  const successor = TIER_DEFINITIONS[targetTierIndex + 1]
  return {
    scaleUpCount: (state.scaleUpCount ?? 0) + 1,
    scaleUpTargetTierIndex: clampNonNegative(state.scaleUpTargetTierIndex ?? 0) + 1,
    scaleUpTierCounts: Object.fromEntries(TIER_DEFINITIONS.map((tier, index) => [
      tier.id, (state.scaleUpTierCounts?.[tier.id] ?? 0) + (index <= targetTierIndex ? 1 : 0),
    ])),
    everUnlockedTierIds: {
      [TIER_DEFINITIONS[0].id]: true,
      ...state.everUnlockedTierIds,
      [targetTier.id]: true,
      ...(successor && targetTierIndex + 1 < getEffectiveTierCount(state) ? { [successor.id]: true } : {}),
    },
  }
}

// The caller retains ownership of achievement interpretation and isolated-run tuning.
export const createScaleOverclockMechanics = ({ getAchievementEffect, effectiveFactoryTuning, ACHIEVEMENT_DEFINITIONS, isAchievementEarned }) => {
  const getTierScaleUpMultiplier = (state, tierId) => {
    if (hasChallengeEffect(state, 'scaleUpNoDoubling') || getChallengeEffectTier(state, 'singleInstance') === tierId) return 1
    const count = state.scaleUpTierCounts?.[tierId] ?? state.scaleUpCount ?? 0
    const earnedBonus = count > 0 ? getAchievementEffect(state, 'scaledTierProduction') : 1
    return getScaleUpMultiplier(count, effectiveFactoryTuning(state, 'scaleUp')) ** getChallengeLever(state, 'scaleUpPower', 1) * earnedBonus
  }

  // The first Overclock requires 5 completed last-tier levels — a minimum only, the player may keep
  // climbing before claiming. Later claims require four completed levels more (fewer with Overclock step achievements) than the
  // completed-level count the previous claim was actually taken at
  // (state.overclockLastClaimCompletedLevels + getOverclockRequirementStep) — e.g. available at 5,
  // claimed at 7 → next available at 11 at step 4; claimed at 11 → next at 15. Never a predetermined
  // ladder. Legacy saves written before overclockLastClaimCompletedLevels existed fall back to
  // overclockCount itself (the level recorded by the previous claim under the old semantics).
  const getOverclockRequirement = state => {
    const lastClaim = getOverclockLevel(state)
    if (lastClaim === null) return 5
    return lastClaim + getOverclockRequirementStep(state)
  }

  // The step added to the previous claim's level: OVERCLOCK_REQUIREMENT_STEP (4), minus 1 per earned Overclock
  // step achievement (see layers.js), never below 1.
  const getOverclockRequirementStep = state => {
    const reduced = ACHIEVEMENT_DEFINITIONS.filter(def => def.group === 'overclockStep' && isAchievementEarned(state, def.id)).length
    return Math.max(1, OVERCLOCK_REQUIREMENT_STEP - reduced)
  }

  // What one Scale Up claim multiplies a tier's production by right now (2 normally; `scaleUpPower` lever: 2^power;
  // F22 Scale Out: 1). Used by MainPage's Scale Up card and button; getTierScaleUpMultiplier applies the same power per claim.
  const getScaleUpStepMultiplier = state =>
    hasChallengeEffect(state, 'scaleUpNoDoubling') ? 1 : getScaleUpTunedBase(effectiveFactoryTuning(state, 'scaleUp')) ** getChallengeLever(state, 'scaleUpPower', 1)

  return { getTierScaleUpMultiplier, getOverclockRequirement, getOverclockRequirementStep, getScaleUpStepMultiplier }
}
