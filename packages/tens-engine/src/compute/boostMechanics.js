import { COMPUTE_BOOST_PRESETS, COMPUTE_BOOST_MAX_STACKS } from './boostRules.js'
import { COMPUTE_BOOST_TIER_FIELDS } from './mergeRules.js'
import { isComputeEntityAutoMergeUnlocked } from './mergeTransitions.js'
import { getHighestAutomatedComputeTier, isValidComputeBoostTier, getComputeBoostTierField, getComputeBoostLanes, getComputeBoostLane, writeComputeBoostLanes, getDefaultComputeBoostType } from './boostLanes.js'

export const createComputeBoostMechanics = getAchievementEffect => {
  const getComputeBoostTierMultiplier = (boostType, tierIndex, state) => {
    const preset = COMPUTE_BOOST_PRESETS[boostType]
    if (!preset || !isValidComputeBoostTier(tierIndex)) return 0
    return preset.multiplier * getAchievementEffect(state, boostType === 'burst' ? 'boostTurboPower' : 'boostBalancedEcoPower')
  }

  const getComputeBoostTierDurationSeconds = (boostType, tierIndex, state) => {
    const preset = COMPUTE_BOOST_PRESETS[boostType]
    if (!preset || !isValidComputeBoostTier(tierIndex)) return 0
    return Math.round(preset.durationSeconds * getAchievementEffect(state, 'boostDuration'))
  }

  const getComputeBoostPoolBonusPercent = (boostType, state) =>
    Math.round((COMPUTE_BOOST_PRESETS[boostType]?.poolBonusPercent ?? 0) * getAchievementEffect(state, 'boostPoolBonus'))

  const getComputeBoostMaxStacks = state =>
    COMPUTE_BOOST_MAX_STACKS * getAchievementEffect(state, 'boostStackCapacity')

  // Production multiplier for Memory / the Data Stream: every running lane's multiplier summed, 1 while none runs.
  const getComputeBoostMultiplier = (intro, state) =>
    getComputeBoostLanes(intro).reduce((sum, lane) => sum + getComputeBoostTierMultiplier(lane.type, lane.queue[0], state), 0) || 1

  // Production multiplier for Factory tier `tierNumber` (1-based): the multipliers of every running lane
  // whose head covers it, summed; 1 when none does.
  const getFactoryTierBoostMultiplier = (intro, tierNumber, state) =>
    getComputeBoostLanes(intro).reduce(
      (sum, lane) => sum + (lane.queue[0] >= tierNumber ? getComputeBoostTierMultiplier(lane.type, lane.queue[0], state) : 0),
      0,
    ) || 1

  // Fill-speed multiplier for one Storage pool's buffer (pool N ↔ Factory tier N): 1 + the summed
  // `poolBonusPercent` (+200% / +50% / +10%) of every running lane covering it.
  const getComputeBoostPoolMultiplier = (intro, poolIndex, state) =>
    1 + getComputeBoostLanes(intro).reduce(
      (sum, lane) => sum + (lane.queue[0] >= poolIndex ? getComputeBoostPoolBonusPercent(lane.type, state) : 0),
      0,
    ) / 100

  // Spend 1 token of tier `tierIndex` to start/queue a `boostType` boost: a valid preset+tier, a token
  // held, and room in the lane (COMPUTE_BOOST_MAX_STACKS). Enforced by activateComputeBoost itself.
  const canActivateComputeBoost = (state, boostType, tierIndex) => {
    if (!COMPUTE_BOOST_PRESETS[boostType]) return false
    const field = getComputeBoostTierField(tierIndex)
    if (!field) return false
    if ((getComputeBoostLane(state.intro, boostType)?.queue.length ?? 0) >= getComputeBoostMaxStacks(state)) return false
    return (state.intro[field] ?? 0) >= 1
  }

  // Boosts are no longer arbitrated against Disk Fill / Provision Disk: they live on their own Power screen,
  // where a Foundry-side blocker is invisible, so a held token always activates.
  const isComputeBoostTurnAvailable = (state, boostType, tierIndex) =>
    canActivateComputeBoost(state, boostType, tierIndex)

  // Stack = queue one more boost of the lane's running head tier.
  const canStackComputeBoost = (state, boostType) => {
    const lane = getComputeBoostLane(state.intro, boostType)
    return Boolean(lane) && canActivateComputeBoost(state, boostType, lane.queue[0])
  }

  const isStackComputeBoostTurnAvailable = (state, boostType) =>
    canStackComputeBoost(state, boostType)

  // Whether any Compute Boost action currently has its turn.
  const isComputeUpgradeTurnAvailable = state =>
    COMPUTE_BOOST_TIER_FIELDS.some((field, index) =>
      Object.keys(COMPUTE_BOOST_PRESETS).some(boostType => isComputeBoostTurnAvailable(state, boostType, index + 1))
    )

  // Starts a `boostType` boost funded by `tierIndex` — or queues it behind that lane's running one, in
  // descending strength order after the head. A running head is never preempted. Same-reference no-op
  // without its turn.
  const activateComputeBoostCore = (boostType, tierIndex) => state => {
    if (!isComputeBoostTurnAvailable(state, boostType, tierIndex)) return state

    const field = getComputeBoostTierField(tierIndex)
    const lanes = getComputeBoostLanes(state.intro)
    const lane = lanes.find(l => l.type === boostType)
    let nextLane
    if (lane) {
      const queue = lane.queue.slice()
      let at = queue.length
      while (at > 1 && queue[at - 1] < tierIndex) at -= 1
      queue.splice(at, 0, tierIndex)
      nextLane = { ...lane, queue }
    } else {
      nextLane = { type: boostType, queue: [tierIndex], remainingSeconds: getComputeBoostTierDurationSeconds(boostType, tierIndex, state) }
    }
    const next = writeComputeBoostLanes(state, [...lanes.filter(l => l !== lane), nextLane])
    return { ...next, intro: { ...next.intro, [field]: (state.intro[field] ?? 0) - 1 } }
  }

  // Counts every lane's running head down each tick (frozen or not); a finished head hands over to the
  // next queued boost (carrying any overshoot), and an empty lane clears. Same-reference no-op while idle.
  const tickComputeBoost = elapsedSeconds => state => {
    const lanes = getComputeBoostLanes(state.intro)
    if (lanes.length === 0) return state

    const nextLanes = []
    for (const lane of lanes) {
      let queue = lane.queue
      let remaining = lane.remainingSeconds - elapsedSeconds
      while (remaining <= 0 && queue.length > 0) {
        queue = queue.slice(1)
        if (queue.length === 0) break
        remaining += getComputeBoostTierDurationSeconds(lane.type, queue[0], state)
      }
      if (queue.length > 0) nextLanes.push({ type: lane.type, queue, remainingSeconds: remaining })
    }
    return writeComputeBoostLanes(state, nextLanes)
  }

  // Auto Boost runs at login (applyLoginAutoBoost): every time the game is opened or brought back from the
  // background, if no Boost lane is running, one token of the highest automated Power tier that holds one
  // uses the shared default preset (Eco unless the player changed it). Same-reference no-op
  // when Auto Boost is paused, any Boost is already running, or no automated tier has a token.
  const getLoginAutoBoostTier = state => {
    for (let tierIndex = getHighestAutomatedComputeTier(state); tierIndex >= 1; tierIndex--) {
      if (isComputeEntityAutoMergeUnlocked(state, tierIndex) &&
        isComputeBoostTurnAvailable(state, getDefaultComputeBoostType(state), tierIndex)) return tierIndex
    }
    return 0
  }
  return { getComputeBoostTierMultiplier, getComputeBoostTierDurationSeconds, getComputeBoostPoolBonusPercent, getComputeBoostMaxStacks, getComputeBoostMultiplier, getFactoryTierBoostMultiplier, getComputeBoostPoolMultiplier, canActivateComputeBoost, isComputeBoostTurnAvailable, canStackComputeBoost, isStackComputeBoostTurnAvailable, isComputeUpgradeTurnAvailable, tickComputeBoost, getLoginAutoBoostTier, activateComputeBoostCore }
}
