import { RECLAMATION_POOL_THRESHOLDS, RECLAMATION_LEVEL_REWARDS, BITRATE_GAIN_ACHIEVEMENT_CAPACITY_BITS, INTRO_BITRATE_BASIS_STEP, DATA_STREAM_SPEED_EXPONENT_BASE, DATA_STREAM_SPEED_EXPONENT_GAP_RETAINED } from './foundryBitrateRules.js'
import { DATA_LAKE_TIER_COUNT, DATA_LAKE_SUB_SIZES } from './dataLakeRules.js'
import { BITS_PER_BYTE } from '../economy/currencyRules.js'
import { getSiCleanEquivalentBits } from '../numeric/siCleanSeries.js'

// Distinct Storage pools compacted at least once (permanent `poolExponentBonuses` award map).
export const getCompactedPoolCount = state => getCompactedPoolCountFromIntro(state.intro)
const getCompactedPoolCountFromIntro = intro => {
  // Only real pools count (1..DATA_LAKE_TIER_COUNT) — the award map is persisted JSON a hand edit could pollute.
  let count = 0
  for (let pool = 1; pool <= DATA_LAKE_TIER_COUNT; pool += 1) {
    if (Number(intro?.poolExponentBonuses?.[pool]) >= 1) count += 1
  }
  return count
}
// Reclamation level (0-4) from the same award map the Reclamation achievements read, so its rewards apply immediately
// and work from `intro` alone (the exponent helpers below never see `achievements`).
export const getReclamationLevel = intro => {
  const compacted = getCompactedPoolCountFromIntro(intro)
  return RECLAMATION_POOL_THRESHOLDS.filter(threshold => compacted >= threshold).length
}
// Share of the remaining gap closed by a within-pool step with no Compact Pool upgrade: base 1%, raised by Reclamation I/II.
const getReclamationArrayStepGain = (intro, baseGain) => {
  const earned = RECLAMATION_LEVEL_REWARDS.slice(0, getReclamationLevel(intro)).filter(reward => reward.arrayStepGain)
  return earned.length ? earned.at(-1).arrayStepGain : baseGain
}

// Disk sizes the player may provision: ladder steps 1..unlockedDiskSteps. Step 1 is free; every later
// step needs a Foundry reset (unlockNextDiskSizeByFoundryReset). Capped at the full ladder length.
export const getUnlockedDiskSteps = intro => {
  const raw = Math.floor(Number(intro?.unlockedDiskSteps))
  return Math.min(DATA_LAKE_TIER_COUNT * DATA_LAKE_SUB_SIZES.length, Number.isFinite(raw) && raw >= 1 ? raw : 1)
}

// Both Data Stream Bitrate and pool Bandwidth use this exponent. Each new pool closes 10%
// of the gap to 1.0 (factor 0.9). Within a pool, a disk-size unlock initially moves 10%
// toward the next pool's exponent, equivalent to gap factor 0.99. The first and second
// successful Compact Pool earn upgrades for that pool's first and second array transition,
// respectively: their gap factor becomes 0.9. Only unlocked transitions contribute.
export const getDataStreamSpeedExponent = intro => {
  const steps = getUnlockedDiskSteps(intro)
  const poolTransitions = Math.floor((steps - 1) / DATA_LAKE_SUB_SIZES.length)
  const arrayTransitions = steps - 1 - poolTransitions
  let earnedArrayTransitions = 0
  for (let pool = 1; pool <= DATA_LAKE_TIER_COUNT; pool += 1) {
    const unlockedInPool = Math.min(DATA_LAKE_SUB_SIZES.length - 1, Math.max(0, steps - 1 - (pool - 1) * DATA_LAKE_SUB_SIZES.length))
    const recorded = Number(intro?.poolExponentBonuses?.[pool])
    const bonuses = Number.isFinite(recorded) ? Math.min(2, Math.max(0, Math.floor(recorded))) : 0
    earnedArrayTransitions += Math.min(unlockedInPool, bonuses)
  }
  const poolGap = DATA_STREAM_SPEED_EXPONENT_GAP_RETAINED
  const arrayGap = 1 - getReclamationArrayStepGain(intro, (1 - poolGap) ** 2)
  return 1 - (1 - DATA_STREAM_SPEED_EXPONENT_BASE) *
    poolGap ** (poolTransitions + earnedArrayTransitions) *
    arrayGap ** (arrayTransitions - earnedArrayTransitions)
}

// The Data Stream's Speed in BYTES per second for a Speed basis (in bits): (basis in Bytes) ^ exponent
// (default: the base exponent). Never purchased directly — see layers.js's "Data Stream Speed" note.
export const getDataStreamSpeedBytesPerSecond = (basisBits, exponent = DATA_STREAM_SPEED_EXPONENT_BASE) => {
  const basisBytes = basisBits / BITS_PER_BYTE
  if (!Number.isFinite(basisBytes) || basisBytes <= 0) return 0
  return basisBytes ** exponent
}

// The Data Stream's production rate in bits/sec — its derived Speed above expressed in bits
// (× BITS_PER_BYTE). Replaces the old independently-upgraded tickSpeedSeconds/productionMultiplier
// pair: capacity itself is the only purchased progression variable now.
// Reclamation V (the grand reward): Bitrate always matches Capacity — no separate Upgrade Bitrate, one Upgrade does both.
export const isBitrateSyncedToCapacity = intro =>
  RECLAMATION_LEVEL_REWARDS.slice(0, getReclamationLevel(intro)).some(reward => reward.syncedBitrate)

// The highest basis the given ladder step reaches under a Capacity: the last one whose SI counterpart fits.
const getTopSpeedBasisBits = (capacityBits, step) => {
  if (!(capacityBits >= BITS_PER_BYTE) || !Number.isFinite(capacityBits)) return Math.max(0, capacityBits)
  let basis = BITS_PER_BYTE
  // Stop on the last representable increasing basis: the SI helper deliberately returns 0
  // for non-finite input, which would otherwise make an overflowed basis loop forever.
  let nextBasis = basis * step
  while (Number.isFinite(nextBasis) && nextBasis > basis && getSiCleanEquivalentBits(nextBasis) <= capacityBits) {
    basis = nextBasis
    nextBasis = basis * step
  }
  return basis
}

// Synced Bitrate (Reclamation V) buys no steps, so it follows the finest binary basis (1 KiB under 1 KB).
export const getMaxSpeedBasisBits = capacityBits => getTopSpeedBasisBits(capacityBits, 2)

// The most Upgrade Bitrate (×4 steps) can buy under a Capacity.
export const getMaxUpgradeSpeedBasisBits = capacityBits => getTopSpeedBasisBits(capacityBits, INTRO_BITRATE_BASIS_STEP)

// Saves from the ×2 basis ladder move up to the next step (1, 4, 16 … Bytes), never down.
export const snapBitrateBasisBits = bits => {
  if (!(bits > BITS_PER_BYTE) || !Number.isFinite(bits)) return bits
  return BITS_PER_BYTE * INTRO_BITRATE_BASIS_STEP ** Math.ceil(Math.log(bits / BITS_PER_BYTE) / Math.log(INTRO_BITRATE_BASIS_STEP) - 1e-9)
}

// The basis Bitrate derives from: Capacity itself when synced, otherwise the separately upgraded Speed basis.
export const getSpeedBasisBits = intro =>
  isBitrateSyncedToCapacity(intro) ? getMaxSpeedBasisBits(intro.capacity ?? 0) : intro.speedCapacity ?? intro.capacity ?? 0

// Gain level = the achievement-synced `bitrateGainLevel`, or the thresholds the current Capacity already meets (identical to the
// achievements' own conditions, so it only covers the tick before detectAchievements syncs). A missing level means full pace.
export const getBitrateGainBits = intro => {
  const thresholds = BITRATE_GAIN_ACHIEVEMENT_CAPACITY_BITS
  const stored = Math.floor(Number(intro?.bitrateGainLevel))
  if (!Number.isFinite(stored)) return 2 ** thresholds.length
  const reached = thresholds.filter(bits => (intro?.capacity ?? 0) >= bits).length
  return 2 ** Math.min(thresholds.length, Math.max(0, stored, reached))
}

export const getIntroProductionRate = intro =>
  getDataStreamSpeedBytesPerSecond(getSpeedBasisBits(intro), getDataStreamSpeedExponent(intro)) * getBitrateGainBits(intro)

// Upgrade Bitrate is priced on the 125 series at twice the basis: about two of the earlier ×1.41 upgrades for one ×2.
export const getSpeedUpgradeCostBits = intro => getSiCleanEquivalentBits(getSpeedBasisBits(intro) * 2)

export const getNextSpeedBasisBits = intro => getSpeedBasisBits(intro) * INTRO_BITRATE_BASIS_STEP
