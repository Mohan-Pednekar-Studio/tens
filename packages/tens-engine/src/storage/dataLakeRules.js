import { BITS_PER_BYTE } from '../economy/currencyRules.js'

// Smallest buildable Disk size, in bits — 1 KB Byte-accurate (same face value tier01's own level-1
// unit cost × BITS_PER_BYTE). See getDiskLadderSizeBits / getDiskSize in engine.js.
export const DISK_LADDER_BASE_SIZE_BITS = BITS_PER_BYTE * 1000
// Each ladder step multiplies the previous size by this — the pure formula covers every
// Byte-scale power-of-ten size with no gaps (1 KB → 10 KB → 100 KB → 1 MB → 10 MB → …, issue #368,
// fixing an earlier ladder that walked tier01's level-cost sequence instead and skipped sizes
// whenever cost-epoch exponents jumped — 100 KB → 10 MB, never 1 MB). `getDiskSize` (engine.js)
// only actually WALKS this formula up to getMaxActiveDiskLadderStep(state) in engine.js — three
// sizes per currently-unlocked storage pool, with each newly unlocked pool extending the active
// ladder by another 1/10/100 × tier of disk sizes.
export const DISK_LADDER_SIZE_MULTIPLIER = 10

export const DATA_LAKE_TIER_COUNT = 10
export const DATA_LAKE_SUB_SIZES = [1, 10, 100]
export const DATA_LAKE_SUB_SIZE_DISK_CAPS = [9, 9, 9]
// Lakes alone have Tape Drives. Each Flush still adds the first drive's worth of capacity.
export const DATA_LAKE_THOUSAND_SIZE = 1000
export const DATA_LAKE_TAPE_DRIVE_SIZES = [DATA_LAKE_THOUSAND_SIZE, 10_000, 100_000]
export const DATA_LAKE_CONSOLIDATION_SIZES = [...DATA_LAKE_SUB_SIZES, ...DATA_LAKE_TAPE_DRIVE_SIZES]
export const DATA_LAKE_TIER_LABELS = ['KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB', 'RB', 'QB']
export const DATA_LAKE_MAX_DISK_LADDER_STEP = DATA_LAKE_TIER_COUNT * DATA_LAKE_SUB_SIZES.length
export const DATA_LAKE_CAPACITY_MAX_LEVEL = 3
// Index i = capacity at capacityLevel i. Plain decade-power-of-10 ladder — see the comment above.
export const DATA_LAKE_CAPACITY_BY_LEVEL = [1, 10, 100, 1000]

// Existing Booster lifetime reveal threshold; not the Power merge ratio.
export const COMPUTE_CORES_PER_NODE = 8
