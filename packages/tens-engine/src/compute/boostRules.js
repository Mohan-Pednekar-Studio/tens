// --- Byte Foundry Compute Boost --- see getComputeBoostMultiplier/activateComputeBoost/
// tickComputeBoost in engine.js and intro.computeBoosts in createInitialGameState. Activating a boost now spends exactly 1
// token of whichever compute-ladder tier the player selects (see issue #326) — Core through
// Megacomputer — rather than always a Compute Core: the values below are the BASE (tier 1 = Core)
// preset strength/duration, identical whichever tier funds it (a higher tier broadens which Factory
// tiers it covers instead; see docs/DESIGN_HISTORY.md).
// Grants a temporary production-speed multiplier applied to Memory's own passive production (Byte
// Foundry) and tier01's/Kilobytes' production (the main game) simultaneously — "the base
// production tier of each screen." Keyed by preset name; `multiplier` compounds nothing else in
// (applied as a flat extra factor), `durationSeconds` is how long one activation lasts before
// decaying back to inactive (see tickComputeBoost).
// Total extra production (multiplier - 1) × durationSeconds increases Burst → Standard → Sustain
// by design (190 / 240 / 600 at tier 1) — the earlier 32×/60s, 8×/600s, 2×/3600s values violated
// this (70 for Standard vs. only 60 for Sustain, i.e. Sustain gave LESS extra output than
// Standard despite its longer commitment); see docs/DESIGN_HISTORY.md.
// `poolBonusPercent` is the preset's separate, smaller bonus to the pool buffer-fill speed of the
// pools it covers (pool N ↔ Factory tier N; see getComputeBoostPoolMultiplier in engine.js): +200% /
// +50% / +10%, i.e. ×3 / ×1.5 / ×1.1, instead of the production multiplier above.
export const COMPUTE_BOOST_PRESETS = {
  burst: { multiplier: 20, durationSeconds: 600, poolBonusPercent: 200 },
  standard: { multiplier: 5, durationSeconds: 3600, poolBonusPercent: 50 },
  sustain: { multiplier: 2, durationSeconds: 36000, poolBonusPercent: 10 },
}
// Fallback for the shared Default Boost (Eco, 10 hours). Login Auto Boost and Sprint
// overflow use the player's explicit preference when available — see getDefaultComputeBoostType.
export const DEFAULT_COMPUTE_BOOST_PRESET = 'sustain'
// Max boosts per multiplier lane (running + queued); see "Compute Boosts" in engine.js.
export const COMPUTE_BOOST_MAX_STACKS = 10
