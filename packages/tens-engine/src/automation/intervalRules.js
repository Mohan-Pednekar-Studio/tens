// Buy max mode (see isBuyMaxUnlocked/buyTierMaxLevels/repeatPurchaseMax in engine.js): a safety cap
// on how many purchases one Buy-max click can chain. Every ladder it repeats has exponentially
// rising costs, so a real click stops long before this — it only guards against an Infinity balance.
// A power of two so the autobuyer bulk doubling (below) lands exactly on it.
export const BUY_MAX_ITERATION_CAP = 1024

// Historical per-tier PP-cost formula (see engine.js's getAutobuyerUnlockCost) — no longer an
// actual purchase (a tier's autobuyer now unlocks automatically at a prestige-count milestone
// instead, see AUTOBUYER_UNLOCK_MILESTONE_START below), kept only as the pricing benchmark
// the per-tier price scale of the PP-funded upgrades: 1 "PP-equivalent" for the first tier, up
// through 10 for the 10th/last tier.
export const AUTOBUYER_UNLOCK_BASE_COST = 1
// Autobuyer bulk: a tier autobuyer's speed upgrades continue past the interval floor
// (AUTOBUYER_MIN_INTERVAL_SECONDS); each such extra level doubles how many whole levels one attempt may buy
// (2, 4, 8, … — an upper limit, fewer when fewer are affordable; see engine.js's getAutobuyerBulkLevels).
// Capped at BUY_MAX_ITERATION_CAP, the most levels one attempt can buy: 2^10 = 1024.
export const AUTOBUYER_BULK_MAX_EXTRA_LEVELS = Math.floor(Math.log2(BUY_MAX_ITERATION_CAP))
// Tier autobuyer interval upgrade (PP-funded, per tier, permanent): each level multiplies the
// autobuyer's purchase-attempt interval by AUTOBUYER_INTERVAL_MULTIPLIER, from the tier's base (tier N =
// N × AUTOBUYER_BASE_INTERVAL_SECONDS, i.e. 1 s … 10 s) down to
// the AUTOBUYER_MIN_INTERVAL_SECONDS floor (see engine.js's getAutobuyerIntervalSeconds /
// getAutobuyerIntervalMaxLevel). Cost: AUTOBUYER_INTERVAL_UPGRADE_BASE_COST (10 PP × tier number: 10, 20, 30 …),
// doubling per level on the SI-clean 1,2,4,…,64,125,250,500 ladder (×1000 every ten levels) —
// see engine.js's getAutobuyerIntervalUpgradeCost.
export const AUTOBUYER_INTERVAL_UPGRADE_BASE_COST = 10
export const AUTOBUYER_BASE_INTERVAL_SECONDS = 1
export const AUTOBUYER_INTERVAL_MULTIPLIER = 0.9
export const AUTOBUYER_MIN_INTERVAL_SECONDS = 0.01
// Interval upgrade chains for the global/per-tier automations (engine.js's
// buyAutomationIntervalUpgrade / buyTierTickspeedIntervalUpgrade): cost = baseCost's rung of the same
// 1,2,4,…,64,125,… series, advanced per level (siCleanSeriesCost; per-tier chains × tier number); interval = baseSeconds × 0.9^level, 10 ms floor.
// baseCost is the first interval-upgrade level's cost; every automation itself unlocks by Purge
// count (GLOBAL_AUTOMATION_UNLOCK_PURGES, tier milestones) with no unlock cost — only the upgrades.
// Purge count at which each global automation unlocks automatically (no PP cost; see engine.js's
// applyAutobuyerMilestones). The interval-upgrade ladders below are PP-funded and unchanged.
export const GLOBAL_AUTOMATION_UNLOCK_PURGES = { speedUp: 8, scaleUp: 16, restage: 32, overclock: 64, purge: 128 }
export const AUTOMATION_INTERVAL_CONFIG = {
  speedUp: { baseCost: 8, baseSeconds: 1 },
  scaleUp: { baseCost: 16, baseSeconds: 64 },
  restage: { baseCost: 32, baseSeconds: 128 },
  overclock: { baseCost: 32, baseSeconds: 256 },
  purge: { baseCost: 64, baseSeconds: 1024 },
}
// Per-tier tickspeed autobuyer: 100 PP first upgrade, 16 s base.
export const TIER_TICKSPEED_INTERVAL_CONFIG = { baseCost: 100, baseSeconds: 16 }
// How many times the player must have purged before a tier's unit-buying autobuyer unlocks
// automatically (see engine.js's getAutobuyerUnlockMilestone/applyAutobuyerMilestones) — replaces
// the old PP-cost-funded unlock entirely: no purchase, no PP spent, just a milestone reached by
// prestige count. The nth tier unlocks after the nth Purge (tier01 at 1 … tier10 at 10;
// AUTOBUYER_UNLOCK_MILESTONE_START + tierIndex * AUTOBUYER_UNLOCK_MILESTONE_STEP).
export const AUTOBUYER_UNLOCK_MILESTONE_START = 1
export const AUTOBUYER_UNLOCK_MILESTONE_STEP = 1
// Same milestone-based automatic-unlock mechanism as the autobuyer unlock above, but for a tier's
// own tickspeed-multiplier autobuyer (see engine.js's getTierTickspeedAutobuyerMilestone) — starts
// 10 Purges after the tier's autobuyer (Purge n + 10: 11 for tier01 … 20 for tier10),
// reflecting that it's a later-game convenience layered on top of the (now free)
// unit-buying autobuyer above. Also no longer PP-funded.
export const TIER_TICKSPEED_AUTOBUYER_MILESTONE_START = 11
export const TIER_TICKSPEED_AUTOBUYER_MILESTONE_STEP = 1
