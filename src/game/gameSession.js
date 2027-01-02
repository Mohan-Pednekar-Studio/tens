import { getAvailableFactoryChallengeIds } from './challengeUi.js'
import { createInitialGameState, getOfflineProgressPlan, applyOfflineProgress, recordSleepAbsence, applyLoginAutoBoost, AUTOBUYER_UNIT_BATCH, latchComputeFlopsPageUnlocked } from './engine.js'
import { isAnyTrialAutoPauseOn, syncDailyViewing } from './dailyChallenges'
import { SPRINTS_ENABLED } from 'services/config'
import { discardIncompatibleActiveSaveIfNeeded, loadBuyUnitPreference, loadGameState, loadLastSaveTimestamp, loadSavesMeta, takeSleepBegan } from './storage'

// React-free session logic (initial load, offline catch-up, Sandbox catch-up) used by useIncrementalGame.

// Every purchase — manual Buy and autobuyer ticks alike — always batches up to the current
// level's cost-block boundary. The actual cap is applied dynamically inside the engine (see
// getTierBulkQuantity/getPurchaseBlockSize in engine.js), since the block size itself can grow
// over the course of a run — so this is deliberately a "buy as many as fit" request, not a fixed
// batch-size constant. Number.MAX_SAFE_INTEGER (not Infinity) specifically: engine.js's
// clampNonNegative treats any non-finite value (including Infinity) as invalid input and clamps it
// to 0 — a real bug this exact constant tripped during development, silently turning every
// purchase into a no-op — so this must stay a finite (if enormous) sentinel. This used to be a
// player-facing ×1/×10 "Bulk" toggle; it's now a fixed engine behavior (the toggle's former
// default), so there's nothing left to persist.
export const BUY_QUANTITY = Number.MAX_SAFE_INTEGER
// Autobuyer batch for the current Buy mode: Level (default) finishes whole levels per attempt, Single buys one unit.
export const autobuyerBatchFor = unitMode => (unitMode ? AUTOBUYER_UNIT_BATCH : BUY_QUANTITY)

// A real-world gap between two successive live ticks larger than this is treated as the tab/app
// having been backgrounded or suspended by the browser/OS — see the tick-loop effect in useIncrementalGame.js —
// rather than ordinary `setInterval` scheduling jitter (which stays within a few tens of ms even
// under load). 20x the live tick rate (TICK_RATE_MS = 100ms) comfortably clears that jitter while
// still catching a real suspension quickly once it resumes.
export const BACKGROUND_TICK_GAP_THRESHOLD_SECONDS = 2

// Shared by computeInitialGame (the one-time mount check) and the live tick loop's own gap
// detection in useIncrementalGame.js — both need the identical "is this gap big enough to register as offline
// progress, and what does catching it up produce" logic. Returns null if the gap doesn't clear
// even a single simulated second (see getOfflineEffectiveSeconds in engine.js). Progress is always
// applied to `state` once that bar is cleared, but `offlineProgress` (the notice summary) comes
// back null for a gap at or below OFFLINE_PROGRESS_FULL_SPEED_THRESHOLD_SECONDS unless
// an actual Bit Rot cycle was lost during replay.
// Public core-only builds preserve previously earned bonuses and all saved
// Sprint records without ticking or reconciling hidden runs and pending rewards.
export const syncEnabledSprintViewing = (...args) => SPRINTS_ENABLED ? syncDailyViewing(...args) : state => state

export const catchUpTrials = (nowMs, viewedFormatId = null) => state => {
  if (!SPRINTS_ENABLED) return state
  const away = syncDailyViewing(null, nowMs, { fromLastTick: true })(state)
  return viewedFormatId && isAnyTrialAutoPauseOn(state) ? syncDailyViewing(viewedFormatId, nowMs)(away) : away
}

export const prepareLoadedTrialClock = state => SPRINTS_ENABLED && isAnyTrialAutoPauseOn(state) ? catchUpTrials(Date.now())(state) : state

// Lifetime counter is saved; the receipt reports only losses actually incurred by this replay.
export const getOfflineBitRotLosses = (before, after) => {
  const count = state => {
    const value = state.challenges?.bitRotLosses
    return Number.isSafeInteger(value) && value >= 0 ? value : 0
  }
  return Math.max(0, count(after) - count(before))
}

export const computeOfflineCatchUp = (elapsedRealSeconds, state, autobuyerBatch = BUY_QUANTITY, now = Date.now(), viewedFormatId = null) => {
  if (!(elapsedRealSeconds > 0)) return null
  const plan = getOfflineProgressPlan(elapsedRealSeconds, state)
  if (plan.effectiveSeconds <= 0) return null

  // Refresh the Trial streak/Checkpoint snapshot first so the away time runs at the current speed bonus, not the saved one.
  const caughtUpState = applyOfflineProgress(elapsedRealSeconds, autobuyerBatch, plan)(catchUpTrials(now, viewedFormatId)(state))
  const bitRotLosses = getOfflineBitRotLosses(state, caughtUpState)
  return {
    state: caughtUpState,
    offlineProgress: elapsedRealSeconds > plan.fullSpeedThresholdSeconds || bitRotLosses > 0
      ? (bitRotLosses > 0 ? Object.freeze({ ...plan, bitRotLosses }) : plan)
      : null,
  }
}

// Runs once, at mount, before the regular tick timer starts. Computes the resting game state
// (with offline progress already folded in, if applicable) and a summary of that offline
// progress for the UI to report — or null if there was no prior save, no recorded last-save
// timestamp (an older save, or one that was never actually saved), or the gap was too short to
// register even a single simulated second. This only ever covers time the app was
// fully torn down (a real page load/PWA cold start) — see the tick-loop effect in useIncrementalGame.js for the
// separate, more common case of a tab/app merely backgrounded or suspended without a remount.

export const computeInitialGame = () => {
  loadSavesMeta()
  const incompatibleSaveReason = discardIncompatibleActiveSaveIfNeeded()
  const loaded = loadGameState()
  const sleepBegan = typeof document === 'undefined' || document.visibilityState === 'visible' ? takeSleepBegan() : null
  if (!loaded) {
    return {
      state: createInitialGameState(),
      offlineProgress: null,
      incompatibleSaveReason,
      baselineEarned: {},
      baselineChallengeIds: [],
    }
  }

  const lastSaveTimestamp = loadLastSaveTimestamp()
  const now = Date.now()
  const elapsedRealSeconds = lastSaveTimestamp ? (now - lastSaveTimestamp) / 1000 : 0
  const caughtUp = computeOfflineCatchUp(elapsedRealSeconds, loaded, autobuyerBatchFor(loadBuyUnitPreference()))
  const result = caughtUp ?? { state: prepareLoadedTrialClock(loaded), offlineProgress: null }
  return {
    ...result,
    // Opening the game is a login: Auto Boost starts after the away time is caught up (applyLoginAutoBoost).
    state: applyLoginAutoBoost(latchComputeFlopsPageUnlocked(sleepBegan === null ? result.state : recordSleepAbsence((now - sleepBegan) / 1000)(result.state))),
    incompatibleSaveReason: null,
    // Earned map before offline catch-up, so AchievementToasts announces away-time unlocks.
    baselineEarned: loaded.achievements?.earned ?? {},
    baselineChallengeIds: getAvailableFactoryChallengeIds(loaded),
  }
}

// Catch-up for a Sandbox/background fork record ({ state, timestamp, buyUnitMode, buyMaxMode }).
export const computeSandboxCatchUp = record => {
  const elapsed = Number.isFinite(record.timestamp) ? (Date.now() - record.timestamp) / 1000 : 0
  const caughtUp = computeOfflineCatchUp(elapsed, record.state, autobuyerBatchFor(record.buyUnitMode))
  return {
    state: caughtUp?.state ?? prepareLoadedTrialClock(record.state),
    offlineProgress: caughtUp?.offlineProgress,
    baselineEarned: record.state.achievements?.earned,
    baselineChallengeIds: getAvailableFactoryChallengeIds(record.state),
    buyMaxMode: record.buyMaxMode,
    buyUnitMode: record.buyUnitMode,
  }
}
