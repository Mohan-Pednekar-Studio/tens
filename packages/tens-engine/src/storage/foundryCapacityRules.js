import { BITS_PER_BYTE } from '../economy/currencyRules.js'

// Starting/current cap on the intro's bit balance — both tapping and passive production stop
// crediting bits once the balance reaches this (see tapIntroBit/tickIntroProduction in engine.js).
export const INTRO_STARTING_CAPACITY = 8
// Each Upgrade Capacity multiplies by this, so Capacity is always a power of ten Bytes (1 B → 10 B → 100 B → 1 KB …),
// and costs the Capacity you had. See getNextIntroCapacity in engine.js.
export const INTRO_CAPACITY_STEP = 10
export const MEMORY_UNIT_STEP = 1000
// Per-pool Memory Capacity end bounds land on clean SI powers of 1000 Bytes (100 KB, 100 MB,
// 100 GB, …), not the binary powers of 1024 a raw Capacity-×2 doubling ladder would naturally produce (1 MiB,
// 1 GiB, …) — Storage pools use SI units for all purposes, including their own Capacity ceiling,
// so the underlying value itself must land on an SI-round number, not merely its display. A pure
// binary doubling sequence (1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024, …) can be corrected onto
// an SI-round endpoint with a single deviation per decade of 10 doublings: instead of doubling from
// 64 to 128, the 10th doubling of a decade steps from 64 to 125 (×1.953125, not ×2) and then
// resumes ordinary doubling (125 → 250 → 500 → 1000) — landing exactly on 1000 (not 1024) after
// every 10 doublings, and on 1000^d after every 10d doublings. Every pool boundary below sits at a
// whole multiple of 10 doublings from the 1-Byte floor, so this reduces to a plain power of this
// constant rather than needing the full per-step mantissa sequence — see
// docs/DESIGN_HISTORY.md for the derivation and the reasoning for exactly this switchover point.
export const POOL_CAPACITY_SI_STEP = 1000
// Pool 1 (Kilobyte pool) Memory Capacity end bound, in bits — exactly 100 KB (SI, 100,000 Bytes),
// which happens to exactly equal the pool's largest Disk's own FACE VALUE (100 KB) — the buffer,
// once completely full, funds exactly one Provision Disk funding PASS of that last disk (see
// DISK_BUILD_COST_MULTIPLIER/provisionDisk in engine.js), not its whole build cost. Reduced 10x
// from an earlier 1 MB bound (which matched the last disk's full 10x build cost, back when
// Provision Disk was paid in one lump sum) once that payment split into
// DISK_BUILD_COST_MULTIPLIER (10) passes of the disk's own face value each — a pool's buffer only
// ever needs to hold one pass at a time now, so its ceiling only needs to reach that one pass, not
// the full cost. See getStoragePoolMemoryBounds / docs/DESIGN_HISTORY.md. Alias of pool 1's
// endBits so existing call sites stay stable. The divisor below is a literal 10 (not a reference to
// DISK_BUILD_COST_MULTIPLIER, which is declared later in this file) — both are the same value by
// design, see the "Byte Foundry Storage (Disks)" section further down.
export const INTRO_CAPACITY_CAP_BITS = (BITS_PER_BYTE * POOL_CAPACITY_SI_STEP ** 2) / 10
// Per-pool Memory Capacity window (#506, corrected to SI — see POOL_CAPACITY_SI_STEP above).
// startBits is always the common 1-Byte floor; endBits is exactly 100 × 1000^poolIndex Bytes (pool
// 1 → 100 KB, pool 2 → 100 MB, pool 3 → 100 GB, …) — 10x smaller than an earlier
// 1000^(poolIndex+1)-Byte bound now that a pool's buffer only ever needs to hold ONE Provision Disk
// funding pass (the disk's own face value) at a time, not its whole DISK_BUILD_COST_MULTIPLIER-times
// cost (see INTRO_CAPACITY_CAP_BITS above). Pools do not use Sacrifice doubling — Capacity is
// delimited by these bounds directly. poolIndex is 1-based.
export const getStoragePoolMemoryBounds = (poolIndex = 1) => {
  const index = Math.max(1, Math.floor(Number(poolIndex) || 1))
  return {
    startBits: INTRO_STARTING_CAPACITY,
    // Divide BITS_PER_BYTE by DISK_BUILD_COST_MULTIPLIER FIRST, then multiply by the SI_STEP power
    // — not the other way around. At pool 10 (the last pool), multiplying first and dividing after
    // loses the last IEEE-754 bit (8e32 computed as 7.999999999999999e32), landing the ceiling
    // JUST below getDiskLadderSizeBits(30) — its own largest disk's face value — so
    // Math.floor(bufferBits / size) in provisionDisk would permanently read 0 for a completely full
    // buffer, blocking that pool's final disk array from ever collecting even one funding pass.
    // This ordering is exact (to within a few ULPs, well inside toBeCloseTo(1, 9)) for every pool
    // 1-10 — see the "each pool's Capacity end bound exactly equals its own largest disk's FACE
    // VALUE" test in engine.test.js, now covering the full range.
    endBits: (BITS_PER_BYTE / DISK_BUILD_COST_MULTIPLIER) * (POOL_CAPACITY_SI_STEP ** (index + 1)),
  }
}
// The whole Storage section stays hidden on ByteFoundryPage (see isStorageUnlocked in engine.js)
// until Buffer / pool Memory Capacity reaches this many bits — deliberately set to EQUAL pool 1's
// own display-capacity-threshold gate (getPoolCapacityUnlockThresholdBits(1) in engine.js — 1000
// Bytes, 1 KB, getMemoryUnit) — NOT the same scale Disk sizes render in
// (getDiskSize/formatDiskSize stay SI; see the "Byte-denominated display units" section further
// down). Well under pool 1's INTRO_CAPACITY_CAP_BITS end bound. Storage reveals once the Capacity ×10
// ladder reaches this threshold; it is not forced to the pool end on Combine. At exactly this
// threshold, pool 1's own decade-power Capacity (getDecadePowerEquivalentBits) is already a clean
// "1 KB" (1,000 Bytes) — so Storage reveals with its first pool already showing a round number, not
// mid-decade. An earlier version gated this much later (80,000 bits, by which point pool 1's own
// Capacity had already advanced past "1 KB" to "10 KB") — see docs/DESIGN_HISTORY.md.
export const INTRO_DISK_UNLOCK_CAPACITY = BITS_PER_BYTE * MEMORY_UNIT_STEP
// A disk of `capacity` bits costs `capacity * getDiskProvisionPassesRequired(state, capacity)` bits
// to build — N passes for the array's Nth disk (1 for its first, 2 for its second, …), CAPPED at
// this constant for the 10th and every later disk in the array; see getDiskCost/
// getDiskProvisionPassesRequired in engine.js. A real 1 KB (8000-bit) array's first disk costs just
// 8,000 bits, its 10th (and every later) disk costs the flat 80,000 bits ("10 KB") every disk used
// to cost regardless of ordinal — see docs/DESIGN_HISTORY.md for why passes were scaled by ordinal
// instead of staying flat. This cost only ever pays for the empty container — it is NOT what fills
// it. `capacity` here is already Byte-accurate (see getDiskSize's own BITS_PER_BYTE factor in
// engine.js — a past version of this ladder priced Disks in "kilobits" instead of real Kilobytes;
// see docs/DESIGN_HISTORY.md for that bug and its fix), so no further unit conversion is needed
// here the way an older version of this constant once required.
// Also doubles as the CAP on the number of funding PASSES provisionDisk splits that cost into — see
// getDiskProvisionPassesCollected/provisionDisk in engine.js: each pass costs exactly one disk's
// own face-value size (capacity), so getDiskProvisionPassesRequired(state, capacity) passes always
// sum to the full cost above. Paying in passes rather than the full lump sum means a pool's buffer
// only ever needs to hold one pass at a time, not the whole build cost at once.
export const DISK_BUILD_COST_MULTIPLIER = 10
