import { WRITE_LOCK_HALT_SECONDS, HARD_REFRESH_INTERVAL_SECONDS, CLOCK_DRIFT_INTERVAL_SECONDS, DUTY_CYCLE_WINDOW_SECONDS, MEMORY_LEAK_RATE_PER_SECOND } from './challengeDefinitions.js'
import { getActiveChallenge, getChallengeEffectTier } from './challengeRules.js'
import { TIER_INDEX_BY_ID, TIER_DEFINITIONS } from '../economy/tierDefinitions.js'
import { clampNonNegative } from '../numeric/engineCore.js'

// Run-scoped state of the active challenge (reset on enter/exit/completion/Reboot): seconds since the cycle
// started (F9), Hard Refreshes survived (F5), remaining Write Lock halt (F2), fractional Memory Leak remainder (F8).
export const createChallengeRun = () => ({ cycleSeconds: 0, refreshes: 0, haltSeconds: 0, leakRemainder: 0 })
// Elapsed time of the active run (live ticks and offline replay both flow through tickGame); also the
// time since the current cycle started (Bit Rot).
export const tickChallengeClock = elapsedSeconds => state => {
  if (!getActiveChallenge(state)) return state
  const run = state.challenges.run ?? createChallengeRun()
  return {
    ...state,
    challenges: {
      ...state.challenges,
      activeSeconds: clampNonNegative(state.challenges.activeSeconds) + elapsedSeconds,
      run: { ...run, cycleSeconds: clampNonNegative(run.cycleSeconds) + elapsedSeconds },
    },
  }
}

export const withChallengeRun = (state, patch) => ({ ...state, challenges: { ...state.challenges, run: { ...(state.challenges.run ?? createChallengeRun()), ...patch } } })

// F3 Cascade Delete wipes lower tiers' owned counts; F2 Write Lock (re)starts the production halt.
// Applied after every purchase of the challenged tier, by hand or by autobuyer.
export const applyChallengePurchaseEffects = (tierId, before, after) => {
  if (after === before) return after
  let next = after
  if (getChallengeEffectTier(after, 'cascadeDelete') === tierId) {
    const index = TIER_INDEX_BY_ID[tierId]
    const owned = { ...next.owned }
    const resources = { ...next.resources }
    TIER_DEFINITIONS.slice(0, index).forEach(tier => {
      owned[tier.id] = 0
      resources[tier.id] = 0
    })
    next = { ...next, owned, resources }
  }
  if (getChallengeEffectTier(after, 'writeLock') === tierId) next = withChallengeRun(next, { haltSeconds: WRITE_LOCK_HALT_SECONDS })
  return next
}

// Challenge time boundaries a long tick is split at: Hard Refresh (F5), Clock Drift (F15), Duty Cycle (F19).
export const CHALLENGE_BOUNDARIES = {
  hardRefresh: {
    interval: HARD_REFRESH_INTERVAL_SECONDS,
    apply: (state, tierId) => withChallengeRun({
      ...state,
      owned: { ...state.owned, [tierId]: 0 },
      resources: { ...state.resources, [tierId]: 0 },
    }, { refreshes: (state.challenges.run?.refreshes ?? 0) + 1 }),
  },
  clockDrift: {
    interval: CLOCK_DRIFT_INTERVAL_SECONDS,
    apply: (state, tierId) => ({ ...state, tickspeedLevels: { ...state.tickspeedLevels, [tierId]: Math.max(1, (state.tickspeedLevels?.[tierId] ?? 1) - 1) } }),
  },
  dutyCycle: { interval: DUTY_CYCLE_WINDOW_SECONDS, apply: state => state },
}

// F8 Memory Leak: explicit elapsed seconds, exact decay and carried remainder.
export const applyChallengeMemoryLeak = (elapsedSeconds, state) => {
  let next = state
  const leakTier = getChallengeEffectTier(next, 'memoryLeak')
  if (leakTier) {
    const owned = next.owned[leakTier] ?? 0
    const exact = owned * (1 - (1 - MEMORY_LEAK_RATE_PER_SECOND) ** elapsedSeconds) + (next.challenges.run?.leakRemainder ?? 0)
    const lost = Math.min(owned, Math.floor(exact))
    next = withChallengeRun({
      ...next,
      owned: { ...next.owned, [leakTier]: owned - lost },
      resources: { ...next.resources, [leakTier]: Math.max(0, (next.resources[leakTier] ?? 0) - lost) },
    }, { leakRemainder: exact - Math.floor(exact) })
  }
  return next
}
