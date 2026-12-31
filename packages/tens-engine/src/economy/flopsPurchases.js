import { COMPUTE_FLOPS_REVEAL_PP, COMPUTE_FLOPS_TIER_BY_ID, COMPUTE_FLOPS_TIER_DEFINITIONS, COMPUTE_FLOPS_TIER_INDEX_BY_ID, FLOPS_AUTOBUYER_ERA_START, FLOPS_AUTOBUYER_ERA_STEP } from './flopsRules.js'
import { clampNonNegative, TICK_ACCUMULATION_EPSILON } from '../numeric/engineCore.js'
import { getTierCost } from './tierCost.js'

// --- PP Compute (Flops) screen --- see COMPUTE_FLOPS_* in layers.js

export const isComputeFlopsPageRevealed = state =>
  Boolean(state.computeFlops?.pageUnlocked)
  || clampNonNegative(state.purge?.points ?? 0) >= COMPUTE_FLOPS_REVEAL_PP

export const latchComputeFlopsPageUnlocked = state => {
  if (state.computeFlops?.pageUnlocked) return state
  if (clampNonNegative(state.purge?.points ?? 0) < COMPUTE_FLOPS_REVEAL_PP) return state
  return {
    ...state,
    computeFlops: { ...state.computeFlops, pageUnlocked: true },
  }
}

export const getComputeFlopsAffordableAndCost = (state, flopId, maxQuantity) => {
  const flopTier = COMPUTE_FLOPS_TIER_BY_ID[flopId]
  if (!flopTier) return { affordable: 0, totalCost: 0 }
  const owned = clampNonNegative(state.computeFlops?.owned?.[flopId] ?? 0)
  let spendable = clampNonNegative(state.purge?.points ?? 0)

  // ⚡ Bolt Optimization: Infinity check short-circuit
  // Prevents NaN corruption from Infinity - Infinity and avoids evaluating loop unnecessarily
  if (spendable === Infinity) return { affordable: maxQuantity, totalCost: 0 }

  let quantity = 0
  let totalCost = 0
  let currentOwned = owned

  while (quantity < maxQuantity) {
    const cost = getComputeFlopsTierCost(flopTier, currentOwned)
    if (spendable < cost) break
    spendable -= cost
    totalCost += cost
    quantity++
    currentOwned++
  }

  return { affordable: quantity, totalCost }
}

export const buyComputeFlopsTierQuantity = (flopId, quantity, totalCost) => state => {
  if (quantity <= 0) return state
  const latched = latchComputeFlopsPageUnlocked(state)
  const owned = clampNonNegative(latched.computeFlops?.owned?.[flopId] ?? 0)
  return {
    ...latched,
    purge: { ...latched.purge, points: (latched.purge?.points ?? 0) - totalCost },
    computeFlops: {
      ...latched.computeFlops,
      owned: {
        ...latched.computeFlops.owned,
        [flopId]: owned + quantity,
      },
    },
  }
}
export const getComputeFlopsTierCost = (flopTier, ownedCount = 0) => {
  const level = ownedCount + 1
  return getTierCost({ baseCost: flopTier.baseCostPP }, level)
}

export const canBuyComputeFlopsTier = (state, flopId) => {
  const flopTier = COMPUTE_FLOPS_TIER_BY_ID[flopId]
  if (!flopTier) return false
  const owned = clampNonNegative(state.computeFlops?.owned?.[flopId] ?? 0)
  const cost = getComputeFlopsTierCost(flopTier, owned)
  return clampNonNegative(state.purge?.points ?? 0) >= cost
}

export const getComputeFlopsAffordableQuantity = (flopTier, ownedCount, spendable, requestedQuantity) => {
  // ⚡ Bolt Optimization: Infinity check short-circuit
  // Prevents NaN corruption from Infinity - Infinity and avoids evaluating loop unnecessarily
  if (spendable === Infinity) return { affordable: requestedQuantity, totalCost: 0 }

  let affordable = 0
  let remainingSpendable = spendable
  let currentOwned = ownedCount

  while (affordable < requestedQuantity) {
    const cost = getComputeFlopsTierCost(flopTier, currentOwned)
    if (remainingSpendable >= cost) {
      remainingSpendable -= cost
      affordable++
      currentOwned++
    } else {
      break
    }
  }
  return { affordable, totalCost: spendable - remainingSpendable }
}

export const buyComputeFlopsTier = (flopId, quantity = 1) => state => {
  const flopTier = COMPUTE_FLOPS_TIER_BY_ID[flopId]
  if (!flopTier) return state

  const latched = latchComputeFlopsPageUnlocked(state)
  const owned = clampNonNegative(latched.computeFlops?.owned?.[flopId] ?? 0)
  const spendable = clampNonNegative(latched.purge?.points ?? 0)

  const { affordable, totalCost } = getComputeFlopsAffordableQuantity(flopTier, owned, spendable, quantity)
  if (affordable === 0) return state

  return {
    ...latched,
    purge: { ...latched.purge, points: latched.purge.points - totalCost },
    computeFlops: {
      ...latched.computeFlops,
      owned: {
        ...latched.computeFlops.owned,
        [flopId]: clampNonNegative(owned + affordable),
      },
    },
  }
}

export const getComputeFlopsTierWeight = tierIndex => 10 ** clampNonNegative(tierIndex)

// Cumulative Flops display: E = k + 10M + 100G + 1000T + … + 10^9Q — each tier's
// cumulativeBoost on its matching Factory tier, weighted by 10^tierIndex (K=10^0 … Q=10^9).
export const getComputeFlopsTotal = state =>
  COMPUTE_FLOPS_TIER_DEFINITIONS.reduce((sum, flopTier, tierIndex) => {
    const boost = clampNonNegative(state.computeFlops?.cumulativeBoost?.[flopTier.boostsTierId] ?? 0)
    return sum + boost * getComputeFlopsTierWeight(tierIndex)
  }, 0)

export const getComputeFlopsTierProductionMultiplier = (state, tierId) =>
  1 + clampNonNegative(state.computeFlops?.cumulativeBoost?.[tierId] ?? 0)

export const getFlopsAutobuyerUnlockEra = flopId => {
  const tierIndex = Math.max(0, (COMPUTE_FLOPS_TIER_INDEX_BY_ID[flopId] ?? -1))
  return FLOPS_AUTOBUYER_ERA_START + tierIndex * FLOPS_AUTOBUYER_ERA_STEP
}

export const applyFlopsAutobuyerMilestones = state => {
  const eraCount = clampNonNegative(state.era?.count ?? 0)
  let changed = false
  const nextAutobuyers = { ...state.computeFlopsAutobuyers }
  COMPUTE_FLOPS_TIER_DEFINITIONS.forEach(flopTier => {
    if ((nextAutobuyers[flopTier.id] ?? null) === null && eraCount >= getFlopsAutobuyerUnlockEra(flopTier.id)) {
      nextAutobuyers[flopTier.id] = 1
      changed = true
    }
  })
  if (!changed) return state
  return { ...state, computeFlopsAutobuyers: nextAutobuyers }
}

export const setComputeFlopsAutobuyerEnabled = (flopId, enabled) => state => {
  if (!COMPUTE_FLOPS_TIER_DEFINITIONS.some(t => t.id === flopId)) return state
  if ((state.computeFlopsAutobuyers?.[flopId] ?? null) === null) return state
  return {
    ...state,
    computeFlopsAutobuyersEnabled: {
      ...state.computeFlopsAutobuyersEnabled,
      [flopId]: enabled,
    },
  }
}

export const tickComputeFlopsAutobuyers = elapsedSeconds => state => {
  if (elapsedSeconds <= 0) return state
  let result = state
  COMPUTE_FLOPS_TIER_DEFINITIONS.forEach(flopTier => {
    if ((result.computeFlopsAutobuyers?.[flopTier.id] ?? null) === null) return
    if (!(result.computeFlopsAutobuyersEnabled?.[flopTier.id] ?? true)) return
    let budget = (result.computeFlopsAutobuyerAttemptBudgets?.[flopTier.id] ?? 0) + elapsedSeconds
    // We tolerate TICK_ACCUMULATION_EPSILON for reaching 1, so the max affordable budget
    // is Math.floor(budget + TICK_ACCUMULATION_EPSILON)
    const maxAttempts = Math.floor(budget + TICK_ACCUMULATION_EPSILON)

    if (maxAttempts >= 1) {
      const { affordable, totalCost } = getComputeFlopsAffordableAndCost(result, flopTier.id, maxAttempts)
      if (affordable > 0) {
        result = buyComputeFlopsTierQuantity(flopTier.id, affordable, totalCost)(result)
        budget -= affordable
      }
    }
    result = {
      ...result,
      computeFlopsAutobuyerAttemptBudgets: {
        ...result.computeFlopsAutobuyerAttemptBudgets,
        [flopTier.id]: budget,
      },
    }
  })
  return result
}
