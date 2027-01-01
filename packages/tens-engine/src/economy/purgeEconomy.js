import { PRESTIGE_POWERS_PER_PP_BASE, PRESTIGE_DOUBLE_PP_UPGRADE_COST_BASE, PRESTIGE_SPEED_BONUS_UNLOCK_COST, PRESTIGE_SPEED_BONUS_PER_PURGE } from './purgeEconomyRules.js'
import { BITS_PER_BYTE, GOOGOL, MONEY_ID, PURGE_THRESHOLD } from './currencyRules.js'
import { clampNonNegative } from '../numeric/engineCore.js'
import { latchComputeFlopsPageUnlocked } from './flopsPurchases.js'

export const isPrestigeSpeedBonusUnlocked = state => Boolean(state.prestigeSpeedBonusUnlocked)

// One-time PP unlock (PRESTIGE_SPEED_BONUS_UNLOCK_COST). Permanent; not blocked by production freeze.
export const buyPrestigeSpeedBonus = state => {
  if (state.prestigeSpeedBonusUnlocked) return state
  if (clampNonNegative(state.purge.points) < PRESTIGE_SPEED_BONUS_UNLOCK_COST) return state
  const latched = latchComputeFlopsPageUnlocked(state)
  return {
    ...latched,
    purge: { ...latched.purge, points: latched.purge.points - PRESTIGE_SPEED_BONUS_UNLOCK_COST },
    prestigeSpeedBonusUnlocked: true,
  }
}

// Leveled PP upgrade: each purchase halves powers-per-PP until 1, then doubles PP-per-power
// (see getPrestigePowersPerPp/getPrestigePpPerPower). Cost is 10^(level+1) PP. Not blocked by
// production freeze — buying before an optional Prestige is the point. Permanent once bought.
export const buyPrestigeDoublePp = state => {
  const currentLevel = state.prestigeDoublePpLevel ?? 0
  const cost = getPrestigeDoublePpUpgradeCost(currentLevel)
  if (clampNonNegative(state.purge.points) < cost) return state

  const latched = latchComputeFlopsPageUnlocked(state)
  return {
    ...latched,
    purge: { ...latched.purge, points: latched.purge.points - cost },
    prestigeDoublePpLevel: currentLevel + 1,
  }
}

// Money's order of magnitude, floored (money < 1 has no positive exponent, so reads as 0).
// XP milestones count powers of ten of BYTES (the headline unit), not of the Bits the balance is
// stored in: 1 Byte = 8 Bits, so the exponent is that of money / BITS_PER_BYTE.
export const getXpMilestoneExponent = moneyBits => getMoneyExponent(clampNonNegative(moneyBits) / BITS_PER_BYTE)

export const getMoneyExponent = money => {
  const safeMoney = clampNonNegative(money)
  return safeMoney < 1 ? 0 : Math.floor(Math.log10(safeMoney))
}

// How far the current money exponent is toward GOOGOL's exponent (100), as a whole percent.
export const getPurgePercent = (money, goalBits = PURGE_THRESHOLD) => {
  // Exponent of the goal in Bytes (1 Googol → 100; a raised challenge goal → e.g. 110).
  const goalExponent = goalBits === PURGE_THRESHOLD ? Math.floor(Math.log10(GOOGOL)) : Math.round(Math.log10(goalBits / BITS_PER_BYTE))
  const percent = (getMoneyExponent(money) / goalExponent) * 100
  return Math.min(100, Math.max(0, Math.round(percent)))
}

// Progress (0–1) toward the next power-of-ten Bytes threshold, measured in Bits.
// Money is stored in Bits; dividing by BITS_PER_BYTE yields whole Bytes, then the next 10^n
// Bytes ceiling is the target.
export const getNextBytePowerProgressFraction = moneyBits => {
  const safeBits = clampNonNegative(moneyBits)
  if (safeBits <= 0) return 0
  const bytes = safeBits / BITS_PER_BYTE
  const nextPowerBytes = 10 ** (Math.floor(Math.log10(bytes)) + 1)
  if (!Number.isFinite(nextPowerBytes) || nextPowerBytes <= 0) return 0
  return Math.min(1, bytes / nextPowerBytes)
}

// How many Prestige Points a prestige action awards at the current money balance, given how many
// Double PP upgrades have been bought. Requires at least PURGE_THRESHOLD money (1 Googol
// Bytes) — below that, returns 0. At exactly Googol-scale money the award is always at least 1 PP
// (× getPrestigePpPerPower when past the halving phase). Beyond Googol, each additional block of
// getPrestigePowersPerPp money-exponent "powers" adds another PP unit, scaled by getPrestigePpPerPower.
export const getPrestigeDoublePpHalvingLevels = () => Math.log2(PRESTIGE_POWERS_PER_PP_BASE)

export const getPrestigePowersPerPp = (doublePpLevel = 0) => {
  const level = clampNonNegative(doublePpLevel)
  const halvingLevels = Math.min(level, getPrestigeDoublePpHalvingLevels())
  return PRESTIGE_POWERS_PER_PP_BASE / (2 ** halvingLevels)
}

export const getPrestigePpPerPower = (doublePpLevel = 0) => {
  const level = clampNonNegative(doublePpLevel)
  const halvingCap = getPrestigeDoublePpHalvingLevels()
  return level > halvingCap ? 2 ** (level - halvingCap) : 1
}

export const getPrestigeDoublePpUpgradeCost = (currentLevel = 0) =>
  PRESTIGE_DOUBLE_PP_UPGRADE_COST_BASE ** (clampNonNegative(currentLevel) + 1)

export const checkMilestones = (resources, purge) => {
  const money = clampNonNegative(resources[MONEY_ID])
  const currentMilestone = getXpMilestoneExponent(money)
  if (currentMilestone <= 0) return purge

  if (currentMilestone <= purge.highestMilestone) return purge

  return {
    ...purge,
    xp: purge.xp + (currentMilestone - purge.highestMilestone),
    highestMilestone: currentMilestone,
  }
}

export const createPurgeEconomyMechanics = getAchievementEffect => {
  // This permanent 1 PP purchase adds 10% of base Factory production per completed Purge.
  const getPrestigeBonusTenths = (purgeCount, state) =>
    clampNonNegative(purgeCount) + Math.round(getAchievementEffect(state, 'purgeSpeedBonus') * 10)

  const getPrestigeProductionMultiplier = (purgeCount, unlocked = true, state) =>
    unlocked ? 1 + PRESTIGE_SPEED_BONUS_PER_PURGE * getPrestigeBonusTenths(purgeCount, state) : 1

  // PP follow the money's ACTUAL powers of ten (Bytes exponent: Bits ÷ 8), not the excess over Googol: floor(powers /
  // powers-per-PP) × PP-per-power — 100/64 = 1 PP at Googol, 100/32 = 3 after one Compression. `unbounded` (Overflow
  // mode / DeGoogol) lets the exponent keep growing; otherwise it is held at Googol's own 100.
  const getPrestigePointsAwarded = (money, doublePpLevel = 0, unbounded = false, state) => {
    const safeMoney = clampNonNegative(money)
    if (safeMoney < PURGE_THRESHOLD) return 0

    const googolExponent = Math.floor(Math.log10(GOOGOL))
    const powers = unbounded ? Math.max(googolExponent, getMoneyExponent(safeMoney / BITS_PER_BYTE)) : googolExponent
    const powersPerPp = getPrestigePowersPerPp(doublePpLevel)
    const ppPerPower = getPrestigePpPerPower(doublePpLevel)
    const award = Math.floor(powers / powersPerPp) * ppPerPower
    const rewardTenths = Math.round((getAchievementEffect(state, 'purgePointAward') - 1) * 10)
    // Each achievement adds one tenth of the original award, not of another reward.
    // Floor only the final award; avoid 1.1^n and floating-point boundary underpayment.
    return rewardTenths === 0 ? award : Math.floor(award + award / 10 * rewardTenths)
  }
  return { getPrestigeBonusTenths, getPrestigeProductionMultiplier, getPrestigePointsAwarded }
}
