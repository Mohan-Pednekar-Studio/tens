import { TIER_DEFINITIONS, TIER_INDEX_BY_ID } from './tierDefinitions.js'
import { TICKSPEED_MULTIPLIER_BASE_EXPONENT, TICKSPEED_PRODUCTION_STEP, LAST_TIER_XP_TICKSPEED_STEP, LAST_TIER_XP_TICKSPEED_MIN_CONSUMPTION_PERCENT, LAST_TIER_XP_TICKSPEED_MIN_CONSUMPTION_FLOOR, getTierBaseTickSpeedSeconds } from './tierTickspeedRules.js'
import { HALF_STEP_PRODUCTION_STEP, CLOCK_SKEW_PERIOD_MULTIPLIER, NOISY_NEIGHBOUR_PERIOD_STEP } from '../challenges/challengeDefinitions.js'
import { getEffectiveTickspeedLevel, getChallengeEffectTier, getEffectiveLastTier } from '../challenges/challengeRules.js'
import { clampNonNegative, getLastTierId, TICK_ACCUMULATION_EPSILON } from '../numeric/engineCore.js'

// Floor for getEffectiveTierTickSpeedSeconds' returned period — a pure numerical-safety guard,
// not a balance constant. A sufficiently large tickspeed multiplier (in practice, only the last
// tier's XP-funded one, which compounds — see getLastTierXpTickspeedMultiplier) can overflow to
// Infinity in double-precision float, which would divide the base period down to exactly 0. That
// 0 then feeds tickGame's `ticksElapsed = accumulated / tickSpeed` as Infinity, and `accumulated -
// ticksElapsed * tickSpeed` collapses to `Infinity * 0 = NaN`, permanently corrupting that tier's
// production accumulator (and, via clampNonNegative treating NaN as "not finite", silently
// zeroing the produced tier's owned/resources every tick from then on — not a one-off glitch,
// since the NaN accumulator never recovers on its own). lastTierXpConsumed/purge.xp reset to 0
// on every Prestige/Scale Up (see purgeGame/scaleUpGame), which makes this overflow far less
// reachable in practice than when this guard was first added, but this floor is kept regardless as
// defense in depth — a single long enough run before the next reset could still in principle drive
// it there. Clamping the period to this floor instead keeps ticksElapsed a large-but-finite
// integer, which is safe.
const MIN_EFFECTIVE_TIER_TICK_SPEED_SECONDS = 1e-9

// Per-tier base cost for the tickspeed multiplier ladder (see getTickspeedMultiplierCost below):
// 10^10 for the first tier (index 0), decreasing by a power of ten per subsequent tier — 10^9,
// 10^8, … 10^1 for the 10th/last tier (index 9). An out-of-range index is clamped to the valid
// range rather than throwing.
export const getTickspeedMultiplierBaseCost = tierIndex => {
  const clampedIndex = Math.min(TIER_DEFINITIONS.length - 1, Math.max(0, tierIndex))
  return 10 ** (TICKSPEED_MULTIPLIER_BASE_EXPONENT - clampedIndex)
}

// Resource cost to reach tickspeed multiplier level `targetLevel` on a tier, paid in that tier's
// own resource: the tier's base cost (see getTickspeedMultiplierBaseCost) raised to
// (targetLevel - 1) — level 1 (the free baseline every tier already starts at) costs base^0 = 1,
// never actually charged; the first real purchase (level 1 → 2) costs exactly the base cost
// itself (base^1); each level after that multiplies the cost by another factor of the base
// (base^2, base^3, …) — e.g. the 2nd tier's (index 1, base 10^9) level-4 cost is (10^9)^3 = 10^27.
export const getTickspeedMultiplierCost = (tierId, targetLevel) => {
  const tierIndex = Math.max(0, (TIER_INDEX_BY_ID[tierId] ?? -1))
  return getTickspeedMultiplierBaseCost(tierIndex) ** Math.max(0, clampNonNegative(targetLevel) - 1)
}

// What buyTickspeedMultiplier actually spends to reach `targetLevel`: the full getTickspeedMultiplierCost (every tier).
export const getTickspeedMultiplierSpend = (tierId, targetLevel) => {
  const cost = getTickspeedMultiplierCost(tierId, targetLevel)
  return cost
}

// Owned count buyTickspeedMultiplier requires before buying `targetLevel`: the requirement itself,
// and at least spend + 1 so a purchase never drains the tier to 0 generators — except the last tier (QB), which may
// spend down to exactly 0 (it is bought with Bits and top of the ladder; a manual Restage at 0 QB then earns 'quettaSpent' — see restageManually).
export const getTickspeedMultiplierRequirement = (tierId, targetLevel) =>
  Math.max(getTickspeedMultiplierCost(tierId, targetLevel), getTickspeedMultiplierSpend(tierId, targetLevel) + (tierId === getLastTierId() ? 0 : 1))

// The speed multiplier from a tier's tickspeed multiplier level: level 1 (the free baseline every
// tier starts at) is ×1 — no bonus — and each level after that speeds up this tier's own delivery
// frequency by another TICKSPEED_PRODUCTION_STEP (10%): level 2 = ×1.1, level 3 = ×1.21, … Divided
// into getEffectiveTierTickSpeedSeconds's effective period rather than multiplied into a
// production credit, so it changes how *often* a batch lands, not how big one is (see "Tickspeed
// multiplier" in CLAUDE.md). This is the exact formula that used to drive autobuyer
// purchase-attempt frequency before that effect moved off autobuyers entirely — the tickspeed
// multiplier button has no effect on how often the autobuyer attempts a purchase (see the flat
// rate used in tickGame below). `null` (tier has no autobuyer at all — never unlocked) is treated
// as level 1 (no bonus), same defensive convention used elsewhere in this file.
export const getTickspeedProductionMultiplier = (level, step = TICKSPEED_PRODUCTION_STEP) =>
  (1 + step) ** clampNonNegative((level ?? 1) - 1)

// The last tier's own tickspeed multiplier once XP-funded (see isLastTierTickspeedXpUnlocked) —
// compounds LAST_TIER_XP_TICKSPEED_STEP (1%) per cumulative XP ever consumed via
// consumeXpForLastTierTickspeed, matching the same multiplicative form every other tier's own
// (1 + TICKSPEED_PRODUCTION_STEP)^(level-1) tickspeed multiplier uses — e.g. 37 XP consumed =
// 1.01^37 ≈ ×1.446, not a flat +37%.
export const getLastTierXpTickspeedMultiplier = xpConsumed =>
  (1 + LAST_TIER_XP_TICKSPEED_STEP) ** clampNonNegative(xpConsumed)

// The minimum amount a single consumeXpForLastTierTickspeed call may spend: at least
// LAST_TIER_XP_TICKSPEED_MIN_CONSUMPTION_PERCENT (10%) of the XP already consumed this way, so
// each further investment must be a meaningfully larger commitment than the last one — floored at
// LAST_TIER_XP_TICKSPEED_MIN_CONSUMPTION_FLOOR (1) since the percentage term alone is 0 before any
// XP has ever been consumed this way.
export const getLastTierXpTickspeedMinConsumption = xpConsumed => Math.max(
  LAST_TIER_XP_TICKSPEED_MIN_CONSUMPTION_FLOOR,
  Math.ceil(LAST_TIER_XP_TICKSPEED_MIN_CONSUMPTION_PERCENT * clampNonNegative(xpConsumed))
)

export const createTierTickspeedMechanics = ({ getChallengeClockSpeedMultiplier, getTierAchievementDeliveryMultiplier }) => {
  // A tier's actual production period after both tickspeed multipliers shrink it (see "Tier
  // production tickspeed" in CLAUDE.md) — the per-tier tickspeed level and the global tickspeed
  // multiplier both speed up how *often* a tier delivers a batch, not how much lands each time (see
  // "Tickspeed multiplier"/"The global tickspeed multiplier" below), so both divide the tier's own
  // getTierBaseTickSpeedSeconds instead of multiplying its production. Overclock has no separate
  // third factor here — its effect is already folded into globalTickspeedMultiplier itself, via
  // getGlobalTickspeedProductionMultiplier's own overclockLevel parameter (see "Overclock" below).
  // Always >= 1 in practice (both multipliers here are always >= 1), so this only ever shrinks
  // (never grows) the base period.
  const getEffectiveTierTickSpeedSeconds = (state, tierId) => {
    // The last tier's separate XP-funded upgrade (see consumeXpForLastTierTickspeed) composes with
    // its own resource-funded tickspeed level rather than replacing it.
    const tickspeedMultiplier = getTickspeedProductionMultiplier(getEffectiveTickspeedLevel(state, tierId), getChallengeEffectTier(state, 'halfStep') === tierId ? HALF_STEP_PRODUCTION_STEP : TICKSPEED_PRODUCTION_STEP)
      * (tierId === getEffectiveLastTier(state).id ? getLastTierXpTickspeedMultiplier(state.lastTierXpConsumed ?? 0) : 1)
    const globalTickspeedMultiplier = getChallengeClockSpeedMultiplier(state)
    // F13 Clock Skew doubles the tier's base period; F17 Noisy Neighbour lengthens every other tier's period per Zettabytes level.
    const noisyTier = getChallengeEffectTier(state, 'noisyNeighbour')
    const challengePeriodFactor = (getChallengeEffectTier(state, 'clockSkew') === tierId ? CLOCK_SKEW_PERIOD_MULTIPLIER : 1)
      * (noisyTier && noisyTier !== tierId ? (1 + NOISY_NEIGHBOUR_PERIOD_STEP) ** Math.max(0, (state.tickspeedLevels?.[noisyTier] ?? 1) - 1) : 1)
    const period = getTierBaseTickSpeedSeconds(tierId) * challengePeriodFactor / (tickspeedMultiplier * globalTickspeedMultiplier * getTierAchievementDeliveryMultiplier(state, tierId))
    // See MIN_EFFECTIVE_TIER_TICK_SPEED_SECONDS above — guards against a multiplier large enough to
    // overflow this division to a non-finite/zero period.
    return Number.isFinite(period) && period > 0 ? period : MIN_EFFECTIVE_TIER_TICK_SPEED_SECONDS
  }

  // How far a tier's production accumulator has filled toward its next delivered batch, as a
  // whole percent — 0 right after a batch is delivered, 100 the instant it's about to fire (see
  // tickGame's tierProductionAccumulators handling and "Tier production tickspeed" in CLAUDE.md).
  // Pass the tier's *previous* banked accumulator (e.g. from a UI-side ref tracking the prior
  // render, since state itself only stores the post-delivery wrapped remainder) to instead report
  // 100 for the one render where a delivery just happened, rather than the wrapped-down remainder —
  // that's previousAccumulator + elapsedSeconds >= this tier's own effective tickspeed, where
  // elapsedSeconds defaults to 1 (matching a full real second, e.g. one offline-progress replay
  // step) but callers driven by the live tick loop should pass the real per-tick value
  // (TICK_RATE_MS / 1000). Not currently called from MainPage — the per-tier tick-progress ring
  // that once consumed this was removed (every tier's tickspeed being unified at 1s made all ten
  // rings sweep in unison and carry no information); kept here with its own unit tests for a future
  // consumer that needs sub-tick production progress.
  const getTierProductionProgressPercent = (state, tierId, previousAccumulator, elapsedSeconds = 1) => {
    const tickSpeed = getEffectiveTierTickSpeedSeconds(state, tierId)
    // Same TICK_ACCUMULATION_EPSILON tolerance tickGame's own crossing check uses (see there):
    // absorbs floating-point drift from repeatedly summing a fractional elapsedSeconds — e.g. ten
    // additions of 0.1 land on 0.9999999999999999 rather than exactly 1 — without this tolerance the
    // "just delivered" 100% flash would be silently skipped.
    if (previousAccumulator != null && previousAccumulator + elapsedSeconds >= tickSpeed - TICK_ACCUMULATION_EPSILON) return 100
    const accumulated = state.tierProductionAccumulators?.[tierId] ?? 0
    return Math.min(100, Math.max(0, Math.round((accumulated / tickSpeed) * 100)))
  }
  return { getEffectiveTierTickSpeedSeconds, getTierProductionProgressPercent }
}
