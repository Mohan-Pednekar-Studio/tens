// Base offline policy and the two approved Sleep mode achievement rewards.
export const OFFLINE_PROGRESS_SPEED_MULTIPLIER = 0.5
export const OFFLINE_PROGRESS_FULL_SPEED_THRESHOLD_SECONDS = 10 * 60
export const GOOGOL_SLEEP_SPEED_MULTIPLIER = 0.6
export const HIBERNATE_FULL_SPEED_THRESHOLD_SECONDS = 60 * 60
// Progress accrued while the game wasn't open (see engine.js's applyOfflineProgress) is
// simulated at 50% of normal speed, for the entire game (main game tiers and the Byte Foundry
// alike — tickGame unconditionally drives both, see applyOfflineProgress) — a courtesy for short
// absences, not a way to make the autobuyer loop outrun active play. This multiplier only kicks in
// once the absence exceeds OFFLINE_PROGRESS_FULL_SPEED_THRESHOLD_SECONDS above — a shorter absence
// is simulated at 100% speed instead, as if the screen had been on the whole time.
// Real-world elapsed time at or below this threshold is simulated at 100% speed (no reduction)
// and never surfaces the offline-progress notice — short enough that the player wouldn't notice
// the absence anyway. Only once elapsed time exceeds this does OFFLINE_PROGRESS_SPEED_MULTIPLIER
// apply (to the entire elapsed duration, not just the portion past the threshold) and the notice
// appear. See getOfflineEffectiveSeconds in engine.js.
// Real-world elapsed time is capped at 24 hours before the speed multiplier is applied, so a
// very long absence can't turn into an unbounded simulation loop on load.
export const MAX_OFFLINE_SECONDS = 24 * 60 * 60
// Sleep mode cap (Firmware → Prestige): a save starts at SLEEP_MODE_BASE_CAP_SECONDS (4h) of simulated
// absence; each PP level adds SLEEP_MODE_CAP_STEP_SECONDS (4h), up to MAX_OFFLINE_SECONDS (24h) at the
// last level. Costs are per level (4, 40, 400, 4,000, 40,000 PP). See engine.js's getMaxOfflineSeconds.
export const SLEEP_MODE_BASE_CAP_SECONDS = 4 * 60 * 60
export const SLEEP_MODE_CAP_STEP_SECONDS = 4 * 60 * 60
export const SLEEP_MODE_CAP_UPGRADE_COSTS = [4, 40, 400, 4000, 40000]
