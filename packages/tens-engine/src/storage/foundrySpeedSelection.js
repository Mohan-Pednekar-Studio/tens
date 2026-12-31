import { getStoragePoolCount, getPoolCapacityUnlockThresholdBits } from './foundryCapacity.js'

export const getFoundrySpeedMaximum = intro => {
  let count = 1
  for (let poolIndex = 2; poolIndex <= getStoragePoolCount(); poolIndex += 1) {
    if ((intro?.capacity ?? 0) < getPoolCapacityUnlockThresholdBits(poolIndex)) break
    count = poolIndex
  }
  return count
}

// A saved maximum is represented by null. A concrete selection survives temporary
// capacity loss during Reformat/Reboot and is clamped until its pool comes online again.
export const getFoundrySpeed = (intro, maximum = getFoundrySpeedMaximum(intro)) =>
  Number.isFinite(intro?.foundrySpeedSelection)
    ? Math.min(maximum, Math.max(1, intro.foundrySpeedSelection))
    : maximum

export const getPoolFoundrySpeedOverride = (intro, poolIndex) => {
  const speed = intro?.poolFoundrySpeedSelections?.[poolIndex]
  return Number.isInteger(speed) && speed >= 1 && speed <= getStoragePoolCount() ? speed : null
}

export const getPoolFoundrySpeed = (intro, poolIndex, maximum = getFoundrySpeedMaximum(intro)) => {
  const override = getPoolFoundrySpeedOverride(intro, poolIndex)
  return override === null ? getFoundrySpeed(intro, maximum) : Math.min(maximum, override)
}

const FOUNDRY_SPEED_COOLDOWNS = [
  ['foundryHandoff', 60],
  ['foundrySlowWins', 600],
  ['foundrySprint', 3600],
]

// Explicit earned-state callback and caller-supplied time; no reads of a clock or storage.
export const createFoundrySpeedCooldown = (isAchievementEarned) => {
  const getFoundrySpeedCooldownSeconds = state =>
    FOUNDRY_SPEED_COOLDOWNS.find(([id]) => isAchievementEarned(state, id))?.[1] ?? 36000

  const getFoundrySpeedRemainingSeconds = (state, nowMs) => {
    const saved = state.intro?.foundrySpeedSavedAtMs
    if (!Number.isFinite(saved)) return 0
    const cooldown = getFoundrySpeedCooldownSeconds(state)
    return Math.min(cooldown, Math.max(0, cooldown - (nowMs - saved) / 1000))
  }

  return { getFoundrySpeedCooldownSeconds, getFoundrySpeedRemainingSeconds }
}
