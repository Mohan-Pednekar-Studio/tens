import { DISK_LADDER_BASE_SIZE_BITS, DISK_LADDER_SIZE_MULTIPLIER, DATA_LAKE_TIER_COUNT, DATA_LAKE_SUB_SIZES, DATA_LAKE_SUB_SIZE_DISK_CAPS, DATA_LAKE_THOUSAND_SIZE, DATA_LAKE_TAPE_DRIVE_SIZES, DATA_LAKE_CONSOLIDATION_SIZES, DATA_LAKE_TIER_LABELS, DATA_LAKE_MAX_DISK_LADDER_STEP, DATA_LAKE_CAPACITY_MAX_LEVEL, DATA_LAKE_CAPACITY_BY_LEVEL, COMPUTE_CORES_PER_NODE } from './dataLakeRules.js'
import { COMPUTE_BOOST_TIER_FIELDS } from '../compute/mergeRules.js'
import { getComputeEntityFieldRoom } from '../compute/mergeTransitions.js'
import { TICK_ACCUMULATION_EPSILON } from '../numeric/engineCore.js'

const createEmptyDataLakeTier = () => ({
  // Whole completed lake-disk units currently banked (see getDataLakeDiskCounts/
  // decomposeDataLakeUnits below for the ×1/×10/×100 breakdown this derives) — what a Booster
  // purchase spends against.
  depositedUnits: 0,
  // The lake's permanent 1-unit BUFFER, in bits (0..one unit of its pool): pool input lands here
  // first; once full it is moved into a ×1 disk (or consolidated, with 9 disks of every smaller size,
  // into a larger disk) by a timed lakeTransfer. A capacity upgrade or Flush empties it.
  fillBits: 0,
  // In-flight lake transfer `{ target, movedBits }` (target = destination disk size in units; see
  // tickDataLakeTransfers) or null. Its sources are already removed from depositedUnits/fillBits;
  // the transfer carries exactly `target` units of data until the destination disk lands.
  lakeTransfer: null,
  // True from the moment filling toward the NEXT Booster has started (the one full-pool start gate has
  // been passed) until that Booster is bought: while set, filling never waits for a full pool buffer,
  // only for the pool to have a usable balance and its disks/provisioning to be settled — so acquiring a Booster takes a predictable time.
  acquiring: false,
  purchased: 0,
  // Whether this lake has ever completed its first (smallest, ×1) disk — a permanent latch (see
  // isDataLakeBoosterUnlocked): unlike depositedUnits, which can drop back down once a Booster is
  // bought, Boosters stay unlocked for this lake forever once earned.
  boostersUnlocked: false,
  // One-shot automation flag (see startDataLakeAutoConvert/tickDataLakeAutoConvert): while true,
  // every tick draws from this pool's own buffer toward the next Booster (same mechanism a manual
  // fill always used), buys the instant affordable, then clears back to false — a single
  // fill-then-buy conversion per activation, not a standing auto-buy loop. Meaningless while
  // boostersUnlocked is still false.
  autoConvertActive: false,
  // How many times this lake's own deposit capacity has been advanced — see getDataLakeCapacity
  // below. 0 = the starting 1-unit capacity; DATA_LAKE_CAPACITY_MAX_LEVEL is a permanent hard cap.
  capacityLevel: 0,
  // Permanent (for the era) latch: once this lake's pool has been fully built (9/9/9) its Boosters
  // auto-buy, and that status survives pool resets, Foundry resets and Prestige. Only Era
  // ascension (fresh lakes) clears it.
  boosterAuto: false,
  // Pool-local end-game loop. Resets permanently expand only this lake and temporarily put the
  // matching Storage pool into its free, sequential rebuild mode.
  resetCount: 0,
  rebuilding: false,
  bandwidthSteps: 0,
})

export const createEmptyDataLakes = () => {
  const lakes = {}
  for (let tier = 1; tier <= DATA_LAKE_TIER_COUNT; tier += 1) {
    lakes[tier] = createEmptyDataLakeTier()
  }
  return lakes
}

// Disk ladder step `n` (1-indexed): DISK_LADDER_BASE_SIZE_BITS × DISK_LADDER_SIZE_MULTIPLIER^(n-1)
// — 1 KB, 10 KB, 100 KB, 1 MB, 10 MB, … with no gaps (issue #368). Exported for tests/docs.
export const getDiskLadderSizeBits = step => {
  const safeStep = Math.max(1, Number.isFinite(step) ? Math.floor(step) : 1)
  return DISK_LADDER_BASE_SIZE_BITS * (DISK_LADDER_SIZE_MULTIPLIER ** (safeStep - 1))
}

export const getDiskLadderStep = sizeBits => {
  if (!(sizeBits > 0) || !Number.isFinite(sizeBits)) return null
  const ratio = sizeBits / DISK_LADDER_BASE_SIZE_BITS
  if (ratio < 1) return null
  const step = Math.round(Math.log10(ratio)) + 1
  if (step < 1 || getDiskLadderSizeBits(step) !== sizeBits) return null
  return step
}

export const getDataLakeTierIndex = sizeBits => {
  const step = getDiskLadderStep(sizeBits)
  if (!step || step > DATA_LAKE_MAX_DISK_LADDER_STEP) return null
  return Math.floor((step - 1) / DATA_LAKE_SUB_SIZES.length) + 1
}

export const getDataLakeSubSize = sizeBits => {
  const step = getDiskLadderStep(sizeBits)
  if (!step || step > DATA_LAKE_MAX_DISK_LADDER_STEP) return null
  return DATA_LAKE_SUB_SIZES[(step - 1) % DATA_LAKE_SUB_SIZES.length]
}

export const getDataLakeTierLabel = tierIndex =>
  DATA_LAKE_TIER_LABELS[tierIndex - 1] ?? null

export const getDataLakeTier = (state, tierIndex) => {
  if (tierIndex < 1 || tierIndex > DATA_LAKE_TIER_COUNT) return null
  return state.intro?.dataLakes?.[tierIndex] ?? createEmptyDataLakeTier()
}

export const getDataLakeDepositedUnits = tierIndex => state =>
  getDataLakeTier(state, tierIndex)?.depositedUnits ?? 0

// A lake's own deposit capacity is THE explicit, purchasable ladder a player actually interacts
// with: starts at 1 unit (level 0), climbs via DATA_LAKE_CAPACITY_BY_LEVEL (a plain
// decade-power-of-10 ladder — 1, 10, 100, 1,000, see layers.js), permanently hard-capped at
// DATA_LAKE_CAPACITY_MAX_LEVEL (1,000 units at level 3).
export const getDataLakeCapacityLevel = (state, tierIndex) =>
  getDataLakeTier(state, tierIndex)?.capacityLevel ?? 0

export const isDataLakeCapacityMaxed = (state, tierIndex) =>
  getDataLakeCapacityLevel(state, tierIndex) >= DATA_LAKE_CAPACITY_MAX_LEVEL

export const getDataLakeCapacity = (state, tierIndex) =>
  DATA_LAKE_CAPACITY_BY_LEVEL[Math.min(getDataLakeCapacityLevel(state, tierIndex), DATA_LAKE_CAPACITY_MAX_LEVEL)] +
  Math.max(0, getDataLakeTier(state, tierIndex)?.resetCount ?? 0) * DATA_LAKE_THOUSAND_SIZE

// A lake has a one-unit buffer, disk sizes ×1/×10/×100, and Tape Drives ×1,000/×10,000/×100,000.
// Consolidation moves nine full media of every smaller size plus the full buffer into one larger
// medium. Only the target travels in lakeTransfer; it is not spendable until it lands.
export const getDataLakeSlotCountsFor = (level, resetCount) => {
  const counts = {}
  DATA_LAKE_SUB_SIZES.forEach((subSize, index) => {
    counts[subSize] = index < level ? DATA_LAKE_SUB_SIZE_DISK_CAPS[index] : 0
  })
  const flushes = level >= DATA_LAKE_CAPACITY_MAX_LEVEL ? Math.max(0, Math.trunc(Number(resetCount)) || 0) : 0
  DATA_LAKE_TAPE_DRIVE_SIZES.forEach((size, index) => {
    const unlocked = Math.floor(flushes / (size / DATA_LAKE_THOUSAND_SIZE))
    // Keep nine staging slots below each larger drive instead of reallocating them at the
    // Flush boundary. The independent lake capacity still caps the amount actually banked.
    counts[size] = index === DATA_LAKE_TAPE_DRIVE_SIZES.length - 1 ? unlocked : Math.min(9, unlocked)
  })
  return counts
}

export const getDataLakeSlotRepresentableUnits = (slotCounts, capacity) => Math.min(
  capacity - 1,
  DATA_LAKE_CONSOLIDATION_SIZES.reduce((sum, size) => sum + size * (slotCounts[size] ?? 0), 0),
)

// As before, counts are derived from the saved banked units, not extra saved inventory.
// An older save with ten or more completed ×1,000 drives reads as the equivalent larger drives.
const decomposeDataLakeUnits = total => {
  const units = Math.max(0, Math.trunc(total) || 0)
  return Object.fromEntries(DATA_LAKE_CONSOLIDATION_SIZES.map((size, index) => {
    const count = Math.floor(units / size)
    return [size, index === DATA_LAKE_CONSOLIDATION_SIZES.length - 1 ? count : count % 10]
  }))
}

export const getDataLakeDiskSlotCounts = (state, tierIndex) =>
  getDataLakeSlotCountsFor(
    getDataLakeCapacityLevel(state, tierIndex),
    getDataLakeTier(state, tierIndex)?.resetCount ?? 0,
  )

// Most completed-disk units this lake's disk slots can ever hold — always exactly 1 below its
// capacity at the max level (the last unit is the permanent buffer).
export const getDataLakeRepresentableUnits = (state, tierIndex) =>
  getDataLakeSlotRepresentableUnits(getDataLakeDiskSlotCounts(state, tierIndex), getDataLakeCapacity(state, tierIndex))

// Units a lake can actually ever hold: its disks plus its 1-unit buffer, never above `capacity`.
export const getDataLakeReachableUnits = (state, tierIndex) =>
  Math.min(getDataLakeCapacity(state, tierIndex), getDataLakeRepresentableUnits(state, tierIndex) + 1)

// Full completed disks and Tape Drives per size, derived from depositedUnits.
export const getDataLakeDiskCounts = (state, tierIndex) => {
  const deposited = getDataLakeTier(state, tierIndex)?.depositedUnits ?? 0
  return decomposeDataLakeUnits(deposited)
}

// The lake's permanent 1-unit buffer, in bits (0..getDataLakeUnitBits).
export const getDataLakeFillBits = (state, tierIndex) =>
  getDataLakeTier(state, tierIndex)?.fillBits ?? 0

export const isDataLakeBufferFull = (state, tierIndex) => {
  const unitBits = getDataLakeUnitBits(tierIndex)
  return unitBits > 0 && getDataLakeFillBits(state, tierIndex) >= unitBits
}

export const getDataLakeBufferFillFraction = (state, tierIndex) => {
  const unitBits = getDataLakeUnitBits(tierIndex)
  if (!(unitBits > 0)) return 0
  return Math.min(1, Math.max(0, getDataLakeFillBits(state, tierIndex) / unitBits))
}
export const getDataLakeCurrentDiskFillFraction = getDataLakeBufferFillFraction

// The lake's in-flight transfer `{ target, movedBits }` (target = destination size in units) or null.
export const getDataLakeTransfer = (state, tierIndex) =>
  getDataLakeTier(state, tierIndex)?.lakeTransfer ?? null

export const getDataLakeTransferFraction = (state, tierIndex) => {
  const transfer = getDataLakeTransfer(state, tierIndex)
  if (!transfer) return 0
  const total = transfer.target * getDataLakeUnitBits(tierIndex)
  return total > 0 ? Math.min(1, Math.max(0, transfer.movedBits / total)) : 0
}

// Units a Booster purchase can spend RIGHT NOW: completed disks plus the buffer once it is full.
// Data inside an in-flight transfer is not spendable until its destination lands.
export const getDataLakeSpendableUnits = (state, tierIndex) =>
  (getDataLakeTier(state, tierIndex)?.depositedUnits ?? 0) + (isDataLakeBufferFull(state, tierIndex) ? 1 : 0)

// EVERYTHING the lake holds, in (fractional) units: disks + buffer fill + the full size of any
// in-flight transfer (sources + destination are conserved at exactly the destination's size).
export const getDataLakeBalanceUnits = (state, tierIndex) => {
  const lake = getDataLakeTier(state, tierIndex)
  const unitBits = getDataLakeUnitBits(tierIndex)
  if (!lake || !(unitBits > 0)) return 0
  return (lake.depositedUnits ?? 0) + (lake.fillBits ?? 0) / unitBits + (lake.lakeTransfer?.target ?? 0)
}

// Collapsed-lake readout (#1087): min(100, everything the lake holds ÷ the next Booster's cost × 100),
// floored so it only reads 100 once the cost is actually covered (balance counts in-flight transfer
// data, so it never dips while data moves). A zero/invalid cost reads 100; a cost the lake can never
// hold (isDataLakeBoosterCostReachable false) simply stays under 100.
export const getDataLakeBoosterProgressPercent = (state, tierIndex) => {
  const cost = getBoosterPurchaseCost(tierIndex)(state)
  if (!(cost > 0) || !Number.isFinite(cost)) return 100
  const balance = getDataLakeBalanceUnits(state, tierIndex)
  if (balance >= cost * (1 - 1e-9) && findDataLakeExactPayment(state, tierIndex, cost) !== null) return 100
  return Math.max(0, Math.min(99, Math.floor((balance / cost) * 100)))
}

export const isDataLakeBoosterCostReachable = (state, tierIndex) =>
  getBoosterPurchaseCost(tierIndex)(state) <= getDataLakeReachableUnits(state, tierIndex)

// Whether the buffer can still take bits from its pool (not already holding its one full unit).
export const isDataLakeBufferAccepting = (state, tierIndex) => !isDataLakeBufferFull(state, tierIndex)

// The next transfer a lake would start right now (its buffer is full, nothing is in flight): the
// LARGEST size whose slot is free and whose lower ladder is exactly full (units ≡ size−1 mod size),
// else the plain buffer → ×1 move; null when the lake is full or not ready to move anything.
export const getDataLakeNextTransferTarget = (state, tierIndex) => {
  const lake = getDataLakeTier(state, tierIndex)
  if (!lake || lake.lakeTransfer || !isDataLakeBufferFull(state, tierIndex)) return null
  const slots = getDataLakeDiskSlotCounts(state, tierIndex)
  const units = lake.depositedUnits ?? 0
  // Hold the final unit in the buffer so a full lake can spend exactly its capacity or Flush.
  if (units + 1 >= getDataLakeCapacity(state, tierIndex)) return null
  const counts = decomposeDataLakeUnits(units)
  for (let index = DATA_LAKE_CONSOLIDATION_SIZES.length - 1; index >= 0; index -= 1) {
    const size = DATA_LAKE_CONSOLIDATION_SIZES[index]
    if ((slots[size] ?? 0) <= (counts[size] ?? 0)) continue
    if (units % size !== size - 1) continue
    return size
  }
  return null
}

// A lake buffer fill is "under way" once any bits have gone in and it is not yet full.
export const isDataLakeDiskFillInProgress = (state, tierIndex) => {
  const bits = getDataLakeFillBits(state, tierIndex)
  return bits > 0 && bits < getDataLakeUnitBits(tierIndex)
}

export const isDataLakeAcquiring = (state, tierIndex) => Boolean(getDataLakeTier(state, tierIndex)?.acquiring)

// Whether this lake's own matching Storage pool has built at least one real disk (the pool's own
// smallest, ×1 size) — the gate for the lake itself being "unlocked" at all: both feeding overflow
// into it (see tickPoolBufferFill) and Boosters becoming purchasable (below) wait on this, rather
// than either running purely off the lake's own fill progress. disksBuiltTotal is permanent and
// only ever grows, so this predicate is naturally monotonic — no separate latch/state field needed.
export const isDataLakePoolReady = (state, tierIndex) =>
  (state.intro?.disksBuiltTotal?.[getDataLakeUnitBits(tierIndex)] ?? 0) > 0

// Boosters become purchasable once this lake is unlocked (isDataLakePoolReady — a real disk built
// for the matching Storage pool), OR once the legacy per-lake `boostersUnlocked` latch is already
// true (an older save, or fillDataLakeBuffer's own redundant latch on that lake's first completed
// disk — harmless to keep: under the new pool-readiness gate above, overflow can never even reach
// the lake before a disk exists, so that latch can only ever fire after this predicate is already
// true anyway). getDataLakeDepositedUnits, in contrast, can drop back down once a Booster is bought.
export const isDataLakeBoosterUnlocked = (state, tierIndex) =>
  (getDataLakeTier(state, tierIndex)?.boostersUnlocked ?? false) || isDataLakePoolReady(state, tierIndex)

// The nth Booster ever bought at a tier costs n units. Costs deliberately continue beyond the
// current capacity: that unreachable next cost is the pool-local reset wall.
export const getBoosterPurchaseCost = tierIndex => state => {
  const lake = getDataLakeTier(state, tierIndex)
  if (!lake) return 0
  return (lake.purchased ?? 0) + 1
}

// Tape Drives themselves are never broken. Before tapes unlock, the smaller disks also must
// make exact change. Once tapes unlock, the displayed staging row combines those smaller
// denominations into one spendable amount. Returns the exact split, or null if unaffordable.
export const findDataLakeExactPayment = (state, tierIndex, cost) => {
  const lake = getDataLakeTier(state, tierIndex)
  if (!lake || !(cost > 0)) return null
  const disks = getDataLakeDiskCounts(state, tierIndex)
  const available = DATA_LAKE_CONSOLIDATION_SIZES.map(size => disks[size] ?? 0)
  if (isDataLakeBufferFull(state, tierIndex)) available[0] += 1
  // remaining is expressed in units of size 10^index.
  const payable = (index, remaining) => {
    if (remaining === 0) return true
    if (index === available.length - 1) return remaining <= available[index]
    for (let used = remaining % 10; used <= Math.min(available[index], remaining); used += 10) {
      if (payable(index + 1, (remaining - used) / 10)) return true
    }
    return false
  }
  if ((getDataLakeDiskSlotCounts(state, tierIndex)[DATA_LAKE_THOUSAND_SIZE] ?? 0) > 0) {
    const stagedDisks = (lake.depositedUnits ?? 0) % DATA_LAKE_THOUSAND_SIZE
    const staged = stagedDisks + (isDataLakeBufferFull(state, tierIndex) ? 1 : 0)
    // Staging can pay any integer amount. Larger costs may add whole Tape Drives, left unchanged
    // whenever staging alone can pay. Prefer staging when it can pay a full 1,000-unit portion.
    const remainder = cost % DATA_LAKE_THOUSAND_SIZE
    const maximum = Math.min(staged, cost)
    for (let fromStaging = maximum - (maximum - remainder + DATA_LAKE_THOUSAND_SIZE) % DATA_LAKE_THOUSAND_SIZE;
      fromStaging >= remainder; fromStaging -= DATA_LAKE_THOUSAND_SIZE) {
      const tapeUnits = (cost - fromStaging) / DATA_LAKE_THOUSAND_SIZE
      if (payable(DATA_LAKE_SUB_SIZES.length, tapeUnits)) {
        const bufferUnits = Math.max(0, fromStaging - stagedDisks)
        return { depositedUnits: cost - bufferUnits, bufferUnits }
      }
    }
    return null
  }
  for (let ones = cost % 10; ones <= Math.min(available[0], cost); ones += 10) {
    if (payable(1, (cost - ones) / 10)) {
      const bufferUnits = Math.max(0, ones - (disks[1] ?? 0))
      return { depositedUnits: cost - bufferUnits, bufferUnits }
    }
  }
  return null
}

export const isBoosterPurchaseAvailable = (state, tierIndex) =>
  isDataLakeBoosterUnlocked(state, tierIndex) &&
  getComputeEntityFieldRoom(state, tierIndex) > 0 &&
  findDataLakeExactPayment(state, tierIndex, getBoosterPurchaseCost(tierIndex)(state)) !== null

// UI-facing mirror of getComputeEntityFieldRoom's own gate, so a disabled Buy button can tell
// "entity full, spend it down first" apart from "not enough banked yet" (DataLakePanel).
export const isBoosterEntityAtCap = (state, tierIndex) => getComputeEntityFieldRoom(state, tierIndex) <= 0

// Buys up to `quantity` Boosters instantly, funded ONLY from this lake's own spendable units
// (completed disks + a full buffer, getDataLakeSpendableUnits) — no other resource involved, so
// (unlike Disk Fill/Speed/Provision Disk/Compute Boost) this isn't part of the forced priority order
// at all; it's always available the instant it's affordable.
//
// Spending rule: before Tape Drives, disks pay in exact denominations. Once Tape Drives unlock,
// smaller denominations act as one spendable staging balance while Tape Drives remain indivisible.
// The buffer's partial fill and in-flight data never pay; a full buffer can contribute the last unit.
export const buyBooster = (tierIndex, quantity = 1) => state => {
  const lake = getDataLakeTier(state, tierIndex)
  if (!lake || !isDataLakeBoosterUnlocked(state, tierIndex)) return state

  const field = COMPUTE_BOOST_TIER_FIELDS[tierIndex - 1]
  if (!field) return state
  // Never mint past COMPUTE_ENTITY_CAP (10) — see getComputeEntityFieldRoom's own doc comment —
  // so a purchase pauses at the limit instead of growing the entity unbounded.
  const roomUnderEntityCap = getComputeEntityFieldRoom(state, tierIndex)
  if (roomUnderEntityCap <= 0) return state

  // One Booster at a time, each paid at its exact cost (see
  // findDataLakeExactPayment); stops at the first that has no exact payment yet.
  let working = lake
  let bought = 0
  let workingState = state
  const target = Math.min(quantity, roomUnderEntityCap)
  while (bought < target) {
    const cost = (working.purchased ?? 0) + 1
    const payment = findDataLakeExactPayment(workingState, tierIndex, cost)
    if (payment === null) break
    working = {
      ...working,
      depositedUnits: (working.depositedUnits ?? 0) - payment.depositedUnits,
      fillBits: payment.bufferUnits > 0 ? 0 : (working.fillBits ?? 0),
      acquiring: false,
      purchased: (working.purchased ?? 0) + 1,
    }
    workingState = { ...workingState, intro: { ...workingState.intro, dataLakes: { ...workingState.intro.dataLakes, [tierIndex]: working } } }
    bought += 1
  }
  if (bought <= 0) return state

  const boosterUpdates = latchComputeMergePageIfNeeded(state.intro, tierIndex, field, bought)
  const nextLake = working

  return {
    ...state,
    intro: {
      ...state.intro,
      ...boosterUpdates,
      dataLakes: { ...state.intro.dataLakes, [tierIndex]: nextLake },
    },
  }
}

// Bits the lake still has to receive (from its pool) before its everything-banked balance reaches the
// next Booster's cost — in-flight transfer data and a partly filled buffer count as already banked.
export const getDataLakeManualFillBitsNeeded = (state, tierIndex) => {
  const cost = getBoosterPurchaseCost(tierIndex)(state)
  if (findDataLakeExactPayment(state, tierIndex, cost) !== null) return 0
  // Enough in total but no exact change yet: keep filling (at least one more unit).
  const unitBits = getDataLakeUnitBits(tierIndex)
  return Math.max(unitBits, (cost - getDataLakeBalanceUnits(state, tierIndex)) * unitBits)
}

// computeCoresEverEarned is a lifetime EARNED counter, deliberately separate from the live
// computeCores balance a Boost/merge can spend back down — it must only ever go up. Incrementing
// it by 1 per successful tier-1 Booster (rather than tracking `max(previous, live balance)`, an
// earlier version's bug — see docs/DESIGN_HISTORY.md) is what makes that true: earning 3, spending
// all 3, then earning 5 more now correctly reads 8 lifetime-earned, not 5 (the old `max()` approach
// re-derived "lifetime" from the CURRENT balance, which drops right back down every time Cores get
// spent, silently forgetting everything earned before the most recent spend and potentially
const latchComputeMergePageIfNeeded = (intro, tierIndex, field, quantity = 1) => {
  const nextCount = (intro[field] ?? 0) + quantity
  const updates = { [field]: nextCount }
  if (tierIndex === 1) {
    updates.computeCoresEverEarned = (intro.computeCoresEverEarned ?? 0) + quantity
    updates.computeMergePageUnlocked =
      (intro.computeMergePageUnlocked ?? false) || updates.computeCoresEverEarned >= COMPUTE_CORES_PER_NODE
  }
  return updates
}

// The disk-ladder step (see getDiskLadderSizeBits) for lake `tierIndex`'s own `subSize` (1/10/100)
// sub-size — the inverse of getDataLakeTierIndex/getDataLakeSubSize above.
export const getDataLakeSubSizeStep = (tierIndex, subSize) =>
  (tierIndex - 1) * DATA_LAKE_SUB_SIZES.length + DATA_LAKE_SUB_SIZES.indexOf(subSize) + 1

// The bit size of ONE deposit-unit for lake `tierIndex` — exactly its own ×1 sub-size Disk's real
// face value (getDiskLadderSizeBits at that tier's first step). Since sub-sizes 1/10/100 scale
// linearly with disk-ladder steps, `unitCount * getDataLakeUnitBits(tierIndex)` always equals the
// real bit total those units represent, regardless of which sub-sizes they came from — used to
// display deposited/capacity/cost figures in the same Byte-scale currency Disks themselves use
// (formatDiskSize) rather than a bare unitless number.
export const getDataLakeUnitBits = tierIndex =>
  getDiskLadderSizeBits(getDataLakeSubSizeStep(tierIndex, DATA_LAKE_SUB_SIZES[0]))

// Feeds `bits` into lake `tierIndex`'s permanent 1-unit buffer (never above one unit). `dataLakes` is
// the caller's own in-progress accumulator (each pool only ever touches its own matching lake).
// Returns `{ ...updated lake fields, unconsumedBits }` — whatever the buffer had no room for; the
// caller must subtract only `bits - unconsumedBits` from its own balance.
export const fillDataLakeBuffer = (state, dataLakes, tierIndex, bits) => {
  const lake = dataLakes[tierIndex] ?? getDataLakeTier(state, tierIndex)
  const unitBits = getDataLakeUnitBits(tierIndex)
  const current = Math.min(unitBits, Math.max(0, lake.fillBits ?? 0))
  const room = Math.max(0, unitBits - current)
  const consumed = Math.min(room, Math.max(0, bits))
  // Float residue must not leave a buffer a hair short of "full", nor read as a started next fill.
  const raw = current + consumed
  const fillBits = raw >= unitBits * (1 - 1e-12) ? unitBits : raw
  return {
    ...lake,
    fillBits,
    boostersUnlocked: (lake.boostersUnlocked ?? false) || fillBits >= unitBits,
    acquiring: (lake.acquiring ?? false) || consumed > 0,
    unconsumedBits: Math.max(0, bits - consumed),
  }
}

// Applies at most `availableSeconds`/`availableBits` worth of pool input to lake `tierIndex`'s buffer
// at the plain `fillRate`. Returns `{ lake, remainingBits, changed }` — the caller's own `bits`
// should be SET to `remainingBits`.
export const applyDataLakeOverflow = (state, tierIndex, fillRate, availableSeconds, availableBits) => {
  const lake = getDataLakeTier(state, tierIndex)
  const room = Math.max(0, getDataLakeUnitBits(tierIndex) - (lake.fillBits ?? 0))
  const spend = Math.min(availableBits, Math.max(0, fillRate * availableSeconds), room)
  if (!(spend > 0)) return { lake, remainingBits: availableBits, changed: false }
  const { unconsumedBits, ...lakeUpdate } = fillDataLakeBuffer(state, { [tierIndex]: lake }, tierIndex, spend)
  return { lake: lakeUpdate, remainingBits: availableBits - (spend - unconsumedBits), changed: true }
}

export const createDataLakeTransferTicker = getDataLakeTransferRate => {
  // Advances one lake's timed transfers by `elapsedSeconds`: finishes an in-flight transfer (its
  // destination disk lands) and starts the next one the instant the buffer is full and a slot is free.
  // Starting consumes the sources at once (buffer emptied, lower disks removed from the counts) into the
  // transfer, which then carries exactly the destination's size — conservation by construction.
  const advanceDataLakeTransfers = (state, tierIndex, elapsedSeconds) => {
    const original = getDataLakeTier(state, tierIndex)
    if (!original || !isDataLakePoolReady(state, tierIndex)) return original
    const unitBits = getDataLakeUnitBits(tierIndex)
    let lake = original
    let timeLeft = Math.max(0, elapsedSeconds)
    for (let step = 0; step < 8; step += 1) {
      const view = { ...state, intro: { ...state.intro, dataLakes: { ...state.intro.dataLakes, [tierIndex]: lake } } }
      if (!lake.lakeTransfer) {
        const target = getDataLakeNextTransferTarget(view, tierIndex)
        if (target === null) break
        lake = {
          ...lake,
          depositedUnits: (lake.depositedUnits ?? 0) - (target - 1),
          fillBits: 0,
          lakeTransfer: { target, movedBits: 0 },
        }
        continue
      }
      const { target, movedBits } = lake.lakeTransfer
      const rate = getDataLakeTransferRate(view, tierIndex, target)
      if (!(rate > 0)) break
      const remainingBits = Math.max(0, target * unitBits - movedBits)
      const secondsNeeded = remainingBits / rate
      if (secondsNeeded <= timeLeft * (1 + TICK_ACCUMULATION_EPSILON)) {
        timeLeft = Math.max(0, timeLeft - secondsNeeded)
        lake = {
          ...lake,
          depositedUnits: (lake.depositedUnits ?? 0) + target, // never clamped: a lake never loses banked units
          lakeTransfer: null,
          boostersUnlocked: true,
        }
        continue
      }
      lake = { ...lake, lakeTransfer: { target, movedBits: movedBits + rate * timeLeft } }
      break
    }
    return lake
  }

  const tickDataLakeTransfers = elapsedSeconds => state => {
    let dataLakes = null
    for (let tierIndex = 1; tierIndex <= DATA_LAKE_TIER_COUNT; tierIndex += 1) {
      const before = getDataLakeTier(state, tierIndex)
      const after = advanceDataLakeTransfers(state, tierIndex, elapsedSeconds)
      if (after === before || !state.intro?.dataLakes?.[tierIndex]) continue
      dataLakes = dataLakes ?? { ...state.intro.dataLakes }
      dataLakes[tierIndex] = after
    }
    if (!dataLakes) return state
    return { ...state, intro: { ...state.intro, dataLakes } }
  }
  return tickDataLakeTransfers
}
