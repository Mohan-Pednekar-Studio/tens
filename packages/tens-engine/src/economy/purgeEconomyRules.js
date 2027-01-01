// Base PP earning rate beyond Googol: 1 PP per this many additional money-exponent "powers"
// (orders of magnitude above GOOGOL's own 10^100 exponent). Each Compression upgrade halves this
// until 1 power per PP, then doubles PP per power instead (see getPrestigePowersPerPp/
// getPrestigePpPerPower in engine.js).
export const PRESTIGE_POWERS_PER_PP_BASE = 64
// Each Compression upgrade costs 10^(level+1) PP — 10, 100, 1_000, …
export const PRESTIGE_DOUBLE_PP_UPGRADE_COST_BASE = 10
export const PRESTIGE_SPEED_BONUS_UNLOCK_COST = 1
export const PRESTIGE_SPEED_BONUS_PER_PURGE = 0.1
