import { INTRO_CAPACITY_STEP, MEMORY_UNIT_STEP, getStoragePoolMemoryBounds } from './foundryCapacityRules.js'
import { BITS_PER_BYTE } from '../economy/currencyRules.js'
import { DATA_LAKE_TIER_COUNT, DATA_LAKE_SUB_SIZES } from './dataLakeRules.js'
import { getDiskLadderStep, getDiskLadderSizeBits } from './dataLakeTransitions.js'
import { getSiCleanEquivalentBits } from '../numeric/siCleanSeries.js'

// The power of ten (in Bytes) a Capacity is at or just above, with float drift absorbed.
export const getByteDecade = bits => Math.floor(Math.log10(bits / BITS_PER_BYTE) + 1e-9)

// The Capacity an upgrade from `capacity` lands on: the next power of ten Bytes.
export const getNextIntroCapacity = capacity =>
  BITS_PER_BYTE * INTRO_CAPACITY_STEP ** (getByteDecade(Math.max(capacity, BITS_PER_BYTE)) + 1)

// Saves from the old binary ladder (2, 4, … 1,024 Bytes) move up to the next power of ten, never down, with
// 1,024 treated as 1,000. A Capacity already on the ladder is returned unchanged; nothing lands past the
// final pool's end bound.
export const snapCapacityBits = bits => {
  if (!(bits > BITS_PER_BYTE) || !Number.isFinite(bits)) return bits
  const finalDecade = getByteDecade(getStoragePoolMemoryBounds(getStoragePoolCount()).endBits)
  if (getByteDecade(bits) >= finalDecade) return BITS_PER_BYTE * INTRO_CAPACITY_STEP ** finalDecade
  const onLadder = BITS_PER_BYTE * INTRO_CAPACITY_STEP ** getByteDecade(bits)
  if (Math.abs(bits - onLadder) <= onLadder * 1e-9) return onLadder
  const clean = getSiCleanEquivalentBits(bits) / BITS_PER_BYTE
  return BITS_PER_BYTE * INTRO_CAPACITY_STEP ** Math.ceil(Math.log10(clean) - 1e-9)
}

export const getStoragePoolCount = () => DATA_LAKE_TIER_COUNT

export const getPoolIndexForDiskSize = sizeBits => {
  const step = getDiskLadderStep(sizeBits)
  return step ? Math.ceil(step / DATA_LAKE_SUB_SIZES.length) : null
}

export const getStoragePoolSizes = poolIndex => {
  const firstStep = (poolIndex - 1) * DATA_LAKE_SUB_SIZES.length + 1
  return DATA_LAKE_SUB_SIZES.map((_, offset) => getDiskLadderSizeBits(firstStep + offset))
}

// Pool N's own CAPACITY gate: the Data Stream's capacity (intro.capacity) must have
// reached 1000^N Bytes — 1 KB for pool 1, 1 MB for pool 2, 1 GB for pool 3, and so on. Pool 1's
// own 1 KB (8,000-bit) threshold here is deliberately equal to isStorageUnlocked's own
// INTRO_DISK_UNLOCK_CAPACITY, so pool 1's card and the whole Storage section reveal at the same
// instant.
export const getPoolCapacityUnlockThresholdBits = poolIndex =>
  BITS_PER_BYTE * (MEMORY_UNIT_STEP ** poolIndex)

// The power of ten a Data Stream Capacity has reached (1 KB, 10 KB, 100 KB …), which each pool's own Capacity follows.
export const getDecadePowerEquivalentBits = rawBits => {
  if (!Number.isFinite(rawBits)) return 0
  if (rawBits < BITS_PER_BYTE) return Math.max(0, rawBits)
  return (10 ** getByteDecade(rawBits)) * BITS_PER_BYTE
}

// The raw Capacity derivation for a given raw Data Stream capacity value (in bits), with no
// visibility gate — getStoragePoolCapacity (below) calls this with the LIVE state.intro.capacity
// plus a visibility early-return; getPoolBufferClampCeilingBits (below) calls this with a
// SYNTHETIC capacity value instead (see there for why).
export const getStoragePoolCapacityAtRawCapacity = (rawCapacityBits, poolIndex) => {
  // Capacity is the decade-power equivalent (getDecadePowerEquivalentBits) of the shared Memory
  // doubling count, clamped to this pool's own window. It does not scale down when higher pools
  // unlock, so pool 1 stays capped at 100 KB (SI) once maxed — see POOL_CAPACITY_SI_STEP in
  // layers.js.
  const rawCapacity = getDecadePowerEquivalentBits(rawCapacityBits ?? 0)
  const floorBits = poolIndex === 1
    ? getStoragePoolMemoryBounds(1).startBits
    : getStoragePoolMemoryBounds(poolIndex - 1).endBits
  const ceilingBits = getStoragePoolMemoryBounds(poolIndex).endBits
  return Math.min(Math.max(rawCapacity, floorBits), ceilingBits)
}
