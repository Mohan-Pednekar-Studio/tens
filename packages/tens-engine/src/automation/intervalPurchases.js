import { getPurchasedAutobuyerIntervalSeconds, getAutobuyerSpeedUpgradeMaxLevel, getAutobuyerIntervalUpgradeCost, getAutomationIntervalMaxLevel, getPurchasedAutomationIntervalSeconds, getAutomationIntervalUpgradeCost, isAutomationIntervalChainAvailable, getTierTickspeedIntervalMaxLevel, getTierTickspeedIntervalSeconds, getTierTickspeedIntervalUpgradeCost } from './intervalMechanics.js'
import { AUTOBUYER_MIN_INTERVAL_SECONDS, AUTOMATION_INTERVAL_CONFIG } from './intervalRules.js'
import { TIER_BY_ID } from '../economy/tierDefinitions.js'
import { clampNonNegative } from '../numeric/engineCore.js'
import { isSpeedUpgradeChallengeGated } from '../challenges/challengeRules.js'
import { latchComputeFlopsPageUnlocked } from '../economy/flopsPurchases.js'

export const createAutomationIntervalMechanics = ({ getAchievementEffect, isProductionFrozen, markFastAutobuyerUpgrade }) => {
  const getAutobuyerIntervalSeconds = (state, tierId) =>
    Math.max(AUTOBUYER_MIN_INTERVAL_SECONDS, getPurchasedAutobuyerIntervalSeconds(state, tierId) * getAchievementEffect(state, 'tierAutobuyerInterval'))

  const buyAutobuyerIntervalUpgrade = tierId => state => {
    if (isProductionFrozen(state)) return state
    if (isSpeedUpgradeChallengeGated(state, 'tierAutobuyer', tierId)) return state
    if (!TIER_BY_ID[tierId]) return state
    if (state.autobuyers[tierId] == null) return state
    const level = state.autobuyerIntervalLevels?.[tierId] ?? 0
    if (level >= getAutobuyerSpeedUpgradeMaxLevel(tierId)) return state
    const cost = getAutobuyerIntervalUpgradeCost(level, tierId)
    if (clampNonNegative(state.purge.points) < cost) return state

    const latched = latchComputeFlopsPageUnlocked(state)
    const next = {
      ...latched,
      purge: { ...latched.purge, points: latched.purge.points - cost },
      autobuyerIntervalLevels: { ...latched.autobuyerIntervalLevels, [tierId]: level + 1 },
    }
    return markFastAutobuyerUpgrade(next, getPurchasedAutobuyerIntervalSeconds(state, tierId), getPurchasedAutobuyerIntervalSeconds(next, tierId))
  }

  const getAutomationIntervalSeconds = (state, key) =>
    Math.max(AUTOBUYER_MIN_INTERVAL_SECONDS, getPurchasedAutomationIntervalSeconds(state, key) * getAchievementEffect(state, 'globalAutomationInterval'))
  const buyAutomationIntervalUpgrade = key => state => {
    if (!AUTOMATION_INTERVAL_CONFIG[key]) return state
    if (isProductionFrozen(state)) return state
    if (isSpeedUpgradeChallengeGated(state, 'global', key)) return state
    if (!isAutomationIntervalChainAvailable(state, key)) return state
    const level = state.automationIntervalLevels?.[key] ?? 0
    if (level >= getAutomationIntervalMaxLevel(key)) return state
    const cost = getAutomationIntervalUpgradeCost(key, level)
    if (clampNonNegative(state.purge.points) < cost) return state

    const latched = latchComputeFlopsPageUnlocked(state)
    const next = {
      ...latched,
      purge: { ...latched.purge, points: latched.purge.points - cost },
      automationIntervalLevels: { ...latched.automationIntervalLevels, [key]: level + 1 },
    }
    if (key !== 'speedUp') return next // Reset automations are not autobuyers.
    return markFastAutobuyerUpgrade(next, getPurchasedAutomationIntervalSeconds(state, key), getPurchasedAutomationIntervalSeconds(next, key))
  }

  const buyTierTickspeedIntervalUpgrade = tierId => state => {
    if (isProductionFrozen(state)) return state
    if (isSpeedUpgradeChallengeGated(state, 'tierTickspeed', tierId)) return state
    if (!TIER_BY_ID[tierId]) return state
    if (!state.tierTickspeedAutobuyer?.[tierId]) return state
    const level = state.tierTickspeedIntervalLevels?.[tierId] ?? 0
    if (level >= getTierTickspeedIntervalMaxLevel()) return state
    const cost = getTierTickspeedIntervalUpgradeCost(level, tierId)
    if (clampNonNegative(state.purge.points) < cost) return state

    const latched = latchComputeFlopsPageUnlocked(state)
    const next = {
      ...latched,
      purge: { ...latched.purge, points: latched.purge.points - cost },
      tierTickspeedIntervalLevels: { ...latched.tierTickspeedIntervalLevels, [tierId]: level + 1 },
    }
    return markFastAutobuyerUpgrade(next, getTierTickspeedIntervalSeconds(state, tierId), getTierTickspeedIntervalSeconds(next, tierId))
  }
  return { getAutobuyerIntervalSeconds, buyAutobuyerIntervalUpgrade, getAutomationIntervalSeconds, buyAutomationIntervalUpgrade, buyTierTickspeedIntervalUpgrade }
}
