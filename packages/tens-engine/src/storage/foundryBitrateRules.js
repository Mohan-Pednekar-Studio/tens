import { TIER_DEFINITIONS } from '../economy/tierDefinitions.js'
import { BITS_PER_BYTE } from '../economy/currencyRules.js'

// Distinct pools that must have been compacted for each Reclamation level (the last is every pool).
export const RECLAMATION_POOL_THRESHOLDS = [1, 3, 6, 8, TIER_DEFINITIONS.length] // last = every pool (one Data Lake / Storage pool per tier)
// Per-level rewards, derived from the number of distinct pools compacted (engine.js getReclamationLevel), so they apply
// the moment a pool is compacted. `arrayStepGain`: the share of the remaining gap to 1.0 that each within-pool disk-size
// step closes when that step has no Compact Pool upgrade (base 1%; the level's value replaces it, not stacks).
// `lakeSpeed`: added to every Data Lake's speed multiplier (a fraction of its pool's Bandwidth, like the +0.1 per flush).
// `syncedBitrate` (the grand reward): Bitrate always matches Capacity — the separate Upgrade Bitrate disappears and one Upgrade does both.
export const RECLAMATION_LEVEL_REWARDS = [{ arrayStepGain: 0.02 }, { arrayStepGain: 0.03 }, { lakeSpeed: 0.05 }, { lakeSpeed: 0.05 }, { syncedBitrate: true }]
// Bitrate scale: Speed = (basis in Bytes) ^ exponent × 2^gainLevel bits/s. A fresh save starts at gain level 0 — 1 bit/s for the
// first combined Byte — and each Bitrate-gain achievement (Capacity reaching 10 / 100 / 1000 B) doubles it, reaching the
// full 8 bits (1 Byte) per root-Byte by 1 KB, i.e. the sqrt(Bytes) B/s pacing the rest of the game is built on.
export const BITRATE_GAIN_ACHIEVEMENT_CAPACITY_BITS = [10, 100, 1000].map(bytes => bytes * BITS_PER_BYTE)
// Each Upgrade Bitrate multiplies the binary Bitrate basis by this (1, 4, 16, 64, 256 B, 1 KiB …), so Speed, its
// square root, doubles (1, 2, 4, 8 B/s …). It costs the SI counterpart of twice the basis (2, 8, 32, 125, 500 B …).
export const INTRO_BITRATE_BASIS_STEP = 4
// Data Stream Speed is DERIVED from the Speed basis (see getIntroProductionRate in engine.js), not
// independently priced: Speed = (basis in Bytes) ^ exponent B/s, and the basis can never exceed
// Capacity, so base Speed <= Capacity ^ exponent. The exponent (getDataStreamSpeedExponent in engine.js)
// starts at DATA_STREAM_SPEED_EXPONENT_BASE. Every new Storage pool closes 10% of the remaining
// gap to 1.0. Within each pool, disk sizes initially close 10% of the gap to the *next pool's*
// exponent (equivalent to retaining 99% of the gap to 1.0 per array step). The first two
// successful Compact Pool resets permanently upgrade that pool's respective array steps to
// close 10% of the gap to 1.0 instead. See getDataStreamSpeedExponent in engine.js.
// Pool Bandwidth is capped by Capacity ^ the same exponent. At the starting Capacity (1 Byte) Speed is exactly 1 Byte/sec
// (8 bits/sec), matching a manual tap's own base amount (see tapIntroBit/getIntroProductionRate).
export const DATA_STREAM_SPEED_EXPONENT_BASE = 0.5
export const DATA_STREAM_SPEED_EXPONENT_GAP_RETAINED = 0.9
