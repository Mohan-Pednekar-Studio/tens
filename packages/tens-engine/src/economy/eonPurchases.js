import { AUTO_HYPERSCALER_EON_COST, EON_AMPLIFIER_AWARD_BASE, EON_UPGRADE_BY_ID, HYPERSCALER_EON_COST_BASE, HYPERSCALER_EON_COST_MULTIPLIER } from './eonRules.js'
import { clampNonNegative } from '../numeric/engineCore.js'

export const getEonsAwarded = state => {
  const amplifierLevel = clampNonNegative(state.eonsUpgrades?.eonAmplifierLevel ?? 0)
  return EON_AMPLIFIER_AWARD_BASE ** amplifierLevel
}

export const getHyperscalerEonCost = ownedCount =>
  HYPERSCALER_EON_COST_BASE * (HYPERSCALER_EON_COST_MULTIPLIER ** clampNonNegative(ownedCount))

export const canBuyHyperscaler = state =>
  clampNonNegative(state.eons?.balance ?? 0) >= getHyperscalerEonCost(state.hyperscalerCount ?? 0)

export const buyHyperscaler = state => {
  if (!canBuyHyperscaler(state)) return state
  const cost = getHyperscalerEonCost(state.hyperscalerCount ?? 0)
  return {
    ...state,
    eons: { ...state.eons, balance: clampNonNegative(state.eons.balance) - cost },
    hyperscalerCount: clampNonNegative(state.hyperscalerCount ?? 0) + 1,
  }
}

// --- Kernel shop (#414) — Hyperscaler Efficiency / Kernel Amplifier levels + Auto Hyperscaler unlock ---

export const getEonUpgradeLevel = (state, upgradeId) => {
  const def = EON_UPGRADE_BY_ID[upgradeId]
  return def ? clampNonNegative(state.eonsUpgrades?.[def.levelField] ?? 0) : 0
}

export const getEonUpgradeCost = (upgradeId, level) => {
  const def = EON_UPGRADE_BY_ID[upgradeId]
  return def ? def.costBase * (def.costGrowth ** clampNonNegative(level)) : Infinity
}

export const isEonUpgradeMaxed = (state, upgradeId) => {
  const def = EON_UPGRADE_BY_ID[upgradeId]
  return !def || (def.maxLevel != null && getEonUpgradeLevel(state, upgradeId) >= def.maxLevel)
}

export const canBuyEonUpgrade = (state, upgradeId) =>
  !isEonUpgradeMaxed(state, upgradeId)
  && clampNonNegative(state.eons?.balance ?? 0) >= getEonUpgradeCost(upgradeId, getEonUpgradeLevel(state, upgradeId))

export const buyEonUpgrade = upgradeId => state => {
  if (!canBuyEonUpgrade(state, upgradeId)) return state
  const def = EON_UPGRADE_BY_ID[upgradeId]
  const level = getEonUpgradeLevel(state, upgradeId)
  return {
    ...state,
    eons: { ...state.eons, balance: clampNonNegative(state.eons.balance) - getEonUpgradeCost(upgradeId, level) },
    eonsUpgrades: { ...state.eonsUpgrades, [def.levelField]: level + 1 },
  }
}

export const canBuyAutoHyperscaler = state =>
  !state.eonsUpgrades?.autoHyperscalerUnlocked
  && clampNonNegative(state.eons?.balance ?? 0) >= AUTO_HYPERSCALER_EON_COST

export const buyAutoHyperscaler = state => {
  if (!canBuyAutoHyperscaler(state)) return state
  return {
    ...state,
    eons: { ...state.eons, balance: clampNonNegative(state.eons.balance) - AUTO_HYPERSCALER_EON_COST },
    eonsUpgrades: { ...state.eonsUpgrades, autoHyperscalerUnlocked: true },
  }
}

export const setAutoHyperscalerEnabled = enabled => state => {
  const next = Boolean(enabled)
  if ((state.eonsUpgrades?.autoHyperscalerEnabled ?? true) === next) return state
  return { ...state, eonsUpgrades: { ...state.eonsUpgrades, autoHyperscalerEnabled: next } }
}

// Buys every affordable hyperscaler (one state update, so offline catch-up never loops per tick).
export const tickAutoHyperscaler = state => {
  if (!state.eonsUpgrades?.autoHyperscalerUnlocked || !(state.eonsUpgrades.autoHyperscalerEnabled ?? true)) return state
  let next = state
  while (canBuyHyperscaler(next)) next = buyHyperscaler(next)
  return next
}
