import { MAX_OFFLINE_SECONDS, OFFLINE_PROGRESS_SPEED_MULTIPLIER, OFFLINE_PROGRESS_FULL_SPEED_THRESHOLD_SECONDS, SLEEP_MODE_BASE_CAP_SECONDS, SLEEP_MODE_CAP_STEP_SECONDS, SLEEP_MODE_CAP_UPGRADE_COSTS } from './offlineRules.js'
import { clampNonNegative } from '../numeric/engineCore.js'
import { latchComputeFlopsPageUnlocked } from '../economy/flopsPurchases.js'

// --- Sleep mode cap --- how much real absence offline progress simulates: SLEEP_MODE_BASE_CAP_SECONDS
// (4h) + SLEEP_MODE_CAP_STEP_SECONDS (4h) per level, reaching MAX_OFFLINE_SECONDS (24h) at the last level.
export const SLEEP_MODE_CAP_MAX_LEVEL = SLEEP_MODE_CAP_UPGRADE_COSTS.length
export const getSleepModeCapLevel = state =>
  Math.min(SLEEP_MODE_CAP_MAX_LEVEL, Math.floor(clampNonNegative(state?.sleepModeCapLevel ?? 0)))
export const getMaxOfflineSeconds = state =>
  Math.min(MAX_OFFLINE_SECONDS, SLEEP_MODE_BASE_CAP_SECONDS + SLEEP_MODE_CAP_STEP_SECONDS * getSleepModeCapLevel(state))
// True when the Sleep mode cap upgrade row is revealed (Firmware gates it behind the first Purge/Reboot)
// and a further level can still be bought — the only case the offline notice may point at it.
export const isSleepModeCapRaisable = state =>
  ((state?.purge?.count ?? 0) >= 1 || (state?.era?.count ?? 0) >= 1)
  && getSleepModeCapLevel(state) < SLEEP_MODE_CAP_MAX_LEVEL
// PP cost of the next level, or null once maxed.
export const getSleepModeCapUpgradeCost = level => SLEEP_MODE_CAP_UPGRADE_COSTS[level] ?? null

// Buys the next Sleep mode cap level. Permanent; not blocked by production freeze.
export const buySleepModeCapUpgrade = state => {
  const level = getSleepModeCapLevel(state)
  const cost = getSleepModeCapUpgradeCost(level)
  if (cost === null || clampNonNegative(state.purge.points) < cost) return state
  const latched = latchComputeFlopsPageUnlocked(state)
  return {
    ...latched,
    purge: { ...latched.purge, points: latched.purge.points - cost },
    sleepModeCapLevel: level + 1,
  }
}

const defaultOfflinePolicy = {
  speedMultiplier: OFFLINE_PROGRESS_SPEED_MULTIPLIER,
  fullSpeedThresholdSeconds: OFFLINE_PROGRESS_FULL_SPEED_THRESHOLD_SECONDS,
}
const fullOfflineSeconds = (elapsedRealSeconds, capSeconds) =>
  Math.floor(Math.min(clampNonNegative(elapsedRealSeconds), capSeconds, MAX_OFFLINE_SECONDS))

export const getOfflineEffectiveSeconds = (elapsedRealSeconds, capSeconds = MAX_OFFLINE_SECONDS, policy = defaultOfflinePolicy) => {
  const cappedSeconds = Math.min(clampNonNegative(elapsedRealSeconds), capSeconds, MAX_OFFLINE_SECONDS)
  const speedMultiplier = cappedSeconds > policy.fullSpeedThresholdSeconds ? policy.speedMultiplier : 1
  return Math.floor(cappedSeconds * speedMultiplier)
}

// Rewarded-video top-up for a reduced-speed offline catch-up: the simulated seconds still owed to
// bring an absence from its captured granted speed up to 100% (the capped real elapsed
// time minus what getOfflineEffectiveSeconds already granted). 0 for a short absence that already
// ran at full speed.
export const getOfflineRewardBonusSeconds = (elapsedRealSeconds, capSeconds = MAX_OFFLINE_SECONDS, grantedSeconds) => {
  const full = fullOfflineSeconds(elapsedRealSeconds, capSeconds)
  const granted = grantedSeconds ?? getOfflineEffectiveSeconds(elapsedRealSeconds, capSeconds)
  // A malformed or mismatched receipt must not turn into extra free progress.
  if (!Number.isSafeInteger(full) || full < 0 || !Number.isSafeInteger(granted) || granted < 0 || granted > full) return 0
  return full - granted
}

export const createOfflinePolicy = getAchievementEffect => {
  // Capture the policy before a real absence is simulated. It cannot change halfway through
  // replay, even if that very absence earns Googol or Hibernate. Trials keep the base policy.
  const getOfflineProgressPolicy = (state = {}) => ({
    speedMultiplier: getAchievementEffect(state ?? {}, 'sleepSpeed'),
    fullSpeedThresholdSeconds: getAchievementEffect(state ?? {}, 'sleepFullSpeed'),
  })
  // A session-local receipt of the exact credited time, cap and policy. This same
  // value drives the simulation and the offered top-up, not the player's later save.
  const getOfflineProgressPlan = (elapsedRealSeconds, state) => {
    const capSeconds = getMaxOfflineSeconds(state)
    const policy = getOfflineProgressPolicy(state)
    return Object.freeze({
      elapsedRealSeconds,
      capSeconds,
      effectiveSeconds: getOfflineEffectiveSeconds(elapsedRealSeconds, capSeconds, policy),
      fullSpeedThresholdSeconds: policy.fullSpeedThresholdSeconds,
      speedMultiplier: policy.speedMultiplier,
    })
  }
  return { getOfflineProgressPolicy, getOfflineProgressPlan }
}
