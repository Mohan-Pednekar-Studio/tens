import { DISK_LADDER_SIZE_MULTIPLIER, DATA_LAKE_SUB_SIZES } from './dataLakeRules.js'
import { getDiskLadderStep, getDiskLadderSizeBits, getDataLakeSubSize } from './dataLakeTransitions.js'
import { getPoolIndexForDiskSize } from './foundryCapacity.js'
import { isDiskRedeemable } from './diskTierTopology.js'

export const getDiskWriteCacheMerge = (state, targetSize) =>
  state.intro?.diskWriteCache?.[targetSize] ?? null

// Bits a merge has banked toward its target (pool-buffer draws plus smaller disks it consumed). A
// legacy save's merge only carries `segmentsCollected` (whole source disks), so that converts 1:1.
export const getDiskWriteCacheCollectedBits = merge => {
  if (!merge) return 0
  if (Number.isFinite(merge.collectedBits)) return Math.max(0, merge.collectedBits)
  return Math.max(0, merge.segmentsCollected ?? 0) * (merge.sourceSize ?? 0)
}

// An expedited merge's in-flight smaller-disk transfers ([{ size, remainingSeconds, totalSeconds }]),
// all running in parallel. A save from before parallel transfers carries one `transferSize` instead.
export const getDiskWriteCacheTransfers = merge => {
  if (!merge) return []
  if (Array.isArray(merge.transfers)) return merge.transfers
  return merge.transferSize
    ? [{ size: merge.transferSize, remainingSeconds: merge.segmentRemainingSeconds ?? 0, totalSeconds: merge.segmentTotalSeconds ?? 0 }]
    : []
}

export const getTransferProgressBits = transfer =>
  transfer.totalSeconds > 0 ? transfer.size * (1 - transfer.remainingSeconds / transfer.totalSeconds) : 0

// Progress (0..1) toward the NEXT segment: the partial bits past the last whole segment plus the
// in-flight smaller-disk transfers' progress (expedited merges only) — 0 once collection is done.
export const getDiskWriteCacheSegmentFill = merge => {
  if (!merge || merge.segmentsCollected >= DISK_LADDER_SIZE_MULTIPLIER) return 0
  const sourceSize = merge.sourceSize ?? 0
  if (!(sourceSize > 0)) return 0
  const partialBits = Math.max(0, getDiskWriteCacheCollectedBits(merge) - (merge.segmentsCollected ?? 0) * sourceSize)
  const transferBits = getDiskWriteCacheTransfers(merge).reduce((sum, transfer) => sum + getTransferProgressBits(transfer), 0)
  return Math.min(1, Math.max(0, (partialBits + transferBits) / sourceSize))
}

export const getDiskWriteCacheFlushFill = merge => {
  if (!merge || merge.segmentsCollected < DISK_LADDER_SIZE_MULTIPLIER) return 0
  if (merge.flushTotalSeconds <= 0) return 0
  return 1 - merge.flushRemainingSeconds / merge.flushTotalSeconds
}

// The only pause: an EXPEDITED merge whose every in-flight smaller-disk transfer waits on an active tier
// claim of that disk's size (isDiskRedeemable — the Factory gets first crack at a disk it could pull this
// tick). Stranded status never pauses anything (see docs/DESIGN_HISTORY.md). A merge filling from the
// pool buffer is never "paused" — an empty buffer simply means it waits for bits.
export const isDiskWriteCacheCollectPaused = (state, targetSize) => {
  const merge = getDiskWriteCacheMerge(state, targetSize)
  if (!merge || merge.segmentsCollected >= DISK_LADDER_SIZE_MULTIPLIER) return false
  const transfers = getDiskWriteCacheTransfers(merge)
  return transfers.length > 0 && transfers.every(transfer => isDiskRedeemable(state, transfer.size))
}

// The size one ladder step below `size` when it is in the SAME pool (the write cache's segment unit),
// else null — each pool's smallest size has no write cache and fills via its own read cache.
export const getDiskWriteCacheSourceSize = size => {
  const step = getDiskLadderStep(size)
  if (!step || step <= 1) return null
  const sourceSize = getDiskLadderSizeBits(step - 1)
  const poolIndex = getPoolIndexForDiskSize(size)
  return poolIndex && getPoolIndexForDiskSize(sourceSize) === poolIndex ? sourceSize : null
}

export const isDiskFillExpedited = (state, size) => Boolean(getDiskWriteCacheMerge(state, size)?.expedite)

export const getDiskReadCacheFlush = (state, size) =>
  state.intro?.diskReadCacheFlush?.[size] ?? null

export const getDiskReadCacheFlushFill = flush => {
  if (!flush || flush.totalSeconds <= 0) return 0
  return 1 - flush.remainingSeconds / flush.totalSeconds
}

export const isDiskReadCacheFlushPaused = (state, size) => {
  const flush = getDiskReadCacheFlush(state, size)
  if (!flush) return false
  return isDiskRedeemable(state, size)
}

// Only the pool's own smallest disk size — the one whose sub-slot is DATA_LAKE_SUB_SIZES[0] — ever
// keeps a read cache drawing straight from Memory; every larger size in the same pool fills
// via its own write cache (see tickDiskWriteCache, which never
// touches diskCache/diskReadCacheFlush at all). Running both fill paths on every size was pure
// redundancy — two mechanisms pouring into the same container. A size with no Data Lake tier
// mapping at all (getDataLakeSubSize returns null — no pool exists yet past DATA_LAKE_MAX_DISK_LADDER_STEP)
// is excluded by construction, same as everything else keyed off that helper.
export const isDiskReadCacheEligible = size => getDataLakeSubSize(size) === DATA_LAKE_SUB_SIZES[0]
