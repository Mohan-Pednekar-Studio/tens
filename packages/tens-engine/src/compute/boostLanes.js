import { COMPUTE_BOOST_PRESETS, DEFAULT_COMPUTE_BOOST_PRESET } from './boostRules.js'
import { COMPUTE_BOOST_TIER_FIELDS, COMPUTE_MERGE_BOUNDARIES } from './mergeRules.js'
import { isComputeEntityAutoMergeUnlocked } from './mergeTransitions.js'

// Highest Power tier (1-based) whose merge is automated, 0 when none.
export const getHighestAutomatedComputeTier = state => {
  for (let tierIndex = COMPUTE_BOOST_TIER_FIELDS.length; tierIndex >= 1; tierIndex--) {
    if (isComputeEntityAutoMergeUnlocked(state, tierIndex)) return tierIndex
  }
  return 0
}

// --- Compute Boosts --- each preset (Turbo ×20 / Balanced ×5 / Eco ×2) is its own multiplier LANE.
// Lanes of DIFFERENT multipliers run in PARALLEL and their multipliers ADD UP on whatever they cover.
// Boosts of the SAME multiplier QUEUE inside their lane: the running head (queue[0]) finishes first and
// is never preempted; the waiting ones run afterwards in descending strength (funding tier = how many
// Factory tiers it covers), each for its full duration. A boost's multiplier and duration are the
// preset's own whichever compute-ladder tier (1 = Core … 10 = Megacomputer) funds it; the funding
// tier only sets BREADTH (the first `tierIndex` Factory tiers / Storage pools).
// State: intro.computeBoosts = { [boostType]: { queue: [tierIndex, …], remainingSeconds } } —
// remainingSeconds is the running head's countdown; an absent lane is inactive. Saves from before
// lanes carried computeBoostType/TierIndex/Stacks/RemainingSeconds; getComputeBoostLanes reads those
// as one lane and the next write replaces them.
export const isValidComputeBoostTier = tierIndex => Number.isInteger(tierIndex) && tierIndex >= 1 && tierIndex <= COMPUTE_BOOST_TIER_FIELDS.length

export const getComputeBoostTierField = tierIndex =>
  isValidComputeBoostTier(tierIndex) ? COMPUTE_BOOST_TIER_FIELDS[tierIndex - 1] : null

const getLegacyComputeBoostLane = intro => {
  const type = intro?.computeBoostType ?? null
  if (!type || !COMPUTE_BOOST_PRESETS[type]) return null
  const rawTier = intro.computeBoostTierIndex ?? 1
  const tierIndex = isValidComputeBoostTier(rawTier) ? rawTier : 1
  const duration = COMPUTE_BOOST_PRESETS[type].durationSeconds
  const remaining = intro.computeBoostRemainingSeconds ?? 0
  // The old pooled timer held every stack's duration at once.
  const stacks = Math.max(1, Math.min(intro.computeBoostStacks ?? 1, Math.ceil(remaining / duration)))
  return { type, queue: Array(stacks).fill(tierIndex), remainingSeconds: remaining - (stacks - 1) * duration }
}

// Active lanes in COMPUTE_BOOST_PRESETS order: [{ type, queue, remainingSeconds }].
export const getComputeBoostLanes = intro => {
  const stored = intro?.computeBoosts ?? {}
  const legacy = getLegacyComputeBoostLane(intro)
  const lanes = []
  for (const type of Object.keys(COMPUTE_BOOST_PRESETS)) {
    const lane = stored[type]
    if (Array.isArray(lane?.queue) && lane.queue.length > 0) {
      lanes.push({ type, queue: lane.queue, remainingSeconds: lane.remainingSeconds ?? 0 })
    } else if (legacy?.type === type) {
      lanes.push(legacy)
    }
  }
  return lanes
}

export const getComputeBoostLane = (intro, boostType) =>
  getComputeBoostLanes(intro).find(lane => lane.type === boostType) ?? null

export const writeComputeBoostLanes = (state, lanes) => {
  const computeBoosts = {}
  for (const lane of lanes) {
    if (lane.queue.length > 0) computeBoosts[lane.type] = { queue: lane.queue, remainingSeconds: lane.remainingSeconds }
  }
  // eslint-disable-next-line no-unused-vars
  const { computeBoostType, computeBoostTierIndex, computeBoostStacks, computeBoostRemainingSeconds, ...introRest } = state.intro
  return { ...state, intro: { ...introRest, computeBoosts } }
}

// Broadest running boost's coverage (Factory tiers / pools 1..N), 0 while none runs.
export const getComputeBoostCoveredTierCount = intro =>
  getComputeBoostLanes(intro).reduce((max, lane) => Math.max(max, lane.queue[0]), 0)

// Queued (not yet started) boosts in a lane — Pop refunds them; 0 for an inactive lane.
export const getUnusedComputeBoostStacks = (state, boostType) =>
  Math.max(0, (getComputeBoostLane(state.intro, boostType)?.queue.length ?? 0) - 1)

export const canReclaimComputeBoost = (state, boostType) => getUnusedComputeBoostStacks(state, boostType) > 0

// Pop: refunds the weakest queued boost of the lane (uncapped — the token was the player's before it
// was spent). Same-reference no-op when nothing is queued.
export const reclaimComputeBoost = boostType => state => {
  if (!canReclaimComputeBoost(state, boostType)) return state
  const lanes = getComputeBoostLanes(state.intro)
  const lane = lanes.find(l => l.type === boostType)
  const tierIndex = lane.queue[lane.queue.length - 1]
  const field = getComputeBoostTierField(tierIndex)
  const next = writeComputeBoostLanes(state, lanes.map(l => (l === lane ? { ...l, queue: l.queue.slice(0, -1) } : l)))
  return { ...next, intro: { ...next.intro, [field]: (state.intro[field] ?? 0) + 1 } }
}

// Forfeit cancels a lane's RUNNING boost with no refund; only once nothing is queued behind it
// (Pop first), so it can never discard tokens outright. UI must confirm.
export const canForfeitComputeBoost = (state, boostType) => {
  const lane = getComputeBoostLane(state.intro, boostType)
  return Boolean(lane) && lane.queue.length === 1
}

export const forfeitComputeBoost = boostType => state => {
  if (!canForfeitComputeBoost(state, boostType)) return state
  return writeComputeBoostLanes(state, getComputeBoostLanes(state.intro).filter(l => l.type !== boostType))
}

// True while any reserve-merge countdown is still running (Core→Node … Supercomputer→Megacomputer).
export const isAnyComputeMergeInFlight = state =>
  COMPUTE_MERGE_BOUNDARIES.some(boundary => (state.intro?.[boundary.timerField] ?? 0) > 0)

// Toggles the login Auto Boost on/off (a plain preference, always allowed). Same-reference no-op if unchanged.
export const setComputeAutoBoostEnabled = enabled => state => {
  if ((state.intro?.computeAutoBoostEnabled ?? true) === !!enabled) return state
  return { ...state, intro: { ...state.intro, computeAutoBoostEnabled: !!enabled } }
}

// The shared preference is used only for automatic spending. An explicit
// manual Turbo, Balanced, or Eco activation is never overridden.
export const getDefaultComputeBoostType = state => {
  const type = state.intro?.computeDefaultBoostType
  return Object.hasOwn(COMPUTE_BOOST_PRESETS, type) ? type : DEFAULT_COMPUTE_BOOST_PRESET
}

export const setDefaultComputeBoostType = boostType => state => {
  if (!Object.hasOwn(COMPUTE_BOOST_PRESETS, boostType) || state.intro?.computeDefaultBoostType === boostType) return state
  return { ...state, intro: { ...state.intro, computeDefaultBoostType: boostType } }
}
