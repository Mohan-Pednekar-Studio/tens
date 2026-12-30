import {
  getActiveChallenge, getComputeBoostLanes, getComputeBoostTierDurationSeconds,
  getEffectiveLastTier, getLifetimePurges, getOverclockRequirement, getPurgeGoalBits,
  getPurgePercent, getVisibleStoragePoolCount, getRunningUpgradeDraw,
  getDiskSize, getDiskProvisionPassesCollected, getDiskProvisionPassesRequired,
  isProvisionDiskAvailable, isDiskLadderExhaustedForActivePools, isLowerDiskSizePending, formatDiskSize,
  isProductionFrozen, isTierUnlocked,
} from 'game/engine'
import { MONEY_ID } from 'game/layers'
import { DAILY_FORMATS, getRunProgress, isDailyRunPaused, isTrackedRunOver } from 'game/dailyChallenges'
import { formatChallengeTime } from 'game/challengeUi'
import { getProgressionMission } from 'game/missions'
import { getLakeAction, hasScaleUpAvailable } from 'game/navAttention'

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
      const duration = getComputeBoostTierDurationSeconds(lane.type, tier, state)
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
    if (hasScaleUpAvailable(state)) {
      return item('scale-up', 'game', 'arrow.up.right.circle.fill', '↗', 'Scale Up', 'Ready', 1)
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

  // A background Foundry build/upgrade is meaningful only while it is really
  // running or queued and the Foundry is not already shown in either pane.
  if (!factory && canOpen('foundry') && !isProductionFrozen(state)) {
    const build = state.intro.diskBuild
    if (build && Number.isFinite(build.size) && build.size > 0 &&
        Number.isFinite(build.remainingSeconds) && build.remainingSeconds > 0 &&
        Number.isFinite(build.totalSeconds) && build.totalSeconds >= build.remainingSeconds) {
      return item(`disk-build:${build.size}:${state.intro.disksBuiltTotal?.[build.size] ?? 0}`,
        'foundry', 'externaldrive.fill', '▤', `Building ${formatDiskSize(build.size)} Disk`,
        `${Math.ceil(build.remainingSeconds)}s left`, 1 - build.remainingSeconds / build.totalSeconds)
    }
    if (state.intro.diskBuildQueued && !build && !isDiskLadderExhaustedForActivePools(state) &&
        !isLowerDiskSizePending(state) && isProvisionDiskAvailable(state)) {
      const size = getDiskSize(state)
      const required = getDiskProvisionPassesRequired(state, size)
      const progress = bounded(getDiskProvisionPassesCollected(state, size) / required)
      if (required > 0 && progress < 1) {
        return item(`disk-funding:${size}:${state.intro.disksBuiltTotal?.[size] ?? 0}`,
          'foundry', 'externaldrive.fill', '▤', `Building ${formatDiskSize(size)} Disk`,
          progress > 0 ? `${Math.min(99, Math.floor(progress * 100))}%` : 'Queued', progress)
      }
    }
    const upgrade = getRunningUpgradeDraw(state.intro, state)
    if (upgrade && Number.isFinite(upgrade.cost) && upgrade.cost > 0 &&
        Number.isFinite(upgrade.progress) && upgrade.progress < upgrade.cost) {
      const progress = bounded(upgrade.progress / upgrade.cost)
      return item(`stream-upgrade:${upgrade.kind}:${upgrade.cost}`, 'foundry', 'waveform.path', '∿',
        upgrade.kind === 'speed' ? 'Bitrate upgrade' : 'Capacity upgrade',
        `${Math.min(99, Math.floor(progress * 100))}%`, progress)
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
