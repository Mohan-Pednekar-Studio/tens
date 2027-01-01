// PP Compute (Flops) / Era / Kernel-shop cluster (issue #1493, engine.js split slice 3). Leaf module — imports nothing from engine.js.
import { COMPUTE_FLOPS_BOOST_RATE_PER_UNIT_PER_SEC, COMPUTE_FLOPS_TIER_DEFINITIONS, ERA_ELIGIBILITY_PP, HYPERSCALER_EFFICIENCY_RATE_BONUS_PER_LEVEL } from '../layers.js'
import { clampNonNegative } from './core.js'
import { getAchievementEffect } from './achievementEffects.js'
import { formatAmount } from './format.js'
import { latchComputeFlopsPageUnlocked } from '../../../packages/tens-engine/src/economy/flopsPurchases.js'
export { isComputeFlopsPageRevealed, latchComputeFlopsPageUnlocked, getComputeFlopsAffordableAndCost, buyComputeFlopsTierQuantity, getComputeFlopsTierCost, canBuyComputeFlopsTier, getComputeFlopsAffordableQuantity, buyComputeFlopsTier, getComputeFlopsTierWeight, getComputeFlopsTotal, getComputeFlopsTierProductionMultiplier, getFlopsAutobuyerUnlockEra, applyFlopsAutobuyerMilestones, setComputeFlopsAutobuyerEnabled, tickComputeFlopsAutobuyers } from '../../../packages/tens-engine/src/economy/flopsPurchases.js'

// Permanent hyperscaler Flops boost RATE per second (0.01%/s each at base; +efficiency levels) — the
// hyperscalers persist across Purge and Reboot; tickComputeFlops accrues this rate into every Factory
// tier's per-cycle cumulativeBoost (so the boost builds up over a cycle and resets with it).
export const getHyperscalerFlopsBoostRate = state => {
  const count = clampNonNegative(state.hyperscalerCount ?? 0)
  if (count <= 0) return 0
  return count * getHyperscalerRatePerUnit(state)
}

export const getFlopsRatePerUnit = state =>
  COMPUTE_FLOPS_BOOST_RATE_PER_UNIT_PER_SEC * getAchievementEffect(state, 'flopsRate')

export const getHyperscalerRatePerUnit = (state, efficiencyLevel = state.eonsUpgrades?.hyperscalerEfficiencyLevel ?? 0) =>
  (COMPUTE_FLOPS_BOOST_RATE_PER_UNIT_PER_SEC + clampNonNegative(efficiencyLevel) * HYPERSCALER_EFFICIENCY_RATE_BONUS_PER_LEVEL)
    * getAchievementEffect(state, 'hyperscalerRate')

export const formatComputeFlopsTotal = value => {
  const safe = clampNonNegative(value)
  if (safe === 0) return '0 Flops'
  return `${formatAmount(safe)} Flops`
}

export const tickComputeFlops = elapsedSeconds => state => {
  if (elapsedSeconds <= 0) return latchComputeFlopsPageUnlocked(state)
  const latched = latchComputeFlopsPageUnlocked(state)
  const owned = latched.computeFlops?.owned ?? {}
  let changed = false
  const cumulativeBoost = { ...latched.computeFlops.cumulativeBoost }
  const flopsRate = getFlopsRatePerUnit(latched)
  const hyperscalerDelta = getHyperscalerFlopsBoostRate(latched) * elapsedSeconds
  COMPUTE_FLOPS_TIER_DEFINITIONS.forEach(flopTier => {
    const count = clampNonNegative(owned[flopTier.id] ?? 0)
    const delta = count * flopsRate * elapsedSeconds + hyperscalerDelta
    if (delta <= 0) return
    const tierId = flopTier.boostsTierId
    cumulativeBoost[tierId] = clampNonNegative((cumulativeBoost[tierId] ?? 0) + delta)
    changed = true
  })
  if (!changed) return latched
  return {
    ...latched,
    computeFlops: { ...latched.computeFlops, cumulativeBoost },
  }
}

// --- Era / Eons meta layer (#407) ---

export const isEraEligible = state =>
  clampNonNegative(state.purge?.points ?? 0) >= ERA_ELIGIBILITY_PP

export { getEonsAwarded, getHyperscalerEonCost, canBuyHyperscaler, buyHyperscaler, getEonUpgradeLevel, getEonUpgradeCost, isEonUpgradeMaxed, canBuyEonUpgrade, buyEonUpgrade, canBuyAutoHyperscaler, buyAutoHyperscaler, setAutoHyperscalerEnabled, tickAutoHyperscaler } from '../../../packages/tens-engine/src/economy/eonPurchases.js'
