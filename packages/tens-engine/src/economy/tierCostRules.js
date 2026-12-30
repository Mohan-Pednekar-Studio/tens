// The purchase block size a tier's level 1 (the very start of a run) requires to complete: buying
// this many pieces of it advances a tier from level 1 to level 2. This is only the *default/
// starting* value, not a fixed constant used throughout the game — the effective, current block
// size is computed at runtime by engine.js's getPurchaseBlockSize(state) and can grow over the
// course of a run (see PURCHASE_BLOCK_SIZE_GROWTH_INTERVAL_LEVELS/PURCHASE_BLOCK_SIZE_GROWTH_STEP
// below), so nothing in the game should treat this value as fixed forever. A tier's current level
// and its progress toward completing that level are tracked directly in state
// (purchaseLevels/purchaseLevelProgress, see engine.js's createInitialGameState) rather than
// derived by dividing a lifetime purchase count by a block size — see docs/DESIGN_HISTORY.md for
// why (the block size isn't fixed, so there's no single divisor to derive a level from after the
// fact).
export const DEFAULT_PURCHASE_BLOCK_SIZE = 8

// Every this many levels the LAST tier completes, the (global, shared-by-every-tier) purchase
// block size grows by PURCHASE_BLOCK_SIZE_GROWTH_STEP (see engine.js's getPurchaseBlockSize) — ties
// growth to the same "flagship" progress marker getScaleUpRequirement/isLastTierTickspeedXpUnlocked/
// purgeCardEverRevealed already key off, rather than any other tier or a global total.
export const PURCHASE_BLOCK_SIZE_GROWTH_INTERVAL_LEVELS = 100
// Factory tier cost spacing (powers of ten between consecutive levels, after the first three) starts at
// the tier number and grows by 1 after every this-many levels at the same spacing (getTierCostExponent).
export const TIER_COST_SPACING_GROWTH_LEVELS = 10
// The amount the block size grows by every PURCHASE_BLOCK_SIZE_GROWTH_INTERVAL_LEVELS.
export const PURCHASE_BLOCK_SIZE_GROWTH_STEP = 1
