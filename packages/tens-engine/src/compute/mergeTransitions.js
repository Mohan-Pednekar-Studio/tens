import { COMPUTE_ENTITY_CAP, COMPUTE_MERGE_RATIO, COMPUTE_MERGE_RESERVE_CAP, COMPUTE_CHARGE_TRANSFER_SECONDS, COMPUTE_ENTITY_AUTO_MERGE_CAP, COMPUTE_MERGE_BOUNDARIES, COMPUTE_BOOST_TIER_FIELDS } from './mergeRules.js'
import { TICK_ACCUMULATION_EPSILON } from '../numeric/engineCore.js'

// Whether tierIndex's own OUTBOUND merge boundary (tierIndex 1..9, Cores..Supercomputers — tier 10
// Megacomputer has none) has auto-merge unlocked — the gate for whether this tier's own effective
// cap is COMPUTE_ENTITY_CAP (10) or the extended COMPUTE_ENTITY_AUTO_MERGE_CAP (18, 10 primary + 8
// gradually-filled reserve — see layers.js).
export const isComputeEntityAutoMergeUnlocked = (state, tierIndex) => {
  const boundary = COMPUTE_MERGE_BOUNDARIES[tierIndex - 1]
  return Boolean(boundary) && (state.intro?.[boundary.autoFlagField] ?? false)
}

const getComputeEntityEffectiveCap = (state, tierIndex) =>
  isComputeEntityAutoMergeUnlocked(state, tierIndex) ? COMPUTE_ENTITY_AUTO_MERGE_CAP : COMPUTE_ENTITY_CAP

// Same effective cap, keyed by the entity's intro field (e.g. 'computeNodes') — what every merge's
// OUTPUT is capped at, so a lower-tier merge can fill the output tier's own reserve (10→18) once
// that output tier's outbound auto-merge is unlocked, instead of stalling the chain at 10.
export const getComputeFieldEffectiveCap = (state, field) =>
  getComputeEntityEffectiveCap(state, COMPUTE_BOOST_TIER_FIELDS.indexOf(field) + 1)

// Boosters pause once their own compute-ladder entity is already at its effective cap — COMPUTE_ENTITY_CAP
// (10) normally, or the extended COMPUTE_ENTITY_AUTO_MERGE_CAP (18) once that tier's own outbound
// merge boundary has auto-merge unlocked, since the "extra" 8 held past 10 there are the boundary's
// own gradually-filling reserve (see layers.js) — freeing back up only once the entity is spent
// back down (a merge, a Compute Boost activation or stack — forfeit/reclaim don't; forfeit never
// touches the field and reclaim refunds a token back onto it). An earlier version let buyBooster
// mint past this cap entirely, uncapped by anything but the lake's own escalating cost — see
// docs/DESIGN_HISTORY.md. Returns 0 for an out-of-range tierIndex (no matching field), same as "no room."
export const getComputeEntityFieldRoom = (state, tierIndex) => {
  const field = COMPUTE_BOOST_TIER_FIELDS[tierIndex - 1]
  if (!field) return 0
  return Math.max(0, getComputeEntityEffectiveCap(state, tierIndex) - (state.intro?.[field] ?? 0))
}

// How much of tierIndex's own held count sits in its outbound boundary's gradually-filling reserve
// (0..COMPUTE_MERGE_RESERVE_CAP) — everything past the primary COMPUTE_ENTITY_CAP (10) slots, i.e.
// `held - COMPUTE_ENTITY_CAP` clamped to the reserve's own width. While a merge is actively in
// flight (that boundary's own timer > 0), the reserve reads as fully committed (COMPUTE_MERGE_RESERVE_CAP)
// regardless of the live held count, which by then has already dropped back toward 10 and may be
// accumulating the NEXT batch — the in-flight reserve and "next batch already forming" are
// different things, and only the timer distinguishes them (ComputePage's own countdown display).
// Returns 0 wherever auto-merge isn't unlocked for this tier (no reserve concept applies yet).
export const getComputeReserveHeld = (state, tierIndex) => {
  if (!isComputeEntityAutoMergeUnlocked(state, tierIndex)) return 0
  const boundary = COMPUTE_MERGE_BOUNDARIES[tierIndex - 1]
  if ((state.intro?.[boundary.timerField] ?? 0) > 0) return COMPUTE_MERGE_RESERVE_CAP
  const field = COMPUTE_BOOST_TIER_FIELDS[tierIndex - 1]
  const held = state.intro?.[field] ?? 0
  // The bottom row = units held past the primary 10, plus any moved down so far by a manual Charge.
  return Math.min(COMPUTE_MERGE_RESERVE_CAP, Math.max(0, held - COMPUTE_ENTITY_CAP) + getComputeChargeTransfers(state, tierIndex - 1))
}

// --- Manual Charge (#1033) ---------------------------------------------------------------
// seconds elapsed on a boundary's Charge, or null when idle.
export const getComputeChargeSeconds = (state, boundaryIndex) => {
  const seconds = state.intro?.computeChargeSeconds?.[boundaryIndex]
  return Number.isFinite(seconds) && seconds >= 0 ? seconds : null
}
export const isComputeCharging = (state, boundaryIndex) => getComputeChargeSeconds(state, boundaryIndex) !== null
// Units already moved from the top row to the bottom row by this boundary's Charge (one per COMPUTE_CHARGE_TRANSFER_SECONDS).
export const getComputeChargeTransfers = (state, boundaryIndex) => {
  const seconds = getComputeChargeSeconds(state, boundaryIndex)
  return seconds === null ? 0 : Math.floor(seconds / COMPUTE_CHARGE_TRANSFER_SECONDS + TICK_ACCUMULATION_EPSILON)
}
// Legacy post-unlock manual action entry points: Auto-charge owns the boundary entirely now,
// regardless of the global pause switch. Pre-unlock Charger construction still uses mergeComputeEntities.
export const isComputeChargeAvailable = () => false
export const startComputeCharge = () => state => state

// Finish a manual Charge already in flight in an older save rather than discarding it. No new
// manual Charges can start. Since inputs aren't committed until completion, cancel if input is
// insufficient or output has filled meanwhile.
export const tickComputeCharges = elapsedSeconds => state => {
  const charges = state.intro?.computeChargeSeconds
  const keys = charges ? Object.keys(charges) : []
  if (keys.length === 0) return state
  const nextCharges = { ...charges }
  let intro = { ...state.intro }
  for (const key of keys) {
    const boundaryIndex = Number(key)
    const boundary = COMPUTE_MERGE_BOUNDARIES[boundaryIndex]
    const seconds = getComputeChargeSeconds(state, boundaryIndex)
    const input = boundary ? (intro[boundary.inputField] ?? 0) : 0
    if (!boundary || seconds === null || input < COMPUTE_MERGE_RATIO) { delete nextCharges[key]; continue }
    // An output that filled up mid-charge cancels it right away (units untouched).
    if ((intro[boundary.outputField] ?? 0) >= getComputeFieldEffectiveCap({ ...state, intro }, boundary.outputField)) { delete nextCharges[key]; continue }
    const nextSeconds = seconds + elapsedSeconds
    const natural = Math.max(0, input - COMPUTE_ENTITY_CAP)
    if (natural + Math.floor(nextSeconds / COMPUTE_CHARGE_TRANSFER_SECONDS + TICK_ACCUMULATION_EPSILON) < COMPUTE_MERGE_RESERVE_CAP) {
      nextCharges[key] = nextSeconds
      continue
    }
    delete nextCharges[key]
    const output = intro[boundary.outputField] ?? 0
    const cap = getComputeFieldEffectiveCap({ ...state, intro }, boundary.outputField)
    if (output >= cap) continue
    intro = { ...intro, [boundary.inputField]: input - COMPUTE_MERGE_RATIO, [boundary.outputField]: Math.max(output, Math.min(output + 1, cap)) }
  }
  return { ...state, intro: { ...intro, computeChargeSeconds: nextCharges } }
}

// Shared shape for the 9-boundary Core → Node → Cluster → Network → Grid → Fabric → Cloud →
// Datacenter → Supercomputer → Megacomputer merge chain below (see ComputePage and issues
// #280/#321) — before that boundary's own auto-merge is unlocked (autoFlagField below), this is
// the ONLY way that boundary's tokens ever move: an explicit player click, converting every
// complete group of COMPUTE_MERGE_RATIO (8) of the input entity into 1 of the output entity in a
// single, instant call, capped at whatever room remains under the output's effective cap
// (getComputeFieldEffectiveCap — 18 once the output's own auto-merge is unlocked) —
// the same "batch, but cap-bounded, surplus left unconverted" shape every tick-based conversion in
// this file uses. A same-reference no-op below one full group of 8 of the input, once the output
// is already at cap, OR — the key change from issue #321 — once autoFlagField has ever flipped
// true: merging that boundary then moves to the auto-merge slots below (timed automatic merge via
// startComputeMergeReserve/tickComputeMergeReserveTimer), and this pre-unlock path retires
// permanently for it (an engine-level guard, not just a UI one — see "Security notes" in
// CLAUDE.md).
// Charges made at a boundary toward its Charger (Auto-charge), 0..COMPUTE_ENTITY_CAP (#1141 follow-up):
// before a boundary is automated, its first COMPUTE_ENTITY_CAP manual 8→1 charges build the Charger
// instead of producing an output unit; at COMPUTE_ENTITY_CAP the Charger unlocks automatically, with no
// sacrifice. Stored per auto flag in intro.chargerUnlockProgress; permanent like the flags themselves.
export const getChargerUnlockProgress = (state, autoFlagField) => {
  const raw = Number(state.intro?.chargerUnlockProgress?.[autoFlagField] ?? 0)
  return Number.isFinite(raw) ? Math.max(0, Math.min(COMPUTE_ENTITY_CAP, Math.floor(raw))) : 0
}

const mergeComputeEntities = (inputField, outputField, autoFlagField) => state => {
  if (state.intro?.[autoFlagField]) return state
  const input = state.intro?.[inputField] ?? 0
  // Charges go into the Charger first: no output room needed, and the merge stops at the unlock.
  const progress = getChargerUnlockProgress(state, autoFlagField)
  const chargerMerges = Math.min(COMPUTE_ENTITY_CAP - progress, Math.floor(input / COMPUTE_MERGE_RATIO))
  if (chargerMerges > 0) {
    const nextProgress = progress + chargerMerges
    return {
      ...state,
      intro: {
        ...state.intro,
        [inputField]: input - chargerMerges * COMPUTE_MERGE_RATIO,
        chargerUnlockProgress: { ...(state.intro?.chargerUnlockProgress ?? {}), [autoFlagField]: nextProgress },
        ...(nextProgress >= COMPUTE_ENTITY_CAP ? { [autoFlagField]: true } : {}),
      },
    }
  }
  const output = state.intro?.[outputField] ?? 0
  const roomForOutput = Math.max(0, getComputeFieldEffectiveCap(state, outputField) - output)
  const outputGained = Math.min(roomForOutput, Math.floor(input / COMPUTE_MERGE_RATIO))
  if (outputGained <= 0) return state

  return {
    ...state,
    intro: {
      ...state.intro,
      [inputField]: input - outputGained * COMPUTE_MERGE_RATIO,
      [outputField]: output + outputGained,
    },
  }
}

// 8 Compute Cores → 1 Compute Node. Player-triggered (ComputePage's own merge button) while
// auto-merge for this boundary isn't yet unlocked — the player decides whether to merge Cores
// upward or keep spending/holding them (see activateComputeBoost). Formerly always-automatic
// every tick (tickComputeNodeConversion, since removed — see issue #321); Core → Node is now just
// the first of the 9 uniformly-shaped merge boundaries below.
export const mergeComputeCoresIntoNode = mergeComputeEntities('computeCores', 'computeNodes', 'autoMergeCoresIntoNode')
// 8 Compute Nodes → 1 Compute Cluster. Same posture as mergeComputeCoresIntoNode above.
export const mergeComputeNodesIntoCluster = mergeComputeEntities('computeNodes', 'computeClusters', 'autoMergeNodesIntoCluster')
// 8 Compute Clusters → 1 Compute Network. Same posture as the merges above.
export const mergeComputeClustersIntoNetwork = mergeComputeEntities('computeClusters', 'computeNetworks', 'autoMergeClustersIntoNetwork')
// 8 Compute Networks → 1 Compute Grid. Same posture as the merges above.
export const mergeComputeNetworksIntoGrid = mergeComputeEntities('computeNetworks', 'computeGrids', 'autoMergeNetworksIntoGrid')
// 8 Compute Grids → 1 Compute Fabric. Same posture as the merges above.
export const mergeComputeGridsIntoFabric = mergeComputeEntities('computeGrids', 'computeFabrics', 'autoMergeGridsIntoFabric')
// 8 Compute Fabrics → 1 Compute Cloud. Same posture as the merges above.
export const mergeComputeFabricsIntoCloud = mergeComputeEntities('computeFabrics', 'computeClouds', 'autoMergeFabricsIntoCloud')
// 8 Compute Clouds → 1 Compute Datacenter. Same posture as the merges above.
export const mergeComputeCloudsIntoDatacenter = mergeComputeEntities('computeClouds', 'computeDatacenters', 'autoMergeCloudsIntoDatacenter')
// 8 Compute Datacenters → 1 Compute Supercomputer. Same posture as the merges above.
export const mergeComputeDatacentersIntoSupercomputer = mergeComputeEntities('computeDatacenters', 'computeSupercomputers', 'autoMergeDatacentersIntoSupercomputer')
// 8 Compute Supercomputers → 1 Compute Megacomputer — the top of the merge chain today (see issue
// #280's "Out of scope": nothing spends a Megacomputer yet). Same posture as the merges above.
export const mergeComputeSupercomputersIntoMegacomputer = mergeComputeEntities('computeSupercomputers', 'computeMegacomputers', 'autoMergeSupercomputersIntoMegacomputer')

// --- Compute auto-merge automation & reserve-merge timers --- see issues #316/#321/#377. Each of
// the 9 manual merges above can be permanently automated, one tier boundary at a time: its first
// COMPUTE_ENTITY_CAP (10) manual charges build the Charger (getChargerUnlockProgress / mergeComputeEntities)
// and the 10th flips the flag; the legacy route sacrifices exactly 10 of the OUTPUT entity instead — e.g.
// enableAutoMergeNodesIntoCluster spends 10 Clusters to flip autoMergeNodesIntoCluster on.
// Once enabled, the INPUT entity's own effective cap rises from COMPUTE_ENTITY_CAP to
// COMPUTE_ENTITY_AUTO_MERGE_CAP (18 — see getComputeEntityEffectiveCap/isComputeEntityAutoMergeUnlocked
// above and layers.js), and the AUTOMATIC merge at that boundary uses a timed RESERVE pool (see
// COMPUTE_MERGE_RESERVE_CAP / getComputeMergeDurationSeconds in layers.js / below).
// An automatic start moves COMPUTE_MERGE_RATIO (8) tokens out of the input
// entity, then counts down that boundary's duration (8 normal-disk fills of the input tier's own
// pool — snapshotted at start, then clamped down (never up) to the live duration each tick) before
// granting 1 of the output entity (cap-checked) and clearing the timer — at most one merge in
// flight per boundary at a time. Auto-triggers only once the input reaches the FULL extended cap
// (18, not just the primary 10), so automation only ever mops up an entity the player has let
// fill all the way past its primary slots.

// The auto-trigger (threshold COMPUTE_ENTITY_AUTO_MERGE_CAP, 18) — a same-reference no-op while
// auto-merge isn't unlocked for this boundary, a merge is already in flight (timerField > 0), input
// is below `threshold`, or output is already at its effective cap. Otherwise moves exactly
// COMPUTE_MERGE_RATIO out of the input entity and starts the timer at `durationSeconds`.
const startComputeMergeReserve = (inputField, outputField, autoFlagField, timerField, durationSeconds, threshold) => state => {
  if (!(state.intro?.[autoFlagField] ?? false)) return state
  if ((state.intro?.[timerField] ?? 0) > 0) return state
  if ((state.intro?.[inputField] ?? 0) < threshold) return state
  if ((state.intro?.[outputField] ?? 0) >= getComputeFieldEffectiveCap(state, outputField)) return state
  if (!(durationSeconds > 0)) return state
  return {
    ...state,
    intro: {
      ...state.intro,
      [inputField]: (state.intro?.[inputField] ?? 0) - COMPUTE_MERGE_RATIO,
      [timerField]: durationSeconds,
    },
  }
}

// Counts an in-flight reserve merge's remaining duration down by `elapsedSeconds`, frozen or not
// (same posture as every other Byte Foundry mechanic) — a same-reference no-op while no merge is
// in flight (timerField === 0). On completion (remaining <= 0), grants 1 of the output entity
// (capped at its effective cap, but never LOWERING a count that grew past that cap some other way
// in the meantime) and clears the timer back to 0, freeing the reserve for the next merge.
const tickComputeMergeReserveTimer = (elapsedSeconds, timerField, outputField) => state => {
  const remaining = state.intro?.[timerField] ?? 0
  if (remaining <= 0) return state

  const nextRemaining = remaining - elapsedSeconds
  if (nextRemaining > 0) {
    return { ...state, intro: { ...state.intro, [timerField]: nextRemaining } }
  }

  return {
    ...state,
    intro: {
      ...state.intro,
      [timerField]: 0,
      // Capped at the output's effective cap, but never LOWERED: the output may have grown past
      // its primary 10 into its own reserve (Boosters) while this merge was in flight.
      [outputField]: Math.max(
        state.intro?.[outputField] ?? 0,
        Math.min(getComputeFieldEffectiveCap(state, outputField), (state.intro?.[outputField] ?? 0) + 1),
      ),
    },
  }
}

// Combines one boundary's auto-trigger (threshold COMPUTE_ENTITY_AUTO_MERGE_CAP, 18 — the input
// entity's own extended cap once this boundary's auto-merge is unlocked, not just the primary 10)
// with its timer countdown — the single per-boundary function tickGame's own AUTO_MERGE_TICKERS
// pipeline calls every tick (see further down this file). Duration is read live from state at
// auto-start. An in-flight timer keeps its snapshot but is never allowed to exceed the current live
// duration: if the pool's Bandwidth grows mid-merge the remaining time shrinks to match, and a
// timer snapshotted under the old, much longer Core-earn ×10 chain (#755) is brought down on the
// first tick its pool has Bandwidth. It never lengthens. Applied every tick (not just on load) so a
// reload can't shorten a merge any more than simply waiting would.
export const createComputeMergeBoundaryTicker = getComputeMergeDurationSeconds => (elapsedSeconds, inputField, outputField, autoFlagField, timerField, boundaryIndex) => state => {
  const remaining = state.intro?.[timerField] ?? 0
  // Only compute the (Bandwidth-derived) duration when this boundary needs it — a timer to clamp or
  // an auto-start to evaluate — so idle boundaries stay cheap in long offline replays.
  const mayAutoStart = Boolean(state.intro?.[autoFlagField]) &&
    (state.computeAutoChargeEnabled ?? true) &&
    !isComputeCharging(state, boundaryIndex) &&
    (state.intro?.[inputField] ?? 0) >= COMPUTE_ENTITY_AUTO_MERGE_CAP
  if (!(remaining > 0) && !mayAutoStart) return state
  const durationSeconds = getComputeMergeDurationSeconds(state, boundaryIndex)
  const clamped = durationSeconds > 0 && remaining > durationSeconds
    ? { ...state, intro: { ...state.intro, [timerField]: durationSeconds } }
    : state
  const afterAutoStart = mayAutoStart
    ? startComputeMergeReserve(inputField, outputField, autoFlagField, timerField, durationSeconds, COMPUTE_ENTITY_AUTO_MERGE_CAP)(clamped)
    : clamped
  return tickComputeMergeReserveTimer(elapsedSeconds, timerField, outputField)(afterAutoStart)
}

// UI mirror of enableAutoMerge's own gate — whether sacrificing the output entity right now would
// actually unlock automation for this tier boundary.
const isAutoMergeUnlockAvailable = (state, outputField, autoFlagField) =>
  !(state.intro?.[autoFlagField] ?? false) && (state.intro?.[outputField] ?? 0) >= COMPUTE_ENTITY_CAP

// A same-reference no-op below isAutoMergeUnlockAvailable's own gate (already enabled, or fewer
// than COMPUTE_ENTITY_CAP of the output entity currently held). Sacrifices exactly
// COMPUTE_ENTITY_CAP (10) of the output entity — NOT the field's entire live count. The output
// entity can independently hold up to COMPUTE_ENTITY_AUTO_MERGE_CAP (18) once ITS OWN outbound
// boundary already has auto-merge unlocked (its gradually-filling reserve, see
// getComputeReserveHeld); zeroing the whole field here would silently destroy that reserve
// progress the instant a player unlocks the boundary BELOW it. Subtracting only the flat 10-unit
// cost leaves any such excess intact.
const enableAutoMerge = (outputField, autoFlagField) => state => {
  if (!isAutoMergeUnlockAvailable(state, outputField, autoFlagField)) return state
  return {
    ...state,
    intro: {
      ...state.intro,
      [outputField]: (state.intro?.[outputField] ?? 0) - COMPUTE_ENTITY_CAP,
      [autoFlagField]: true,
    },
  }
}

// Legacy post-unlock instant-merge entry points also retire. Keep them inert so stale controls
// cannot spend Cells, including while Auto-charge is paused.
const startRetiredManualMerge = state => state
export const isComputeMergeStartAvailableAtBoundary = () => false

// Legacy public names for each boundary, lowest first.
export const enableAutoMergeCoresIntoNode = enableAutoMerge('computeNodes', 'autoMergeCoresIntoNode')
export const isAutoMergeCoresIntoNodeUnlockAvailable = state => isAutoMergeUnlockAvailable(state, 'computeNodes', 'autoMergeCoresIntoNode')
export const startComputeCoresMerge = startRetiredManualMerge
export const isComputeCoresMergeStartAvailable = isComputeMergeStartAvailableAtBoundary
export const enableAutoMergeNodesIntoCluster = enableAutoMerge('computeClusters', 'autoMergeNodesIntoCluster')
export const isAutoMergeNodesIntoClusterUnlockAvailable = state => isAutoMergeUnlockAvailable(state, 'computeClusters', 'autoMergeNodesIntoCluster')
export const startComputeNodesMerge = startRetiredManualMerge
export const isComputeNodesMergeStartAvailable = isComputeMergeStartAvailableAtBoundary
export const enableAutoMergeClustersIntoNetwork = enableAutoMerge('computeNetworks', 'autoMergeClustersIntoNetwork')
export const isAutoMergeClustersIntoNetworkUnlockAvailable = state => isAutoMergeUnlockAvailable(state, 'computeNetworks', 'autoMergeClustersIntoNetwork')
export const startComputeClustersMerge = startRetiredManualMerge
export const isComputeClustersMergeStartAvailable = isComputeMergeStartAvailableAtBoundary
export const enableAutoMergeNetworksIntoGrid = enableAutoMerge('computeGrids', 'autoMergeNetworksIntoGrid')
export const isAutoMergeNetworksIntoGridUnlockAvailable = state => isAutoMergeUnlockAvailable(state, 'computeGrids', 'autoMergeNetworksIntoGrid')
export const startComputeNetworksMerge = startRetiredManualMerge
export const isComputeNetworksMergeStartAvailable = isComputeMergeStartAvailableAtBoundary
export const enableAutoMergeGridsIntoFabric = enableAutoMerge('computeFabrics', 'autoMergeGridsIntoFabric')
export const isAutoMergeGridsIntoFabricUnlockAvailable = state => isAutoMergeUnlockAvailable(state, 'computeFabrics', 'autoMergeGridsIntoFabric')
export const startComputeGridsMerge = startRetiredManualMerge
export const isComputeGridsMergeStartAvailable = isComputeMergeStartAvailableAtBoundary
export const enableAutoMergeFabricsIntoCloud = enableAutoMerge('computeClouds', 'autoMergeFabricsIntoCloud')
export const isAutoMergeFabricsIntoCloudUnlockAvailable = state => isAutoMergeUnlockAvailable(state, 'computeClouds', 'autoMergeFabricsIntoCloud')
export const startComputeFabricsMerge = startRetiredManualMerge
export const isComputeFabricsMergeStartAvailable = isComputeMergeStartAvailableAtBoundary
export const enableAutoMergeCloudsIntoDatacenter = enableAutoMerge('computeDatacenters', 'autoMergeCloudsIntoDatacenter')
export const isAutoMergeCloudsIntoDatacenterUnlockAvailable = state => isAutoMergeUnlockAvailable(state, 'computeDatacenters', 'autoMergeCloudsIntoDatacenter')
export const startComputeCloudsMerge = startRetiredManualMerge
export const isComputeCloudsMergeStartAvailable = isComputeMergeStartAvailableAtBoundary
export const enableAutoMergeDatacentersIntoSupercomputer = enableAutoMerge('computeSupercomputers', 'autoMergeDatacentersIntoSupercomputer')
export const isAutoMergeDatacentersIntoSupercomputerUnlockAvailable = state => isAutoMergeUnlockAvailable(state, 'computeSupercomputers', 'autoMergeDatacentersIntoSupercomputer')
export const startComputeDatacentersMerge = startRetiredManualMerge
export const isComputeDatacentersMergeStartAvailable = isComputeMergeStartAvailableAtBoundary
export const enableAutoMergeSupercomputersIntoMegacomputer = enableAutoMerge('computeMegacomputers', 'autoMergeSupercomputersIntoMegacomputer')
export const isAutoMergeSupercomputersIntoMegacomputerUnlockAvailable = state => isAutoMergeUnlockAvailable(state, 'computeMegacomputers', 'autoMergeSupercomputersIntoMegacomputer')
export const startComputeSupercomputersMerge = startRetiredManualMerge
export const isComputeSupercomputersMergeStartAvailable = isComputeMergeStartAvailableAtBoundary
