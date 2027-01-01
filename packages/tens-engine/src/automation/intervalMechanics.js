import { BUY_MAX_ITERATION_CAP, AUTOBUYER_UNLOCK_BASE_COST, AUTOBUYER_BULK_MAX_EXTRA_LEVELS, AUTOBUYER_INTERVAL_UPGRADE_BASE_COST, AUTOBUYER_BASE_INTERVAL_SECONDS, AUTOBUYER_INTERVAL_MULTIPLIER, AUTOBUYER_MIN_INTERVAL_SECONDS, GLOBAL_AUTOMATION_UNLOCK_PURGES, AUTOMATION_INTERVAL_CONFIG, TIER_TICKSPEED_INTERVAL_CONFIG, AUTOBUYER_UNLOCK_MILESTONE_START, AUTOBUYER_UNLOCK_MILESTONE_STEP, TIER_TICKSPEED_AUTOBUYER_MILESTONE_START, TIER_TICKSPEED_AUTOBUYER_MILESTONE_STEP } from './intervalRules.js'
import { TIER_DEFINITIONS, TIER_INDEX_BY_ID } from '../economy/tierDefinitions.js'
import { clampNonNegative } from '../numeric/engineCore.js'
import { siCleanSeriesCost } from '../numeric/siCleanSeries.js'

// Historical PP-cost formula — a tier's autobuyer no longer costs PP to unlock at all; it unlocks
// automatically at a prestige-count milestone instead (see getAutobuyerUnlockMilestone/
// applyAutobuyerMilestones below and "Autobuyer unlock" in CLAUDE.md). Kept only as the pricing
// price scale of PP purchases: 1 PP-equivalent for the first tier, up through 10 for
// the 10th/last tier.
export const getAutobuyerUnlockCost = tierId => {
  const tierIndex = Math.max(0, (TIER_INDEX_BY_ID[tierId] ?? -1))
  return AUTOBUYER_UNLOCK_BASE_COST * (tierIndex + 1)
}

// Number of purges required before a tier's unit-buying autobuyer unlocks automatically (see
// applyAutobuyerMilestones) — no PP cost at all: the nth tier unlocks after the nth Purge.
export const getAutobuyerUnlockMilestone = tierId => {
  const tierIndex = Math.max(0, (TIER_INDEX_BY_ID[tierId] ?? -1))
  return AUTOBUYER_UNLOCK_MILESTONE_START + tierIndex * AUTOBUYER_UNLOCK_MILESTONE_STEP
}

// Number of purges required before a tier's own tickspeed autobuyer unlocks automatically (see
// applyAutobuyerMilestones) — Purge n + 10 for the nth tier (11 for tier01 … 20 for tier10). Also no PP cost.
export const getTierTickspeedAutobuyerMilestone = tierId => {
  const tierIndex = Math.max(0, (TIER_INDEX_BY_ID[tierId] ?? -1))
  return TIER_TICKSPEED_AUTOBUYER_MILESTONE_START + tierIndex * TIER_TICKSPEED_AUTOBUYER_MILESTONE_STEP
}

// Auto-unlocks every tier's autobuyer/tier-tickspeed-autobuyer whose milestone (see
// getAutobuyerUnlockMilestone/getTierTickspeedAutobuyerMilestone) is met by state.purge.count —
// called from purgeGame right after count is incremented. Never revokes an
// already-unlocked tier and returns the same state reference if nothing newly qualifies, matching
// every other engine function's no-op convention — safe to call as often as needed since
// purge.count only ever grows.
export const applyAutobuyerMilestones = state => {
  const count = clampNonNegative(state.purge?.count ?? 0)
  let changed = false
  const nextAutobuyers = { ...state.autobuyers }
  const nextTierTickspeedAutobuyer = { ...state.tierTickspeedAutobuyer }
  TIER_DEFINITIONS.forEach(tier => {
    if ((nextAutobuyers[tier.id] ?? null) === null && count >= getAutobuyerUnlockMilestone(tier.id)) {
      nextAutobuyers[tier.id] = 1
      changed = true
    }
    if (!nextTierTickspeedAutobuyer[tier.id] && count >= getTierTickspeedAutobuyerMilestone(tier.id)) {
      nextTierTickspeedAutobuyer[tier.id] = true
      changed = true
    }
  })
  const globals = {}
  if (!state.autoGlobalTickspeed && count >= GLOBAL_AUTOMATION_UNLOCK_PURGES.speedUp) globals.autoGlobalTickspeed = true
  if (!state.autoXpTickspeed && count >= GLOBAL_AUTOMATION_UNLOCK_PURGES.restage) globals.autoXpTickspeed = true
  if (!state.autoScaleUp && count >= GLOBAL_AUTOMATION_UNLOCK_PURGES.scaleUp) globals.autoScaleUp = true
  if (!state.autoOverclock && count >= GLOBAL_AUTOMATION_UNLOCK_PURGES.overclock) globals.autoOverclock = true
  if ((state.autoPurge ?? null) === null && count >= GLOBAL_AUTOMATION_UNLOCK_PURGES.purge) globals.autoPurge = 1
  if (!changed && Object.keys(globals).length === 0) return state
  return { ...state, ...globals, autobuyers: nextAutobuyers, tierTickspeedAutobuyer: nextTierTickspeedAutobuyer }
}

export const getAutobuyerBaseIntervalSeconds = tierId =>
  AUTOBUYER_BASE_INTERVAL_SECONDS * ((TIER_INDEX_BY_ID[tierId] ?? 0) + 1)

export const getAutobuyerIntervalMaxLevel = tierId =>
  Math.max(0, Math.ceil(Math.log(AUTOBUYER_MIN_INTERVAL_SECONDS / getAutobuyerBaseIntervalSeconds(tierId)) / Math.log(AUTOBUYER_INTERVAL_MULTIPLIER)))

export const getAutobuyerIntervalSecondsAtLevel = (tierId, level) =>
  Math.max(AUTOBUYER_MIN_INTERVAL_SECONDS, getAutobuyerBaseIntervalSeconds(tierId) * AUTOBUYER_INTERVAL_MULTIPLIER ** level)

export const getPurchasedAutobuyerIntervalSeconds = (state, tierId) =>
  getAutobuyerIntervalSecondsAtLevel(tierId, state.autobuyerIntervalLevels?.[tierId] ?? 0)

// Speed upgrades continue past the interval floor (getAutobuyerIntervalMaxLevel): each extra level doubles
// the whole levels one autobuyer attempt may buy — 1 at/below the floor, then 2, 4, 8, … (see
// AUTOBUYER_BULK_MAX_EXTRA_LEVELS). Only an upper limit: an attempt buys as many as are affordable.
export const getAutobuyerBulkExtraLevels = (state, tierId) =>
  Math.min(
    AUTOBUYER_BULK_MAX_EXTRA_LEVELS,
    Math.max(0, (state.autobuyerIntervalLevels?.[tierId] ?? 0) - getAutobuyerIntervalMaxLevel(tierId)),
  )
export const getAutobuyerBulkLevels = (state, tierId) => 2 ** getAutobuyerBulkExtraLevels(state, tierId)

// Highest speed-upgrade level for a tier autobuyer: the interval floor plus the bulk-doubling levels.
export const getAutobuyerSpeedUpgradeMaxLevel = tierId => getAutobuyerIntervalMaxLevel(tierId) + AUTOBUYER_BULK_MAX_EXTRA_LEVELS

// Tier autobuyer speed: tier number × AUTOBUYER_INTERVAL_UPGRADE_BASE_COST (10, 20, 30 … PP) × the doubling ladder.
export const getAutobuyerIntervalUpgradeCost = (level, tierId = TIER_DEFINITIONS[0].id) =>
  ((TIER_INDEX_BY_ID[tierId] ?? 0) + 1) * siCleanSeriesCost(AUTOBUYER_INTERVAL_UPGRADE_BASE_COST, level)

const getIntervalMaxLevelForBase = baseSeconds =>
  Math.max(0, Math.ceil(Math.log(AUTOBUYER_MIN_INTERVAL_SECONDS / baseSeconds) / Math.log(AUTOBUYER_INTERVAL_MULTIPLIER)))

// Global automation interval chains (speedUp / scaleUp / restage / overclock / purge): AUTOMATION_INTERVAL_CONFIG.
export const getAutomationIntervalMaxLevel = key => getIntervalMaxLevelForBase(AUTOMATION_INTERVAL_CONFIG[key].baseSeconds)
export const getPurchasedAutomationIntervalSeconds = (state, key) =>
  Math.max(
    AUTOBUYER_MIN_INTERVAL_SECONDS,
    AUTOMATION_INTERVAL_CONFIG[key].baseSeconds * AUTOBUYER_INTERVAL_MULTIPLIER ** (state.automationIntervalLevels?.[key] ?? 0),
  )
export const getAutomationIntervalUpgradeCost = (key, level) =>
  siCleanSeriesCost(AUTOMATION_INTERVAL_CONFIG[key].baseCost, level)

// The automation each chain speeds up must already be unlocked.
export const isAutomationIntervalChainAvailable = (state, key) => {
  if (key === 'speedUp') return Boolean(state.autoGlobalTickspeed)
  if (key === 'scaleUp') return Boolean(state.autoScaleUp)
  if (key === 'restage') return Boolean(state.autoXpTickspeed)
  if (key === 'overclock') return Boolean(state.autoOverclock)
  if (key === 'purge') return (state.autoPurge ?? null) !== null
  return false
}
export const isAutomationIntervalChainUnlocked = isAutomationIntervalChainAvailable

// Per-tier tickspeed autobuyer chain: TIER_TICKSPEED_INTERVAL_CONFIG.
export const getTierTickspeedIntervalMaxLevel = () => getIntervalMaxLevelForBase(TIER_TICKSPEED_INTERVAL_CONFIG.baseSeconds)
export const getTierTickspeedIntervalSeconds = (state, tierId) =>
  Math.max(
    AUTOBUYER_MIN_INTERVAL_SECONDS,
    TIER_TICKSPEED_INTERVAL_CONFIG.baseSeconds * AUTOBUYER_INTERVAL_MULTIPLIER ** (state.tierTickspeedIntervalLevels?.[tierId] ?? 0),
  )
export const getTierTickspeedIntervalUpgradeCost = (level, tierId = TIER_DEFINITIONS[0].id) =>
  ((TIER_INDEX_BY_ID[tierId] ?? 0) + 1) * siCleanSeriesCost(TIER_TICKSPEED_INTERVAL_CONFIG.baseCost, level)
