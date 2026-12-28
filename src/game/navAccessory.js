import {
  getActiveChallenge, getComputeBoostLanes, getComputeBoostTierDurationSeconds,
  getEffectiveLastTier, getLifetimePurges, getOverclockRequirement, getPurgeGoalBits,
  getPurgePercent, getVisibleStoragePoolCount,
  isProductionFrozen, isTierUnlocked,
} from 'game/engine'
import { MONEY_ID } from 'game/layers'
import { DAILY_FORMATS, getRunProgress, isDailyRunPaused, isTrackedRunOver } from 'game/dailyChallenges'
import { formatChallengeTime } from 'game/challengeUi'
import { getProgressionMission } from 'game/missions'
import { getLakeAction } from 'game/navAttention'

const bounded = value => Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0))
const item = (id, page, symbol, icon, label, detail, progress, extra = {}) => ({
  id, page, symbol, icon, label, detail, progress: Math.round(bounded(progress) * 100) / 100, ...extra,
})

/** A single read-only cue from the currently loaded game. Never starts, buys, or claims anything. */
export const getNavAccessory = (state, { available, primary, secondary, blocked = false, nowMs = Date.now() }) => {
  if (blocked || !state?.intro?.mainGameUnlocked || primary === 'dev' || primary === 'minute') return null
  const visible = new Set([primary, secondary])
  const canOpen = page => available.has(page) && !visible.has(page)
  const factory = getActiveChallenge(state)
  const purgePercent = () => Math.min(state.resources[MONEY_ID] >= getPurgeGoalBits(state) ? 100 : 99, getPurgePercent(state.resources[MONEY_ID], getPurgeGoalBits(state)))
  if (factory && canOpen('game') && !visible.has('challenges')) {
    const progress = purgePercent()
    return item(`challenge:${factory.id}`, 'game', 'flag.checkered', '⚑', `${factory.id} · ${factory.codename}`, `${progress}%`, progress / 100)
  }

  if (canOpen('arena')) {
    // Fixed cadence order prioritizes the shorter, more hands-on active Sprint.
    for (const format of DAILY_FORMATS) {
      const run = state.daily?.runs?.[format.id]
      if (!run || isTrackedRunOver(run)) continue
      const remaining = run.def.limitSeconds - run.simSeconds
      if (!(remaining > 0)) continue
      const paused = isDailyRunPaused(run, format.id, nowMs)
      return item(`sprint:${format.id}:${run.startedAt}`, 'arena', 'timer', '◷', `${format.cadenceLabel} Sprint`,
        paused ? 'Paused' : `${formatChallengeTime(Math.ceil(remaining))} left`, getRunProgress(run), { sprintFormat: format.id })
    }
  }

  // Both Factory and Foundry already show running boost strips, including pool-specific Power cards.
  if (canOpen('boosters') && !visible.has('game') && !visible.has('foundry') && !isProductionFrozen(state)) {
    const lanes = getComputeBoostLanes(state.intro).filter(lane => lane.remainingSeconds > 0)
    const lane = lanes.sort((a, b) => a.remainingSeconds - b.remainingSeconds)[0]
    if (lane) {
      const tier = lane.queue[0]
      const duration = getComputeBoostTierDurationSeconds(lane.type, tier)
      return item(`boost:${lane.type}:${tier}`, 'boosters', 'bolt.fill', '⚡', lanes.length > 1 ? `Power · ${lanes.length} boosts` : 'Power Boost',
        `${formatChallengeTime(Math.ceil(lane.remainingSeconds))} left`, lane.remainingSeconds / duration, { boostTierIndex: tier })
    }
  }

  if (!factory && canOpen('game')) {
    const mission = getProgressionMission(state)
    const hasPurged = getLifetimePurges(state) > 0 || state.era?.count > 0
    const manualPurge = state.autoPurge == null || state.autoPurgeEnabled === false
    const purgeProgress = purgePercent()
    // Honor the first-run spoiler gate. Subsequent runs only advertise a meaningful near-term milestone.
    if (manualPurge && (mission?.id === 'googol' || mission?.id === 'firstPurge' || (hasPurged && purgeProgress >= 90))) {
      return item('purge', 'game', 'arrow.trianglehead.clockwise.rotate.90', '↻', hasPurged || isProductionFrozen(state) ? 'Purge' : 'Googol',
        isProductionFrozen(state) || state.resources[MONEY_ID] >= getPurgeGoalBits(state) ? 'Ready' : `${purgeProgress}%`, purgeProgress / 100)
    }
    const manualOverclock = !state.autoOverclock || state.autoOverclockEnabled === false
    const tier = getEffectiveLastTier(state)
    if (manualOverclock && !isProductionFrozen(state) && isTierUnlocked(state)(tier)) {
      const target = getOverclockRequirement(state)
      const done = Math.max(0, (state.purchaseLevels?.[tier.id] ?? 1) - 1)
      if (target > 0 && done >= Math.ceil(target / 2)) {
        return item('overclock', 'game', 'speedometer', '◴', 'Overclock', done >= target ? 'Ready' : `${done}/${target}`, done / target)
      }
    }
  }

  // Existing actual actions only: Sprint rewards reconcile automatically, not by a claim button;
  // no failed-disk replacement action exists in this version. A ready real pool flush qualifies.
  if (!factory && canOpen('foundry')) {
    for (let tier = 1; tier <= getVisibleStoragePoolCount(state); tier++) {
      if (getLakeAction(state, tier)?.kind === 'flush') return item(`flush:${tier}`, 'foundry', 'externaldrive.fill', '▤', 'Flush Pool', 'Ready', 1)
    }
  }
  return null
}
