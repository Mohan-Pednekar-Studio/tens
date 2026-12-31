import { DISK_LADDER_SIZE_MULTIPLIER, DATA_LAKE_SUB_SIZES, DATA_LAKE_TIER_COUNT } from './dataLakeRules.js'
import { getDiskLadderStep, getDiskLadderSizeBits, getDataLakeTierIndex, getDataLakeSubSize, getDataLakeSubSizeStep } from './dataLakeTransitions.js'
import { getPoolIndexForDiskSize } from './foundryCapacity.js'
import { TIER_DEFINITIONS } from '../economy/tierDefinitions.js'

// Resolved through the ladder step rather than multiplying, so the result is the canonical
// getDiskLadderSizeBits value: past step 22 the two expressions disagree in the last IEEE-754 bit
// (8e25 vs 7.999999999999999e25), which would key disksBuiltTotal / diskWriteCache off a size the
// rest of the ladder never produces.
export const getNextDiskLadderSize = sourceSize => {
  const step = getDiskLadderStep(sourceSize)
  if (!step) return sourceSize * DISK_LADDER_SIZE_MULTIPLIER
  return getDiskLadderSizeBits(step + 1)
}

// Whether `size` has a next size up in its OWN pool to feed via the write cache — false for each
// pool's largest size (pool isolation: merges never cross a pool boundary).
export const canDiskSizeFeedWriteCache = size => {
  const poolIndex = getPoolIndexForDiskSize(size)
  return Boolean(poolIndex) && getPoolIndexForDiskSize(getNextDiskLadderSize(size)) === poolIndex
}

// A Disk's size fixes, once and for all, exactly ONE (tier, level) pair it can ever redeem into —
// a permanent "nice one to one mapping" rather than a dynamic price coincidence. The tier is
// whichever main-game tier shares this size's Data Lake grouping (getDataLakeTierIndex — disk
// steps 1-3/1 KB-100 KB → tier01/Kilobytes, steps 4-6/1 MB-100 MB → tier02/Megabytes, and so on,
// the same KB/MB/GB/… naming both TIER_DEFINITIONS and DATA_LAKE_TIER_LABELS already share); the
// level is this size's own POSITION within that tier's 3-step group (getDataLakeSubSize's
// position — 1st/2nd/3rd, i.e. level 1/2/3) — so every tier's own first three levels each get
// exactly one corresponding disk size, permanently, regardless of how that tier's price ever
// moves. This replaced an earlier design where a disk redeemed into "whichever tier's CURRENT
// per-unit cost happens to exactly match its size right now" — a coincidence that could
// permanently strand a disk if a tier's autobuyer jumped its price straight past that exact value
// in one tick (a banked attempt budget catching up after a broke/paused stretch), needed a
// tie-break rule for when more than one tier's price coincided, and made "is this disk useful
// right now" unpredictable from the player's own perspective. See docs/DESIGN_HISTORY.md.
export const getDiskRequiredTierLevel = capacityBits => {
  const subSize = getDataLakeSubSize(capacityBits)
  if (!subSize) return null
  return DATA_LAKE_SUB_SIZES.indexOf(subSize) + 1
}

// Which tier, if any, a Disk of `capacityBits` can redeem into RIGHT NOW — its one fixed
// corresponding tier (see getDiskRequiredTierLevel above), but only while that tier is CURRENTLY
// sitting at EXACTLY its required level (not yet there, or already past it, both mean this size is
// not redeemable this cycle — a disk whose tier has already moved past it just sits full and idle
// until the next real Prestige resets purchase levels and reopens the window; see
// docs/DESIGN_HISTORY.md). undefined when no corresponding tier exists (a size beyond
// DATA_LAKE_MAX_DISK_LADDER_STEP) or the current level doesn't match.
export const getMatchingTierForDiskSize = (state, capacityBits) => {
  const tierIndex = getDataLakeTierIndex(capacityBits)
  const requiredLevel = getDiskRequiredTierLevel(capacityBits)
  if (!tierIndex || !requiredLevel) return undefined
  const tier = TIER_DEFINITIONS[tierIndex - 1]
  if (!tier) return undefined
  return (state.purchaseLevels?.[tier.id] ?? 1) === requiredLevel ? tier : undefined
}

export const isDiskRedeemable = (state, capacityBits) =>
  getMatchingTierForDiskSize(state, capacityBits) !== undefined

// True only for the "already past it" half of getMatchingTierForDiskSize's two non-redeemable
// cases — this size's own corresponding tier has moved on to a LATER level than this size
// requires, so a disk of this size can never be redeemed again this cycle. False both when the
// tier is exactly at the required level (isDiskRedeemable already covers that) and when the tier
// hasn't reached the required level YET ("too early" — a disk built ahead of the tier's own
// progress, which still has real future redemption use and must stay eligible for everything a
// normal disk is). NOT used by tickDiskWriteCache/canStartDiskWriteCacheMerge any more — neither a
// stranded source nor a stranded target blocks write-cache (see canStartDiskWriteCacheMerge's own
// doc comment for why two earlier attempts to gate on this got it wrong). Exported so the UI
// (`DiskArrayRow`) can render a size's disks as genuinely stranded rather than merely "too early" —
// its only remaining caller.
export const isDiskStrandedByAdvancedTier = (state, capacityBits) => {
  const tierIndex = getDataLakeTierIndex(capacityBits)
  const requiredLevel = getDiskRequiredTierLevel(capacityBits)
  if (!tierIndex || !requiredLevel) return false
  const tier = TIER_DEFINITIONS[tierIndex - 1]
  if (!tier) return false
  return (state.purchaseLevels?.[tier.id] ?? 1) > requiredLevel
}

// Byte Foundry pages call this directly (rather than getMatchingTierForDiskSize, kept internal) to
// name which tier a disk would actually redeem into right now, or null if none currently matches —
// e.g. "Redeems 1 10 KB disk for 1 free Megabyte."
export const getDiskRedeemTierName = (state, capacityBits) =>
  getMatchingTierForDiskSize(state, capacityBits)?.name ?? null

// The forward inverse of getDiskRequiredTierLevel/getDataLakeTierIndex above (size → tier+level):
// given a main-game tier's own 1-based Data Lake tierIndex and one of its three levels (1/2/3),
// the disk-ladder size that tier+level pair fixes to, or null when no such size exists (tierIndex
// beyond DATA_LAKE_TIER_COUNT, or a level beyond the 3-step group every tier gets). Used below to
// find "my own level 1's disk size" without scanning every built disk size the way
// getMatchingTierForDiskSize's own reverse direction does.
export const getDiskSizeForTierLevel = (tierIndex, level) => {
  if (tierIndex < 1 || tierIndex > DATA_LAKE_TIER_COUNT) return null
  const subSize = DATA_LAKE_SUB_SIZES[level - 1]
  if (subSize === undefined) return null
  return getDiskLadderSizeBits(getDataLakeSubSizeStep(tierIndex, subSize))
}
