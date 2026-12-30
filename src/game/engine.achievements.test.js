import { afterEach, beforeEach, describe, expect, it, test } from 'vitest'
import fc from 'fast-check'
import {
  getIntroProductionRate, getAchievementProductionMultiplier, getAchievementStars,
  getAchievementGroupStars,
  getAchievementProgress,
  getAchievementReward, isStorageUnlocked, upgradePoolCapacity,
  withManualLinkOpened,
  enterChallenge,
  exitChallenge, restartPurge, flushStoragePool,
  withEasterEggCounter,
  isAchievementConditionMet,
  getAchievementEffect, getPrestigePointsAwarded, getPrestigeProductionMultiplier, getMoneyPerSecond, getChallengeClockSpeedStep, getChallengeClockSpeedMultiplier, getGlobalTickspeedMultiplierCost, getTierAchievementOutputMultiplier, getTierAchievementDeliveryMultiplier, getTierScaleUpMultiplier, getEffectiveTierTickSpeedSeconds, getRunningUpgradeDraw, tickCapacityUpgradeDrain, tickSpeedUpgradeDrain,
  tapPoolBuffer,
  tickFillMultiplierDecay,
  getAchievementLongRequirement,
  getAchievementShortRequirement,
  getAchievementShortReward,
  buyAutobuyerIntervalUpgrade, buyAutomationIntervalUpgrade, buyTierTickspeedIntervalUpgrade,
  getAutobuyerIntervalSeconds, getPurchasedAutobuyerIntervalSeconds, getAutobuyerIntervalMaxLevel, getAutobuyerBulkLevels, getAutomationIntervalSeconds, getPurchasedAutomationIntervalSeconds, getTierTickspeedIntervalSeconds, isOverflowModeUnlocked,
  buyTickspeedMultiplier, createInitialGameState, detectAchievements, eraGame, getCompletedAchievementGroups,
  getLevelMultiplierBase, getFoundrySpeedCooldownSeconds, getReclamationLevel, getDataStreamSpeedExponent, getDataLakeSpeedMultiplier, isBitrateSyncedToCapacity, getScaleUpRequirement, getOverclockRequirement, getOverclockRequirementStep, getPurchaseMilestoneMultiplier, getTierCostExponent, buyGlobalTickspeedMultiplier, isAchievementEarned, consumeXpForLastTierTickspeed, restageManually, overclockGame, purgeGame, resetByteFoundry, scaleUpGame, tapIntroBit, tickGame,
  activateComputeBoost, canActivateComputeBoost, getComputeBoostTierDurationSeconds, getComputeBoostTierMultiplier, getComputeBoostPoolMultiplier, getComputeBoostMultiplier, getFactoryTierBoostMultiplier, getComputeBoostMaxStacks, tickComputeBoost, reclaimComputeBoost, normalizePausedFactory, applyOfflineProgress, getMaxOfflineSeconds, AUTOBUYER_UNIT_BATCH, buyTierQuantity, getPurgeGoalBits, isAchievementRevealed, stackComputeBoost, withManualPurchaseMark,
} from './engine'
import { loadGameState } from './storage'
import { getLevelPowerAchievementLevel, ACHIEVEMENTS_FEATURE, ACHIEVEMENT_DEFINITIONS, ACHIEVEMENT_GROUPS, ACHIEVEMENT_SERIES, ACHIEVEMENT_SERIES_BY_MEMBER, CHALLENGE_DEFINITIONS, COMPUTE_BOOST_MAX_STACKS, COMPUTE_BOOST_TIER_FIELDS, MONEY_ID, PURGE_THRESHOLD, REMIND_ME_LATER_SECONDS, TIER_DEFINITIONS, SECRET_ONION_LAYERS, SECRET_TEAR_ONE_LEAKS, SECRET_PAYMENT_REQUIRED_TAPS, ACHIEVEMENT_EFFECT_KINDS, FILL_MULTIPLIER_TAP_BONUS_PERCENT, FILL_MULTIPLIER_TAP_DECAY_PERCENT_PER_SECOND, PING_OF_DEATH_DECAY_RATE, PING_ACHIEVEMENT_TAP_BONUS_PERCENT, BROADBAND_REFORMATS, PRESS_ANY_KEY_PINGS, DISK_LADDER_BASE_SIZE_BITS, DISK_ARRAY_LADDER_CAP } from './layers'

beforeEach(() => { ACHIEVEMENTS_FEATURE.enabled = true; localStorage.clear() })
afterEach(() => { ACHIEVEMENTS_FEATURE.enabled = false })

const earnedIds = state => Object.keys(state.achievements.earned)
const nonSecretEarnedIds = state => earnedIds(state).filter(id => !ACHIEVEMENT_DEFINITIONS.find(d => d.id === id).secret)
const lateGame = () => {
  const initial = createInitialGameState()
  return {
    ...initial,
    achievements: {
      earned: {},
      counters: {
        pings: 10000, emptyRestages: 1, maxFirstOverclock: 6, acceleratelessOverclocks: 1, overflowDeepOverclock: 1,
        reformats: 5, longestSleepHours: 24, kernelsEarned: 100, quickReboots: 1, quickScaleUps: 1, turboBoosts: 1, maxBoostStack: 1,
        handsFreePurges: 1, factoryChallengeRepeatWin: 1, automatedPings: 1, purges: 64, maxRapidClicks: 10, queueJumpTierMask: 0b1110,
      },
    },
    resources: { ...initial.resources, [MONEY_ID]: PURGE_THRESHOLD },
    purge: { ...initial.purge, count: 64, unboundedUnlocked: true, remindMeLaterWait: { seconds: REMIND_ME_LATER_SECONDS + 1, startingPp: 1600 } },
    era: { count: 1 },
    prestigeDoublePpLevel: 10,
    autoPurge: 5,
    autoGlobalTickspeed: true, autoXpTickspeed: true, autoScaleUp: true, autoOverclock: true,
    automationIntervalLevels: { ...initial.automationIntervalLevels, purge: 100 },
    autobuyers: Object.fromEntries(TIER_DEFINITIONS.map(t => [t.id, 1])),
    computeFlops: { ...initial.computeFlops, owned: { ...initial.computeFlops.owned, flop10: 1 } },
    intro: { ...initial.intro, capacity: 8192, byteCreated: true, mainGameUnlocked: true, computeNodes: 1, computeMegacomputers: 1 },
    purchased: Object.fromEntries(TIER_DEFINITIONS.map(t => [t.id, 5])),
    purchaseLevels: Object.fromEntries(TIER_DEFINITIONS.map(t => [t.id, 11])),
    globalTickspeedMultiplier: 40,
    overclockLastClaimCompletedLevels: 5,
    challenges: {
      ...initial.challenges, enteredCount: 2, exitedCount: 1, bitRotLosses: 1,
      completed: Object.fromEntries(Array.from({ length: 13 }, (_, i) => [`F${i + 1}`, true])),
      run: { ...initial.challenges.run, refreshes: 3 },
    },
  }
}

describe('achievements registry', () => {
  it('has unique ids and every member in a known group', () => {
    expect(new Set(ACHIEVEMENT_DEFINITIONS.map(d => d.id)).size).toBe(ACHIEVEMENT_DEFINITIONS.length)
    const groups = new Set(ACHIEVEMENT_GROUPS.map(g => g.id))
    expect(ACHIEVEMENT_DEFINITIONS.every(d => groups.has(d.group))).toBe(true)
  })
  // Unknown condition kinds silently return false/null in the engine. Require
  // an explicit progress policy for every new kind instead of accepting that
  // default as a passing registry test.
  const numericProgress = new Set([
    'purgeWait', 'counter', 'kernelsEarned', 'lifetimePurges', 'clockSpeedLevel',
    'tierLevel', 'poolsCompacted', 'queueJumpTiers', 'storageUnlocked', 'storagePoolMilestone',
  ])
  const oneShot = new Set([
    'achievementEarned', 'allGlobalAutomations', 'autobuyers', 'byteCreated',
    'challengeMilestone', 'challengesPageUnlocked', 'computeEntityBuilt',
    'computeFlopsPageUnlocked', 'doublePpLevel', 'eraCount', 'factoryUnlocked',
    'fastAutoPurge', 'foundrySpeedUnlocked', 'googolReached', 'introCapacity',
    'legacyBuyMax', 'onePowerPerPp', 'overclocked', 'overflowPastGoogol',
    'powerPageUnlocked', 'rebootReached', 'scaleUpRevealed', 'secretsEarned',
    'superCloudOwned', 'tierPurchased',
  ])
  const expectsProgress = condition => {
    if (condition.kind === 'anyOf') {
      expect(condition.conditions.length).toBeGreaterThan(0)
      // Evaluate every child, even after one has progress, so an unhandled
      // later branch cannot slip through the registry.
      const childPolicies = condition.conditions.map(expectsProgress)
      return !(condition.min <= 1) && childPolicies.some(Boolean)
    }
    expect(numericProgress.has(condition.kind) || oneShot.has(condition.kind), condition.kind).toBe(true)
    if (condition.min <= 1 || (condition.kind === 'counter' && condition.key === 'maxFirstOverclock')) return false
    return numericProgress.has(condition.kind)
  }

  test.each(ACHIEVEMENT_DEFINITIONS.map(def => [def.id, def]))(
    '%s has an explicit reward, a valid condition and correctly classified stars',
    (id, def) => {
      expect(typeof def.short).toBe('string')
      expect(def.short.length).toBeGreaterThan(0)
      expect(typeof def.shortBonus).toBe('string')
      expect(def.shortBonus.length).toBeGreaterThan(0)
      const group = ACHIEVEMENT_GROUPS.find(entry => entry.id === def.group)
      expect(group).toBeDefined()
      if (def.secret) expect(group.id).toBe('secrets')
      expect(Object.hasOwn(group, 'reveal')).toBe(true)
      const hasProgress = expectsProgress(def.condition)
      for (const reveal of [group.reveal, def.reveal]) if (reveal) expectsProgress(reveal)
      for (const state of [createInitialGameState(), lateGame()]) {
        const met = isAchievementConditionMet(state, def.condition)
        expect(typeof met).toBe('boolean')
        expect(isAchievementEarned(detectAchievements(state), id)).toBe(met || isAchievementEarned(state, id))
        const progress = getAchievementProgress(state, def.condition)
        if (hasProgress) {
          expect(progress).not.toBeNull()
          expect(Number.isFinite(progress.current)).toBe(true)
          expect(Number.isFinite(progress.target)).toBe(true)
          expect(progress.target).toBeGreaterThan(0)
        } else expect(progress).toBeNull()
      }
      if (def.secret || def.platformDependent) {
        const state = { ...createInitialGameState(), achievements: { earned: { [id]: true }, counters: {} } }
        // Registry builders normalize absent optional fields to null.
        expect(def.effect == null).toBe(true)
        expect(def.bonus == null).toBe(true)
        expect(getAchievementStars(state)).toBe(0)
      }
    },
  )

  it('every series contains distinct known members in the declared order', () => {
    const ids = new Set(ACHIEVEMENT_DEFINITIONS.map(def => def.id))
    const members = ACHIEVEMENT_SERIES.flatMap(series => series.members)
    expect(new Set(members).size).toBe(members.length)
    for (const series of ACHIEVEMENT_SERIES) {
      expect(series.members.length).toBeGreaterThan(1)
      series.members.forEach((id, index) => {
        expect(ids.has(id)).toBe(true)
        expect(ACHIEVEMENT_SERIES_BY_MEMBER[id].id).toBe(series.id)
        expect(ACHIEVEMENT_SERIES_BY_MEMBER[id].level).toBe(index + 1)
      })
    }
  })
})

describe('A round thousand', () => {
  const badge = ACHIEVEMENT_DEFINITIONS.find(def => def.id === 'kibiNotKilo')
  const start = () => {
    const base = createInitialGameState()
    return { ...base, intro: { ...base.intro, byteCreated: true, capacity: 800, bits: 800 } }
  }

  it('awards Storage Pools on the same Capacity upgrade that reaches 1 KB', () => {
    const before = start()
    expect(isStorageUnlocked(before)).toBe(false)
    expect(isAchievementEarned(detectAchievements(before), badge.id)).toBe(false)
    const next = upgradePoolCapacity(before)
    expect(next.intro.capacity).toBe(8000)
    expect(next.intro.mainGameUnlocked).toBe(false)
    expect(isAchievementEarned(next, badge.id)).toBe(true)
    expect(isStorageUnlocked(next)).toBe(true)
    expect(getAchievementReward(badge)).toBe('Unlocks Storage Pools')
  })

  it('honors legacy saves and keeps the earned badge without bypassing Reformat capacity', () => {
    const before = start()
    const legacy = { ...before, intro: { ...before.intro, capacity: 8192, mainGameUnlocked: true } }
    expect(isStorageUnlocked(legacy)).toBe(true)
    const earned = detectAchievements(legacy)
    expect(isAchievementEarned(earned, badge.id)).toBe(true)
    const reformatted = resetByteFoundry(earned)
    expect(isAchievementEarned(reformatted, badge.id)).toBe(true)
    expect(isStorageUnlocked(reformatted)).toBe(false)
  })

  it('does not block normal progression when achievements are disabled', () => {
    ACHIEVEMENTS_FEATURE.enabled = false
    const next = upgradePoolCapacity(start())
    expect(isStorageUnlocked(next)).toBe(true)
    expect(next.intro.mainGameUnlocked).toBe(false)
    expect(isAchievementEarned(next, badge.id)).toBe(false)
  })
})

describe('Quetta broke', () => {
  const lastId = TIER_DEFINITIONS[TIER_DEFINITIONS.length - 1].id
  const restageReady = (qb = 0) => {
    const base = createInitialGameState()
    return {
      ...base,
      scaleUpTierCounts: { ...base.scaleUpTierCounts, [lastId]: 1 },
      purge: { ...base.purge, xp: 5 },
      resources: { ...base.resources, [MONEY_ID]: 100, [lastId]: qb },
      owned: { ...base.owned, [TIER_DEFINITIONS[0].id]: 7, [lastId]: qb },
      purchased: { ...base.purchased, [lastId]: 10 },
    }
  }

  it('a 0 QB balance alone never earns it, even with Restage ready (e.g. right after the last-tier Scale Up)', () => {
    const ready = restageReady()
    expect(isAchievementEarned(detectAchievements(ready), 'quettaSpent')).toBe(false)
    expect(isAchievementEarned(tickGame(1)(ready), 'quettaSpent')).toBe(false)
  })

  it('blocks manual Restage before the first purchase', () => {
    const ready = restageReady()
    const state = { ...ready, purchased: { ...ready.purchased, [lastId]: 0 } }
    expect(restageManually(5)(state)).toBe(state)
  })

  it('a manual Restage after buying QB and spending to 0 runs and earns it', () => {
    const after = restageManually(5)(restageReady())
    expect(after.purge.xp).toBe(0)
    expect(after.owned[TIER_DEFINITIONS[0].id]).toBe(0)
    expect(after.resources[MONEY_ID]).toBe(0)
    expect(after.achievements.counters.emptyRestages).toBe(1)
    expect(isAchievementEarned(after, 'quettaSpent')).toBe(true)
  })

  it('a manual Restage while holding QB does not earn it', () => {
    const after = restageManually(5)(restageReady(3))
    expect(after.purge.xp).toBe(0)
    expect(isAchievementEarned(after, 'quettaSpent')).toBe(false)
  })

  it('Auto Restage (consumeXpForLastTierTickspeed) keeps the 0 QB guard', () => {
    const ready = restageReady()
    expect(consumeXpForLastTierTickspeed(5)(ready)).toBe(ready)
  })

  it.each([
    ['Restage not unlocked', s => ({ ...s, scaleUpTierCounts: { ...s.scaleUpTierCounts, [lastId]: 0 } })],
    ['XP below the Restage minimum', s => ({ ...s, purge: { ...s.purge, xp: 0 } })],
  ])('a manual Restage at 0 QB is still a no-op with %s', (_, tweak) => {
    const state = tweak(restageReady())
    expect(restageManually(5)(state)).toBe(state)
  })

  it('spending QB to 0 with the tickspeed upgrade does not earn it', () => {
    const spent = buyTickspeedMultiplier(lastId)(restageReady(10))
    expect(spent.resources[lastId]).toBe(0)
    expect(isAchievementEarned(spent, 'quettaSpent')).toBe(false)
  })

  it('is counted only with the feature on', () => {
    ACHIEVEMENTS_FEATURE.enabled = false
    const after = restageManually(5)(restageReady())
    expect(after.purge.xp).toBe(0)
    expect(after.achievements.counters.emptyRestages).toBeUndefined()
  })
})

describe('detectAchievements', () => {
  it('Bitrate gain achievements double a new save\'s Bitrate on crossing 10 / 100 / 1000 B Capacity, never lowering it', () => {
    const rateAt = capacity => {
      const state = createInitialGameState()
      const next = detectAchievements({ ...state, intro: { ...state.intro, capacity, speedCapacity: capacity } })
      return { next, rate: getIntroProductionRate(next.intro) }
    }
    expect(createInitialGameState().intro.bitrateGainLevel).toBe(0)
    expect(rateAt(8).rate).toBe(1)
    expect(rateAt(64).rate).toBeCloseTo(2.83, 2)
    expect(rateAt(128).rate).toBeCloseTo(8)
    expect(rateAt(1024).rate).toBeCloseTo(45.25, 1)
    const full = rateAt(8192)
    expect(full.next.intro.bitrateGainLevel).toBe(3)
    expect(full.rate).toBeCloseTo(256)
    const reformatted = detectAchievements({ ...full.next, intro: { ...full.next.intro, capacity: 8, speedCapacity: 8 } })
    expect(getIntroProductionRate(reformatted.intro)).toBe(8)
  })

  it('credits the Buy-max achievement to saves that bought Buy max with PP', () => {
    const next = detectAchievements({ ...createInitialGameState(), buyMaxUnlocked: true })
    expect(next.achievements.earned.buyMaxRush).toBe(true)
  })

  it('is inert with the feature off', () => {
    ACHIEVEMENTS_FEATURE.enabled = false
    const state = lateGame()
    expect(detectAchievements(state)).toBe(state)
    expect(tapIntroBit(createInitialGameState()).achievements.counters.pings).toBe(0)
  })

  it('earns every already-satisfied achievement from a far-past state, then returns the same reference', () => {
    const next = detectAchievements(lateGame())
    // Reclamation achievements require actual Compact Pool history; being far into Factory
    // progression does not earn rewards for Storage pool resets the player never performed.
    // Secrets whose triggers the late game happens to meet (Kernel panic, Look ma, no hands, …) are earned too but not counted.
    expect(nonSecretEarnedIds(next)).toHaveLength(ACHIEVEMENT_DEFINITIONS.filter(d => !['foundry', 'foundrySpeed', 'secrets'].includes(d.group)).length)
    expect(getCompletedAchievementGroups(next)).toEqual(ACHIEVEMENT_GROUPS.filter(g => !['foundry', 'foundrySpeed', 'secrets'].includes(g.id)).map(g => g.id))
    expect(detectAchievements(next)).toBe(next)
  })

  it('earns Reclamation achievements retroactively from recorded pool compactions', () => {
    const previous = lateGame()
    const poolExponentBonuses = Object.fromEntries(Array.from({ length: 10 }, (_, index) => [index + 1, 2]))
    const awarded = detectAchievements({ ...previous, intro: { ...previous.intro, poolExponentBonuses } })
    expect(nonSecretEarnedIds(awarded)).toHaveLength(ACHIEVEMENT_DEFINITIONS.filter(d => !['foundrySpeed', 'secrets'].includes(d.group)).length)
    expect(getCompletedAchievementGroups(awarded)).toEqual(ACHIEVEMENT_GROUPS.filter(g => !['foundrySpeed', 'secrets'].includes(g.id)).map(g => g.id))
  })

  it('earns retroactively on a tick', () => {
    const next = tickGame(0.1)({ ...lateGame(), autoPurgeEnabled: false })
    expect(isAchievementEarned(next, 'megahertzMyth')).toBe(true)
  })

  it('counts Pings and earns Hello, World / Ping of Death', () => {
    let state = createInitialGameState()
    state = tapIntroBit(state)
    expect(state.achievements.counters.pings).toBe(1)
    expect(isAchievementEarned(state, 'helloWorld')).toBe(true)
    expect(isAchievementEarned(state, 'pingOfDeath')).toBe(false)
    const fresh = createInitialGameState()
    const nearly = { ...fresh, achievements: { ...fresh.achievements, counters: { pings: 255 } } }
    expect(isAchievementEarned(tapIntroBit(nearly), 'pingOfDeath')).toBe(true)
    for (let i = 1; i < 8; i += 1) state = tapIntroBit(state)
    expect(tapIntroBit(state)).toBe(state) // already full: not counted
  })

  it('earns Ping achievements through accepted pool Pings after Compile', () => {
    const initial = createInitialGameState()
    const state = {
      ...initial,
      intro: { ...initial.intro, byteCreated: true, mainGameUnlocked: true, capacity: 8192 },
      autobuyers: Object.fromEntries(TIER_DEFINITIONS.map(tier => [tier.id, 1])),
      achievements: { ...initial.achievements, counters: { ...initial.achievements.counters, pings: 255 } },
    }
    expect(tapPoolBuffer(2)(state)).toBe(state) // The next pool is still locked.
    const pinged = tapPoolBuffer(1)(state)
    expect(pinged.achievements.counters.pings).toBe(256)
    expect(isAchievementEarned(pinged, 'pingOfDeath')).toBe(true)
    expect(isAchievementEarned(pinged, 'stillClicker')).toBe(true)
    expect(pinged.intro.dataStreamTapBonusPercent).toBe(state.intro.dataStreamTapBonusPercent)
    const capped = { ...pinged, intro: { ...pinged.intro, poolTapBonusPercents: { 1: 100 } } }
    expect(tapPoolBuffer(1)(capped)).toBe(capped)
  })

  it('a group is complete only when every member is earned', () => {
    const state = createInitialGameState()
    expect(getCompletedAchievementGroups(state)).toEqual([])
    const partial = { ...state, achievements: { ...state.achievements, earned: { tickTock: true, megahertzMyth: true } } }
    expect(getCompletedAchievementGroups(partial)).toEqual([])
  })
})

describe('persistence across resets', () => {
  const earned = () => detectAchievements(lateGame())

  it('survives Purge, Scale Up, Overclock, Reformat and Reboot', () => {
    const ids = earnedIds(earned())
    const purgeable = { ...earned(), resources: { ...earned().resources, [MONEY_ID]: PURGE_THRESHOLD } }
    expect(earnedIds(purgeGame(purgeable))).toEqual(expect.arrayContaining(ids))
    expect(earnedIds(resetByteFoundry(earned()))).toEqual(expect.arrayContaining(ids))
    expect(earnedIds(scaleUpGame(earned()))).toEqual(ids)
    expect(earnedIds(overclockGame(earned()))).toEqual(ids)
    const rebootable = { ...earned(), purge: { ...earned().purge, points: 1e100 } }
    expect(earnedIds(eraGame(rebootable))).toEqual(expect.arrayContaining(ids))
  })
  // Some legitimate actions increment a lifetime counter as part of the
  // reset (Purge/Reformat/Reboot); assert preservation, not false equality.
  // The fixture's counters are all lifetime counts or maximums, not stamps.
  const assertLifetimePreserved = (before, after) => {
    expect(after).not.toBe(before)
    for (const [id, value] of Object.entries(before.achievements.earned)) {
      if (value) expect(after.achievements.earned[id], id).toBe(true)
    }
    for (const [key, value] of Object.entries(before.achievements.counters)) {
      expect(after.achievements.counters[key], key).toBeGreaterThanOrEqual(value)
    }
  }
  const unfrozen = () => {
    const state = earned()
    return { ...state, resources: { ...state.resources, [MONEY_ID]: 100 } }
  }

  it('actually claims Purge and Reboot with all lifetime counters preserved', () => {
    const before = earned()
    const purged = purgeGame(before)
    expect(purged.purge.count).toBe(before.purge.count + 1)
    expect(purged.achievements.counters.purges).toBe(before.achievements.counters.purges + 1)
    assertLifetimePreserved(before, purged)
    const ready = { ...before, purge: { ...before.purge, points: 1e100 } }
    const rebooted = eraGame(ready)
    expect(rebooted.era.count).toBe(ready.era.count + 1)
    expect(rebooted.achievements.counters.kernelsEarned).toBeGreaterThan(ready.achievements.counters.kernelsEarned)
    assertLifetimePreserved(ready, rebooted)
  })

  it('actually Scale Ups, Overclocks, Reformats and restarts the Purge without losing recorded progress', () => {
    const base = unfrozen()
    const targetTier = TIER_DEFINITIONS[base.scaleUpTargetTierIndex ?? 0].id
    const scaleReady = { ...base, purchaseLevels: { ...base.purchaseLevels, [targetTier]: getScaleUpRequirement(base) + 1 } }
    const scaled = scaleUpGame(scaleReady)
    expect(scaled.scaleUpCount).toBe(scaleReady.scaleUpCount + 1)
    assertLifetimePreserved(scaleReady, scaled)
    const lastTier = TIER_DEFINITIONS.at(-1).id
    const completed = getOverclockRequirement(base)
    const overclockReady = { ...base, purchaseLevels: { ...base.purchaseLevels, [lastTier]: completed + 1 } }
    const overclocked = overclockGame(overclockReady)
    expect(overclocked.overclockLastClaimCompletedLevels).toBe(completed)
    assertLifetimePreserved(overclockReady, overclocked)
    const reformatted = resetByteFoundry(base)
    expect(reformatted.achievements.counters.reformats).toBe(base.achievements.counters.reformats + 1)
    assertLifetimePreserved(base, reformatted)
    const restarted = restartPurge(base)
    expect(restarted.purge.count).toBe(base.purge.count)
    expect(restarted.purchaseLevels.tier01).toBe(1)
    assertLifetimePreserved(base, restarted)
  })

  it('actually flushes a full pool and enters/exits a Factory challenge without losing lifetime counters', () => {
    const base = unfrozen()
    const sizes = [1, 10, 100].map(multiplier => DISK_LADDER_BASE_SIZE_BITS * multiplier)
    const ready = {
      ...base,
      intro: {
        ...base.intro, unlockedDiskSteps: 3, capacity: 8 * 1024 ** 2,
        disksBuiltTotal: { ...base.intro.disksBuiltTotal, ...Object.fromEntries(sizes.map(size => [size, DISK_ARRAY_LADDER_CAP])) },
        dataLakes: { ...base.intro.dataLakes, 1: { ...base.intro.dataLakes[1], capacityLevel: 3, depositedUnits: 1000, purchased: 1000 } },
      },
    }
    const flushed = flushStoragePool(1)(ready)
    expect(flushed.intro.dataLakes[1].resetCount).toBe(1)
    assertLifetimePreserved(ready, flushed)
    const entered = enterChallenge('F2')(base)
    expect(entered.challenges.active).toBe('F2')
    assertLifetimePreserved(base, entered)
    const exited = exitChallenge(entered)
    expect(exited.challenges.active).toBeNull()
    assertLifetimePreserved(entered, exited)
  })
})

describe('Level power achievements', () => {
  it('start at 1.0, 1.1 after the first Kilobytes; each tier at its required level adds 0.05, reaching 1.6 with all ten', () => {
    const base = createInitialGameState()
    expect(getLevelMultiplierBase(base)).toBe(1)
    const firstKilobytes = detectAchievements({ ...base, purchased: { ...base.purchased, tier01: 1 } })
    expect(isAchievementEarned(firstKilobytes, 'tier01Bought')).toBe(true)
    expect(getLevelMultiplierBase(firstKilobytes)).toBe(1.1)
    const levels = n => ({ ...base, purchaseLevels: { ...base.purchaseLevels, ...Object.fromEntries(TIER_DEFINITIONS.slice(0, n).map((t, i) => [t.id, getLevelPowerAchievementLevel(i + 1) + 1])) } })
    expect(getLevelMultiplierBase(detectAchievements(levels(1)))).toBe(1.15)
    expect(getLevelMultiplierBase(detectAchievements(levels(4)))).toBe(1.3)
    expect(getLevelMultiplierBase(detectAchievements(levels(10)))).toBe(1.6)
  })

  it('the required level is 5 for tiers 1–5, then the tier number (6, 7, 8, 9, 10)', () => {
    expect([1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(getLevelPowerAchievementLevel)).toEqual([5, 5, 5, 5, 5, 6, 7, 8, 9, 10])
    const base = createInitialGameState()
    // One level short of every requirement earns nothing; exactly the requirement earns that tier only.
    const short = { ...base, purchaseLevels: { ...base.purchaseLevels, ...Object.fromEntries(TIER_DEFINITIONS.map((t, i) => [t.id, getLevelPowerAchievementLevel(i + 1)])) } }
    expect(getLevelMultiplierBase(detectAchievements(short))).toBe(1.1)
    const tier7 = { ...base, purchaseLevels: { ...base.purchaseLevels, tier07: 8 } }
    expect(isAchievementEarned(detectAchievements(tier7), 'levelPower7')).toBe(true)
    expect(isAchievementEarned(detectAchievements({ ...base, purchaseLevels: { ...base.purchaseLevels, tier07: 7 } }), 'levelPower7')).toBe(false)
    expect(isAchievementEarned(detectAchievements({ ...base, purchaseLevels: { ...base.purchaseLevels, tier02: 6 } }), 'levelPower2')).toBe(true)
  })

  it('getPurchaseMilestoneMultiplier uses the supplied base', () => {
    expect(getPurchaseMilestoneMultiplier(3, 1.5)).toBeCloseTo(2.25)
  })

  it('tickGame credits production at the achievement-boosted base (all ten earned vs none)', () => {
    const run = earnedAll => {
      const base = createInitialGameState()
      const state = {
        ...base,
        resources: { ...base.resources, [MONEY_ID]: 0 },
        owned: { ...base.owned, tier01: 100 },
        purchaseLevels: { ...base.purchaseLevels, tier01: 4 }, // below tier01's Level power requirement (5), so 'none' stays at 1.1 (Kilo-what? only)
        achievements: { counters: { pings: 0 }, earned: earnedAll ? Object.fromEntries(TIER_DEFINITIONS.map((_, i) => [`levelPower${i + 1}`, true])) : {} },
      }
      let next = state
      for (let i = 0; i < 100; i++) next = tickGame(0.1)(next)
      return next.resources[MONEY_ID]
    }
    const plain = run(false)
    const boosted = run(true)
    expect(plain).toBeGreaterThan(0)
    // tier01 at level 4 has 3 completed levels: (1.6 / 1.1) ** 3 ≈ 3.08x
    expect(boosted / plain).toBeGreaterThan(3)
  })

  it('cost spacing grows for a higher tier too: tier03 gaps 3 for 10 increments, then 4', () => {
    const tier = { id: 'tier03' }
    const gaps = []
    for (let e = 3; e <= 14; e++) gaps.push(getTierCostExponent(tier, e) - getTierCostExponent(tier, e - 1))
    expect(gaps.slice(0, 10)).toEqual(Array(10).fill(3))
    expect(gaps.slice(10)).toEqual([4, 4])
  })
})

describe('Overclock step achievements', () => {
  const lastTierId = TIER_DEFINITIONS[TIER_DEFINITIONS.length - 1].id
  const withLevels = (state, completed) => ({ ...state, purchaseLevels: { ...state.purchaseLevels, [lastTierId]: completed + 1 } })
  const fresh = () => createInitialGameState()

  it('the step starts at 4 and drops 1 per earned achievement, never below 1', () => {
    const at = n => ({ ...fresh(), overclockLastClaimCompletedLevels: 10, achievements: { counters: { pings: 0 }, earned: Object.fromEntries(['overclockStep1', 'overclockStep2', 'overclockStep3'].slice(0, n).map(id => [id, true])) } })
    expect([0, 1, 2, 3].map(n => getOverclockRequirement(at(n)))).toEqual([14, 13, 12, 11])
    expect(getOverclockRequirementStep(at(3))).toBe(1)
  })

  it('Patient Overclock: only a first claim of the Purge at 6+ completed levels earns it', () => {
    const shallow = overclockGame(withLevels(fresh(), 5))
    expect(isAchievementEarned(shallow, 'overclockStep1')).toBe(false)
    const deep = overclockGame(withLevels(fresh(), 6))
    expect(isAchievementEarned(deep, 'overclockStep1')).toBe(true)
    // A later (non-first) claim at 6+ levels does not count.
    const later = overclockGame({ ...withLevels(fresh(), 9), overclockLastClaimCompletedLevels: 5 })
    expect(isAchievementEarned(later, 'overclockStep1')).toBe(false)
  })

  const withPatient = state => ({ ...state, achievements: { ...state.achievements, earned: { overclockStep1: true } } })
  const finishPurge = state => detectAchievements(purgeGame({ ...state, resources: { ...state.resources, [MONEY_ID]: PURGE_THRESHOLD } }))
  const earnsFast = state => isAchievementEarned(finishPurge(state), 'overclockStep2')
  const atLastTier = (state, levels) => ({ ...withLevels(state, levels), scaleUpTargetTierIndex: 9, scaleUpCount: 9 })

  const ready = (state, count) => ({
    ...atLastTier(state, getOverclockRequirement(state)),
    scaleUpCount: count,
  })
  const scaleAtLastTier = state => scaleUpGame({
    ...atLastTier(state, getScaleUpRequirement(state)),
    scaleUpCount: state.scaleUpCount,
  })

  it('Overclock Fast: ten per Overclock, not ten for the entire Purge; Accelerate is allowed', () => {
    const base = withPatient(fresh())
    const bought = buyGlobalTickspeedMultiplier({ ...base, resources: { ...base.resources, [MONEY_ID]: 1e12 }, purchased: { tier01: 1 }, purchaseLevels: { ...base.purchaseLevels, tier01: 2 } })
    expect(bought.accelerateBoughtThisCycle).toBe(true)
    expect(earnsFast(atLastTier(bought, 4))).toBe(false)
    expect(earnsFast(ready(bought, 10))).toBe(true)
    expect(earnsFast(ready(fresh(), 10))).toBe(false)

    const tenth = scaleAtLastTier(ready(bought, 9))
    expect(tenth.scaleUpCount).toBe(10)
    const first = overclockGame(ready(tenth, 10))
    expect(first.scaleUpCount).toBe(0)
    const second = overclockGame(ready(first, 10))
    expect(second.scaleUpCount).toBe(0)
    expect(earnsFast({ ...second, scaleUpCount: 10 })).toBe(true)
    expect(earnsFast({ ...second, scaleUpCount: 11 })).toBe(false)
  })

  it('Overclock Fast: an eleventh Scale Up cannot be hidden by another Overclock or reload', () => {
    const base = withPatient(fresh())
    const eleven = scaleAtLastTier(ready(base, 10))
    expect(eleven.scaleUpCount).toBe(11)
    expect(earnsFast(ready(eleven, 11))).toBe(false)
    const first = overclockGame(ready(eleven, 11))
    expect(first.overclockFastCapExceeded).toBe(true)
    const scaled = scaleAtLastTier(first)
    expect(scaled.overclockFastCapExceeded).toBe(true)
    const clockedAgain = overclockGame(ready(scaled, 10))
    localStorage.setItem('tens_game_state', JSON.stringify(clockedAgain))
    expect(earnsFast(loadGameState())).toBe(false)
    const purged = finishPurge(clockedAgain)
    expect(purged.overclockFastCapExceeded).toBe(false)
    expect(earnsFast(ready(purged, 10))).toBe(true)
  })

  it('Overclock Fast: an old completed stretch is unverified, but existing awards stay earned', () => {
    const legacy = overclockGame(ready(withPatient(fresh()), 9))
    delete legacy.overclockFastCapExceeded
    localStorage.setItem('tens_game_state', JSON.stringify(legacy))
    expect(earnsFast(loadGameState())).toBe(false)
    const earned = { ...legacy, achievements: { ...legacy.achievements, earned: { overclockStep1: true, overclockStep2: true } } }
    localStorage.setItem('tens_game_state', JSON.stringify(earned))
    expect(isAchievementEarned(loadGameState(), 'overclockStep2')).toBe(true)
  })

  it('buying Accelerate sets the cycle flag; Scale Up and Overclock carry it; Purge clears it', () => {
    const rich = { ...fresh(), resources: { ...fresh().resources, [MONEY_ID]: 1e12 }, purchased: { tier01: 1 }, purchaseLevels: { ...fresh().purchaseLevels, tier01: 2 } }
    const bought = buyGlobalTickspeedMultiplier(rich)
    expect(bought.accelerateBoughtThisCycle).toBe(true)
    const eligible = { ...withLevels(bought, 5) }
    expect(overclockGame(eligible).accelerateBoughtThisCycle).toBe(true)
    expect(purgeGame({ ...bought, resources: { ...bought.resources, [MONEY_ID]: PURGE_THRESHOLD } }).accelerateBoughtThisCycle).toBe(false)
  })

  it('Beyond Googol: needs Overflow mode (DeGoogol) AND 12+ completed levels', () => {
    const withPrior = state => ({ ...state, achievements: { counters: { pings: 0 }, earned: { overclockStep1: true, overclockStep2: true } } })
    const unbounded = state => withPrior({ ...state, purge: { ...state.purge, unboundedUnlocked: true } })
    const deep = withLevels(fresh(), 12)
    expect(isAchievementEarned(overclockGame(unbounded(deep)), 'overclockStep3')).toBe(true)
    expect(isAchievementEarned(overclockGame(unbounded(withLevels(fresh(), 11))), 'overclockStep3')).toBe(false)
    expect(isAchievementEarned(overclockGame(withPrior(deep)), 'overclockStep3')).toBe(false)
  })

  it('is strictly ordered: a later achievement is never earned without the earlier one', () => {
    // Without Patient Overclock the second step still does not count.
    const noStep1 = { ...withLevels(fresh(), 9), overclockLastClaimCompletedLevels: 5 }
    expect(isAchievementEarned(overclockGame(noStep1), 'overclockStep2')).toBe(false)
    // Post-DeGoogol deep claim with only Patient Overclock earned -> Beyond Googol does not count.
    const onlyStep1 = { ...withLevels(fresh(), 12), purge: { ...fresh().purge, unboundedUnlocked: true }, achievements: { counters: { pings: 0 }, earned: { overclockStep1: true } } }
    expect(isAchievementEarned(overclockGame(onlyStep1), 'overclockStep3')).toBe(false)
    // The chain works in one Purge: deep first claim, then a qualifying Purge.
    const first = overclockGame(withLevels(fresh(), 6))
    expect(isAchievementEarned(first, 'overclockStep1')).toBe(true)
    expect(earnsFast(first)).toBe(true)
  })

  it('Scale Up carries the cycle flag, and Reboot clears it', () => {
    const flagged = { ...withLevels(fresh(), 3), accelerateBoughtThisCycle: true }
    const scaled = scaleUpGame({ ...flagged, scaleUpTargetTierIndex: 0 })
    expect(scaled).not.toBe(flagged)
    expect(scaled.accelerateBoughtThisCycle).toBe(true)
    const rebootable = { ...flagged, purge: { ...flagged.purge, points: 1e100 } }
    expect(eraGame(rebootable).accelerateBoughtThisCycle).toBe(false)
  })

  it('claims inside a challenge count like any other (F6 caps the ladder, so its last tier is Exabytes)', () => {
    const base = fresh()
    const inF6 = {
      ...base,
      challenges: { ...base.challenges, active: 'F6', run: {} },
      purchaseLevels: { ...base.purchaseLevels, tier06: 7 },
    }
    const after = overclockGame(inF6)
    expect(after.overclockLastClaimCompletedLevels).toBe(6)
    expect(isAchievementEarned(after, 'overclockStep1')).toBe(true)
  })

  it('normalizes legacy Accelerate activity without awarding Overclock Fast on load', () => {
    const legacy = { ...JSON.parse(JSON.stringify(createInitialGameState())), overclockLastClaimCompletedLevels: 5, globalTickspeedMultiplier: 7 }
    delete legacy.accelerateBoughtThisCycle
    localStorage.setItem('tens_game_state', JSON.stringify(legacy))
    const loaded = loadGameState()
    expect(loaded.accelerateBoughtThisCycle).toBe(true)
    const eligible = { ...loaded, purchaseLevels: { ...loaded.purchaseLevels, [lastTierId]: 10 } }
    expect(isAchievementEarned(overclockGame(eligible), 'overclockStep2')).toBe(false)
    // Also mid-cycle: a Scale Up already claimed (Scale Up resets the Accelerate level to null).
    const scaled = { ...JSON.parse(JSON.stringify(createInitialGameState())), scaleUpCount: 1 }
    delete scaled.accelerateBoughtThisCycle
    localStorage.setItem('tens_game_state', JSON.stringify(scaled))
    expect(loadGameState().accelerateBoughtThisCycle).toBe(true)
    // A fresh legacy save with no Accelerate or Overclock yet is not flagged.
    const early = JSON.parse(JSON.stringify(createInitialGameState()))
    delete early.accelerateBoughtThisCycle
    localStorage.setItem('tens_game_state', JSON.stringify(early))
    expect(loadGameState().accelerateBoughtThisCycle).toBe(false)
  })
})

test('Broken Pencil earns exactly one star without reopening the completed Late Purge group', () => {
  const base = createInitialGameState()
  const previousLatePurgeIds = [
    'lossless', 'middleOut', 'zipBomb', 'whileTrue', 'notABug', 'bit64', 'devOps', 'someoneElsesComputer',
  ]
  const before = {
    ...base,
    achievements: {
      ...base.achievements,
      earned: Object.fromEntries(previousLatePurgeIds.map(id => [id, true])),
    },
  }
  expect(getAchievementGroupStars(before, 'latePurge')).toEqual({ earned: 8, bonus: 1, total: 9, complete: true })
  expect(getAchievementGroupStars(before, 'factoryChallenges')).toEqual({ earned: 0, bonus: 0, total: 9, complete: false })
  expect(getAchievementProductionMultiplier(before)).toBe(1.09)

  const after = detectAchievements({
    ...before,
    achievements: { ...before.achievements, counters: { ...before.achievements.counters, factoryChallengeRepeatWin: 1 } },
  })
  expect(getAchievementGroupStars(after, 'latePurge')).toEqual(getAchievementGroupStars(before, 'latePurge'))
  expect(getAchievementGroupStars(after, 'factoryChallenges')).toEqual({ earned: 1, bonus: 0, total: 9, complete: false })
  expect(getAchievementStars(after)).toBe(getAchievementStars(before) + 1)
  expect(getAchievementProductionMultiplier(after)).toBe(1.10)
})

describe('secret achievements', () => {
  const base = () => ({ ...createInitialGameState(), intro: { ...createInitialGameState().intro, mainGameUnlocked: true } })
  it.each([['titleDescriptionOpened', 'titleDeed'], ['manualPlaceholderOpened', 'loremIpsum'], ['manualBackupMade', 'writeThatDown']])(
    '%s unlocks its secret only once and grants no stars',
    (key, id) => {
      const before = base()
      expect(isAchievementEarned(detectAchievements(before), id)).toBe(false)
      const after = withEasterEggCounter(key)(before)
      expect(isAchievementEarned(after, id)).toBe(true)
      expect(getAchievementStars(after)).toBe(getAchievementStars(detectAchievements(before)))
      expect(withEasterEggCounter(key)(after)).toBe(after)
    },
  )
  it('Dark mode enjoyer needs 10 theme switches in one session (a session max, never summed)', () => {
    expect(isAchievementEarned(withEasterEggCounter('themeSwitches', 9)(base()), 'darkModeEnjoyer')).toBe(false)
    const state = withEasterEggCounter('themeSwitches', 10)(withEasterEggCounter('themeSwitches', 9)(base()))
    expect(isAchievementEarned(state, 'darkModeEnjoyer')).toBe(true)
    expect(withEasterEggCounter('themeSwitches', 3)(state).achievements.counters.themeSwitches).toBe(10)
  })
  it.each([['nightOwl', 'nightOwl'], ['webCrawler', 'webCrawler'], ['taskManagerOpened', 'ctrlAltDel'], ['termsSkimmed', 'agreeToTerms'], ['confirmCancels', 'areYouSure'], ['selfDestructMessage', 'selfDestructMessage']])('%s is earned from its UI counter', (key, id) => {
    expect(isAchievementEarned(withEasterEggCounter(key)(base()), id)).toBe(true)
  })
  it.each([
    ['Factory', 'tierAutobuyer', 'tier01', 'autobuyerIntervalLevels', 20, buyAutobuyerIntervalUpgrade, getPurchasedAutobuyerIntervalSeconds],
    ['tier Speed Up', 'tierTickspeed', 'tier01', 'tierTickspeedIntervalLevels', 47, buyTierTickspeedIntervalUpgrade, getTierTickspeedIntervalSeconds],
    ['global Speed Up', 'global', 'speedUp', 'automationIntervalLevels', 20, buyAutomationIntervalUpgrade, getPurchasedAutomationIntervalSeconds],
  ])('Blink of an eye needs a successful %s autobuyer interval upgrade', (_name, kind, key, field, level, purchase, interval) => {
    const start = base()
    const gate = CHALLENGE_DEFINITIONS.find(def => def.automation?.kind === kind && def.automation.key === key)
    const state = {
      ...start,
      challenges: { ...start.challenges, completed: gate ? { [gate.id]: true } : {} },
      purge: { ...start.purge, points: 1e30 },
      autobuyers: { ...start.autobuyers, tier01: 1 },
      tierTickspeedAutobuyer: { ...start.tierTickspeedAutobuyer, tier01: true },
      autoGlobalTickspeed: true,
      [field]: { [key]: level },
    }
    const justAbove = purchase(key)(state)
    expect(interval(justAbove, key)).toBeGreaterThan(0.1)
    expect(isAchievementEarned(justAbove, 'blinkOfAnEye')).toBe(false)
    const unaffordable = { ...justAbove, purge: { ...justAbove.purge, points: 0 } }
    const justBelow = { ...justAbove, [field]: { [key]: level + 2 } }
    expect(purchase(key)(unaffordable)).toBe(unaffordable)
    expect(isAchievementEarned(detectAchievements(justBelow), 'blinkOfAnEye')).toBe(false)
    const earned = purchase(key)(justAbove)
    expect(interval(earned, key)).toBeLessThanOrEqual(0.1)
    expect(isAchievementEarned(earned, 'blinkOfAnEye')).toBe(true)
  })
  it('does not count bulk-only upgrades which leave the autobuyer interval unchanged', () => {
    const start = base()
    const state = {
      ...start,
      challenges: { ...start.challenges, completed: Object.fromEntries(CHALLENGE_DEFINITIONS.map(def => [def.id, true])) },
      purge: { ...start.purge, points: 1e30 },
      autobuyers: { ...start.autobuyers, tier01: 1 },
      autobuyerIntervalLevels: { tier01: getAutobuyerIntervalMaxLevel('tier01') },
    }
    const upgraded = buyAutobuyerIntervalUpgrade('tier01')(state)
    expect(upgraded.autobuyerIntervalLevels.tier01).toBe(state.autobuyerIntervalLevels.tier01 + 1)
    expect(isAchievementEarned(upgraded, 'blinkOfAnEye')).toBe(false)
  })
  it('404 and Cheat Codes require separate deliberate taps and retain legacy 404 unlocks', () => {
    const state = base()
    const owned = { ...state.owned, tier03: 405 }
    expect(isAchievementEarned(detectAchievements({ ...state, owned }), 'notFound')).toBe(false)

    const onion = withEasterEggCounter('darkWebAddressTapped')(state)
    expect(isAchievementEarned(onion, 'notFound')).toBe(true)
    expect(isAchievementEarned(onion, 'theCodeIsALie')).toBe(false)
    expect(getAchievementStars(onion)).toBe(getAchievementStars(detectAchievements(state)))
    expect(withEasterEggCounter('darkWebAddressTapped')(onion)).toBe(onion)

    const cheat = withEasterEggCounter('manualCheatCodesOpened')(state)
    expect(isAchievementEarned(cheat, 'theCodeIsALie')).toBe(true)
    expect(isAchievementEarned(cheat, 'notFound')).toBe(false)
    expect(getAchievementStars(cheat)).toBe(getAchievementStars(detectAchievements(state)))
    expect(withEasterEggCounter('manualCheatCodesOpened')(cheat)).toBe(cheat)

    localStorage.setItem('tens_game_state', JSON.stringify({ ...state, achievements: { ...state.achievements, earned: { notFound: true }, counters: { cheatCodesTapped: 1 } } }))
    const legacy = detectAchievements(loadGameState())
    expect(isAchievementEarned(legacy, 'notFound')).toBe(true)
    expect(isAchievementEarned(legacy, 'theCodeIsALie')).toBe(false)
    expect(isAchievementEarned(withEasterEggCounter('manualCheatCodesOpened')(legacy), 'theCodeIsALie')).toBe(true)
  })
  it('402 Payment Required needs 10 unaffordable Buy taps in one session', () => {
    expect(isAchievementEarned(withEasterEggCounter('unaffordableTaps', SECRET_PAYMENT_REQUIRED_TAPS - 1)(base()), 'paymentRequired')).toBe(false)
    expect(isAchievementEarned(withEasterEggCounter('unaffordableTaps', SECRET_PAYMENT_REQUIRED_TAPS)(base()), 'paymentRequired')).toBe(true)
  })
  it('the Factory inversion secret is stored once and grants no stars or production', () => {
    const before = detectAchievements(base())
    const after = withEasterEggCounter('factoryUpsideDown')(before)
    expect(isAchievementEarned(before, 'upsideDownMonitor')).toBe(false)
    expect(isAchievementEarned(after, 'upsideDownMonitor')).toBe(true)
    expect(getAchievementStars(after)).toBe(getAchievementStars(before))
    expect(getAchievementProductionMultiplier(after)).toBe(getAchievementProductionMultiplier(before))
    expect(withEasterEggCounter('factoryUpsideDown')(after)).toBe(after)
  })
  it('Pandora’s Box unlocks once without stars, production, or Tear One', () => {
    const before = detectAchievements(base())
    const after = withEasterEggCounter('firstDarkWebLeakOpened')(before)
    expect(isAchievementEarned(before, 'pandorasBox')).toBe(false)
    expect(isAchievementEarned(after, 'pandorasBox')).toBe(true)
    expect(isAchievementEarned(after, 'tearOne')).toBe(false)
    expect(getAchievementStars(after)).toBe(getAchievementStars(before))
    expect(getAchievementProductionMultiplier(after)).toBe(getAchievementProductionMultiplier(before))
    expect(withEasterEggCounter('firstDarkWebLeakOpened')(after)).toBe(after)
  })
  it('Tear One grants no stars or production bonus', () => {
    const before = detectAchievements(base())
    const after = withEasterEggCounter('darkWebLeaksRead', SECRET_TEAR_ONE_LEAKS)(before)
    expect(isAchievementEarned(before, 'tearOne')).toBe(false)
    expect(isAchievementEarned(after, 'tearOne')).toBe(true)
    expect(isAchievementEarned(after, 'onionRouting')).toBe(false)
    expect(getAchievementStars(after)).toBe(getAchievementStars(before))
    expect(getAchievementProductionMultiplier(after)).toBe(getAchievementProductionMultiplier(before))
    expect(withEasterEggCounter('darkWebLeaksRead', SECRET_TEAR_ONE_LEAKS)(after)).toBe(after)
  })
  it('Onion routing is reachable: at least 10 other secrets exist', () => {
    expect(ACHIEVEMENT_DEFINITIONS.filter(def => def.secret && def.id !== 'onionRouting').length).toBeGreaterThanOrEqual(SECRET_ONION_LAYERS)
  })
  it('Onion routing counts earned secrets; the Secrets group shows once any secret is earned', () => {
    const secrets = ACHIEVEMENT_DEFINITIONS.filter(def => def.secret && def.id !== 'onionRouting').map(def => def.id)
    const withEarned = ids => ({ ...base(), achievements: { counters: {}, earned: Object.fromEntries(ids.map(id => [id, true])) } })
    expect(isAchievementConditionMet(withEarned([]), { kind: 'secretsEarned', min: 1 })).toBe(false)
    expect(isAchievementConditionMet(withEarned(secrets.slice(0, 1)), { kind: 'secretsEarned', min: 1 })).toBe(true)
    expect(isAchievementConditionMet(withEarned(secrets), { kind: 'secretsEarned', min: secrets.length })).toBe(true)
    expect(isAchievementConditionMet(withEarned(secrets.slice(1)), { kind: 'secretsEarned', min: secrets.length })).toBe(false)
    expect(ACHIEVEMENT_GROUPS.find(g => g.id === 'secrets').reveal).toEqual({ kind: 'secretsEarned', min: 1 })
    expect(ACHIEVEMENT_DEFINITIONS.find(def => def.id === 'onionRouting').condition).toEqual({ kind: 'secretsEarned', min: SECRET_ONION_LAYERS })
  })
})

describe('achievement reward effects (getAchievementEffect)', () => {
  const withEarned = (ids, extra = {}) => ({ ...createInitialGameState(), ...extra, achievements: { counters: {}, earned: Object.fromEntries(ids.map(id => [id, true])) } })
  test.each([
    ['pingDecay', [], FILL_MULTIPLIER_TAP_DECAY_PERCENT_PER_SECOND],
    ['pingDecay', ['helloWorld'], FILL_MULTIPLIER_TAP_DECAY_PERCENT_PER_SECOND],
    ['pingDecay', ['helloWorld', 'pingOfDeath'], PING_OF_DEATH_DECAY_RATE],
    ['pingTap', [], FILL_MULTIPLIER_TAP_BONUS_PERCENT],
    ['pingTap', ['pressAnyKey'], PING_ACHIEVEMENT_TAP_BONUS_PERCENT],
    ['flopsRate', [], 1],
    ['flopsRate', ['someoneElsesComputer'], 1.1],
    ['hyperscalerRate', ['offAndOn'], 1.1],
    ['hyperscalerRate', ['popcorn'], 1.1],
    ['hyperscalerRate', ['offAndOn', 'popcorn'], 1.2],
    ['flopsRate', ['offAndOn', 'popcorn'], 1],
    ['hyperscalerRate', ['someoneElsesComputer'], 1],
  ])('%s with %j earned is %d', (kind, ids, expected) => {
    expect(getAchievementEffect(withEarned(ids), kind)).toBeCloseTo(expected, 12)
  })
  it('each first purchase boost is local to its own tier, without doubling the starter reward', () => {
    for (const tier of TIER_DEFINITIONS.slice(1)) {
      const state = withEarned([tier.id + 'Bought'])
      for (const other of TIER_DEFINITIONS) {
        expect(getTierAchievementOutputMultiplier(state, other.id)).toBe(other.id === tier.id ? 1.1 : 1)
      }
      expect(getTierAchievementOutputMultiplier({ ...state, runLevers: {} }, tier.id)).toBe(1)
    }
    ACHIEVEMENTS_FEATURE.enabled = false
    expect(getTierAchievementOutputMultiplier(withEarned(['tier02Bought']), 'tier02')).toBe(1)
  })
  it('the actual tier02 delivery changes, but same-star tier01 money and seeded deliveries do not', () => {
    const initial = createInitialGameState()
    const state = {
      ...initial,
      intro: { ...initial.intro, byteCreated: true, mainGameUnlocked: true },
      owned: { ...initial.owned, tier01: 100, tier02: 100 },
      resources: { ...initial.resources, tier01: 100, tier02: 100 },
      purchased: { ...initial.purchased, tier01: 100, tier02: 100 },
      purchaseLevels: { ...initial.purchaseLevels, tier01: 2, tier02: 2 },
    }
    const delivery = (id, runLevers) => {
      const s = { ...state, achievements: { earned: { [id]: true }, counters: {} }, ...(runLevers ? { runLevers } : {}) }
      const n = tickGame(getEffectiveTierTickSpeedSeconds(s, 'tier02'))(s)
      return { lowerTier: n.owned.tier01 - s.owned.tier01, money: n.resources[MONEY_ID] - s.resources[MONEY_ID] }
    }
    const control = delivery('tier03Bought'), rewarded = delivery('tier02Bought')
    expect(control.lowerTier).toBe(101)
    expect(rewarded.lowerTier).toBe(Math.floor(control.lowerTier * 1.1))
    expect(rewarded.money).toBe(control.money)
    expect(delivery('tier02Bought', {})).toEqual(delivery('tier03Bought', {}))
  })
  it('interval rewards multiply within their own families, preserve paid levels, and stop at 10 ms', () => {
    const state = withEarned(['scriptKiddie', 'cronJob'])
    const global = withEarned(['devOps', 'whileTrue'])
    expect(getAutobuyerIntervalSeconds(state, 'tier02')).toBeCloseTo(2 * 0.81)
    expect(getPurchasedAutobuyerIntervalSeconds(state, 'tier02')).toBe(2)
    expect(getAutobuyerIntervalSeconds(global, 'tier02')).toBe(2)
    expect(getAutomationIntervalSeconds(global, 'restage')).toBeCloseTo(128 * 0.81)
    expect(getPurchasedAutomationIntervalSeconds(global, 'restage')).toBe(128)
    expect(getAutomationIntervalSeconds(state, 'restage')).toBe(128)
    expect(getTierTickspeedIntervalSeconds(state, 'tier02')).toBe(16)
    const capped = { ...state, autobuyerIntervalLevels: { tier02: 100 } }
    expect(getAutobuyerIntervalSeconds(capped, 'tier02')).toBe(0.01)
    expect(getAutobuyerBulkLevels(capped, 'tier02')).toBe(getAutobuyerBulkLevels({ ...capped, achievements: { earned: {} } }, 'tier02'))
    expect(getAutomationIntervalSeconds({ ...global, automationIntervalLevels: { restage: 1000 } }, 'restage')).toBe(0.01)
    expect(getAutobuyerIntervalSeconds({ ...state, runLevers: {} }, 'tier02')).toBe(2)
    expect(getAutomationIntervalSeconds({ ...global, runLevers: {} }, 'restage')).toBe(128)
  })
  it('reward speeds cannot unlock Overflow or earn the base Auto-Purge achievement early', () => {
    const state = withEarned(['devOps'], { autoPurge: 1, automationIntervalLevels: { purge: 65 } })
    const base = getPurchasedAutomationIntervalSeconds(state, 'purge')
    expect(base).toBeGreaterThan(1)
    expect(getAutomationIntervalSeconds(state, 'purge')).toBeLessThanOrEqual(1)
    expect(isOverflowModeUnlocked(state)).toBe(false)
    expect(isAchievementConditionMet(state, { kind: 'fastAutoPurge' })).toBe(false)
  })
  it('actual attempt budgets use rewarded intervals, not bought upgrade levels', () => {
    const initial = createInitialGameState()
    const common = { intro: { ...initial.intro, mainGameUnlocked: true, byteCreated: true }, autobuyers: { ...initial.autobuyers, tier01: 1 }, autoGlobalTickspeed: true }
    const state = withEarned(['scriptKiddie', 'devOps'], common)
    const control = withEarned([], common)
    const after = tickGame(0.45)(state)
    const before = tickGame(0.45)(control)
    expect(after.autobuyerAttemptBudgets.tier01).toBeCloseTo(0.5)
    expect(before.autobuyerAttemptBudgets.tier01).toBeCloseTo(0.45)
    expect(after.automationAttemptBudgets.speedUp).toBeCloseTo(0.5)
    expect(before.automationAttemptBudgets.speedUp).toBeCloseTo(0.45)
  })
  it('Foundry reformat rewards add to the real upgrade draw without reducing the bit cost', () => {
    const initial = createInitialGameState()
    const intro = { ...initial.intro, byteCreated: true, capacity: 32_000_000, speedCapacity: 1000, bits: 1_000_000, capacityUpgradeQueued: true, capacityUpgradeProgress: 16_000_000 }
    const state = withEarned(['rmRf', 'broadband'], { intro })
    const control = withEarned([], { intro })
    const a = getRunningUpgradeDraw(state.intro, state), b = getRunningUpgradeDraw(control.intro, control)
    expect(a.cost).toBe(b.cost)
    expect(a.rate).toBeCloseTo(b.rate * 1.2)
    expect(a.multiplierPercent).toBeCloseTo(120)
    const after = tickCapacityUpgradeDrain(1)(state)
    expect(after.intro.capacityUpgradeProgress - intro.capacityUpgradeProgress).toBeCloseTo(a.rate)
    expect(intro.bits - after.intro.bits).toBeCloseTo(a.rate)
    const limited = { ...state, intro: { ...intro, bits: 1 } }
    const limitedAfter = tickCapacityUpgradeDrain(1)(limited)
    expect(limitedAfter.intro.capacityUpgradeProgress - intro.capacityUpgradeProgress).toBe(1)
    const speedIntro = { ...intro, capacityUpgradeQueued: false, speedUpgradeQueued: true, speedUpgradeProgress: 0 }
    const speedy = { ...state, intro: speedIntro }
    const speedDraw = getRunningUpgradeDraw(speedIntro, speedy)
    const baseSpeedDraw = getRunningUpgradeDraw(speedIntro, { ...control, intro: speedIntro })
    expect(speedDraw.cost).toBe(baseSpeedDraw.cost)
    expect(speedDraw.rate).toBeCloseTo(baseSpeedDraw.rate * 1.2)
    const elapsed = Math.min(0.25, speedDraw.cost / (2 * speedDraw.rate))
    const speedAfter = tickSpeedUpgradeDrain(elapsed)(speedy)
    expect(speedAfter.intro.speedUpgradeProgress).toBeCloseTo(speedDraw.rate * elapsed)
    const seeded = { ...state, runLevers: {} }
    expect(getRunningUpgradeDraw(seeded.intro, seeded).rate).toBe(b.rate)
    ACHIEVEMENTS_FEATURE.enabled = false
    expect(getRunningUpgradeDraw(state.intro, state).rate).toBe(b.rate)
  })
  it('Power reward effects reflect real duration, strength and coverage; seeded trials stay at base', () => {
    const state = withEarned(['powerUser', 'batteriesIncluded', 'turboButton', 'stackOverflow', 'coldFusion'])
    const initial = { ...state, intro: { ...state.intro, computeCores: 25, computeNodes: 25 } }
    const turbo = activateComputeBoost('burst', 2)(initial)
    expect(turbo.intro.computeNodes).toBe(24)
    expect(turbo.intro.computeBoosts.burst.remainingSeconds).toBe(660)
    expect(getComputeBoostMultiplier(turbo.intro, turbo)).toBe(22)
    expect(getFactoryTierBoostMultiplier(turbo.intro, 2, turbo)).toBe(22)
    expect(getFactoryTierBoostMultiplier(turbo.intro, 3, turbo)).toBe(1)
    expect(getComputeBoostPoolMultiplier(turbo.intro, 2, turbo)).toBeCloseTo(3.2)
    expect(getComputeBoostPoolMultiplier(turbo.intro, 3, turbo)).toBe(1)
    const balanced = activateComputeBoost('standard', 1)(turbo)
    expect(balanced.intro.computeBoosts.standard.remainingSeconds).toBe(3960)
    expect(getComputeBoostMultiplier(balanced.intro, balanced)).toBeCloseTo(27.5)
    expect(getComputeBoostTierMultiplier('sustain', 1, state)).toBeCloseTo(2.2)
    expect(getComputeBoostMaxStacks(state)).toBe(20)
    const seeded = { ...state, runLevers: {} }
    expect(getComputeBoostTierDurationSeconds('burst', 1, seeded)).toBe(600)
    expect(getComputeBoostTierMultiplier('burst', 1, seeded)).toBe(20)
    expect(getComputeBoostTierMultiplier('standard', 1, seeded)).toBe(5)
    expect(getComputeBoostPoolMultiplier(turbo.intro, 2, seeded)).toBe(3)
    expect(getComputeBoostMaxStacks(seeded)).toBe(10)
  })
  it('extended Boost queue uses paid tokens, advances at earned duration and keeps the old record threshold', () => {
    const state = withEarned(['powerUser', 'stackOverflow'])
    let queued = { ...state, intro: { ...state.intro, computeCores: 25 } }
    for (let i = 0; i < 20; i += 1) queued = activateComputeBoost('burst', 1)(queued)
    expect(queued.intro.computeCores).toBe(5)
    expect(queued.intro.computeBoosts.burst.queue).toHaveLength(20)
    expect(queued.achievements.counters.maxBoostStack).toBe(1)
    expect(canActivateComputeBoost(queued, 'burst', 1)).toBe(false)
    expect(activateComputeBoost('burst', 1)(queued)).toBe(queued)
    const restored = reclaimComputeBoost('burst')(queued)
    expect(restored.intro.computeCores).toBe(6)
    expect(restored.intro.computeBoosts.burst.queue).toHaveLength(19)
    const advanced = tickComputeBoost(661)(queued)
    expect(advanced.intro.computeBoosts.burst.queue).toHaveLength(19)
    expect(advanced.intro.computeBoosts.burst.remainingSeconds).toBe(659)
  })
  it('Accelerate rewards improve only the compounding step, preserving cost and disabled/seeded clocks', () => {
    const initial = createInitialGameState()
    const control = withEarned([], { ...initial, globalTickspeedMultiplier: 5 })
    const one = withEarned(['tickTock'], { ...initial, globalTickspeedMultiplier: 5 })
    const both = withEarned(['tickTock', 'warrantyVoid'], { ...initial, globalTickspeedMultiplier: 5 })
    expect(getChallengeClockSpeedStep(control)).toBeCloseTo(0.01)
    expect(getChallengeClockSpeedStep(one)).toBeCloseTo(0.011)
    expect(getChallengeClockSpeedStep(both)).toBeCloseTo(0.012)
    expect(getChallengeClockSpeedMultiplier(both)).toBeCloseTo(1.012 ** 5)
    expect(getEffectiveTierTickSpeedSeconds(both, 'tier02') / getEffectiveTierTickSpeedSeconds(control, 'tier02')).toBeCloseTo((1.01 / 1.012) ** 5)
    expect(getGlobalTickspeedMultiplierCost(both)).toBe(getGlobalTickspeedMultiplierCost(control))
    expect(getChallengeClockSpeedMultiplier({ ...both, globalTickspeedMultiplier: 0 })).toBe(1)
    expect(getChallengeClockSpeedStep({ ...both, runLevers: {} })).toBeCloseTo(0.01)
    const disabled = { ...both, challenges: { ...both.challenges, active: 'F21' } }
    expect(getChallengeClockSpeedMultiplier(disabled)).toBe(1)
    expect(getChallengeClockSpeedStep(disabled)).toBe(0)
    ACHIEVEMENTS_FEATURE.enabled = false
    expect(getChallengeClockSpeedStep(both)).toBeCloseTo(0.01)
  })
  it('Purge rewards add to the purchased Speed bonus only; actual tick and preview agree', () => {
    const initial = createInitialGameState()
    const ids = ['startAllOver', 'tenTypes', 'bit64']
    const state = withEarned(ids, { ...initial, intro: { ...initial.intro, mainGameUnlocked: true }, purge: { ...initial.purge, count: 10 }, prestigeSpeedBonusUnlocked: true, owned: { ...initial.owned, tier01: 100 }, resources: { ...initial.resources, [MONEY_ID]: 0 } })
    expect(getPrestigeProductionMultiplier(10, false, state)).toBe(1)
    expect(getPrestigeProductionMultiplier(10, true, state)).toBeCloseTo(2.3)
    expect(getPrestigeProductionMultiplier(10, true, { ...state, runLevers: {} })).toBe(2)
    const period = getEffectiveTierTickSpeedSeconds(state, 'tier01')
    expect(tickGame(period)(state).resources[MONEY_ID] - state.resources[MONEY_ID]).toBeCloseTo(getMoneyPerSecond(state) * period)
  })
  it('Purge Point rewards stack on the original award and floor once; preview matches credited PP', () => {
    const initial = createInitialGameState()
    const state = withEarned(['lossless', 'middleOut', 'zipBomb', 'notABug'], { ...initial, intro: { ...initial.intro, mainGameUnlocked: true }, resources: { ...initial.resources, [MONEY_ID]: PURGE_THRESHOLD }, prestigeDoublePpLevel: 5 })
    expect(getPrestigePointsAwarded(PURGE_THRESHOLD - 1e90, 5, false, state)).toBe(0)
    expect(getPrestigePointsAwarded(PURGE_THRESHOLD, 0, false, state)).toBe(1)
    expect(getPrestigePointsAwarded(PURGE_THRESHOLD, 5, false)).toBe(50)
    const award = getPrestigePointsAwarded(PURGE_THRESHOLD, 5, false, state)
    expect(award).toBe(70)
    const purged = purgeGame(state)
    expect(purged.purge.points - state.purge.points).toBe(award)
    expect(purged.purge.highestAward).toBe(award)
    expect(purged.prestigeMuseum.history[0].pointsAwarded).toBe(award)
    expect(getPrestigePointsAwarded(PURGE_THRESHOLD, 5, false, { ...state, runLevers: {} })).toBe(50)
    ACHIEVEMENTS_FEATURE.enabled = false
    expect(getPrestigePointsAwarded(PURGE_THRESHOLD, 5, false, state)).toBe(50)
  })
  it('Moore’s Law adds a single production factor to each scaled tier, not each claim', () => {
    const counts = { tier01: 3, tier02: 2, tier07: 1, tier08: 0 }
    const control = withEarned([], { scaleUpTierCounts: counts })
    const reward = withEarned(['mooresLaw'], { scaleUpTierCounts: counts })
    for (const [id, count] of Object.entries(counts)) {
      expect(getTierScaleUpMultiplier(reward, id)).toBeCloseTo(getTierScaleUpMultiplier(control, id) * (count ? 1.1 : 1))
      expect(getTierScaleUpMultiplier({ ...reward, runLevers: {} }, id)).toBe(getTierScaleUpMultiplier(control, id))
    }
    expect(getTierScaleUpMultiplier({ ...reward, scaleUpTierCounts: {} }, 'tier01')).toBe(1)
    expect(getTierScaleUpMultiplier({ ...reward, challenges: { ...reward.challenges, active: 'F22' } }, 'tier01')).toBe(1)
    expect(getTierScaleUpMultiplier({ ...reward, challenges: { ...reward.challenges, active: 'F7' } }, 'tier07')).toBe(1)
    const initial = createInitialGameState()
    const playable = { ...reward, intro: { ...initial.intro, mainGameUnlocked: true, byteCreated: true },
      owned: { ...initial.owned, tier01: 100 }, resources: { ...initial.resources, tier01: 100 } }
    const before = { ...playable, achievements: { earned: { howHardCanItBe: true }, counters: {} } }
    const period = getEffectiveTierTickSpeedSeconds(playable, 'tier01')
    const credit = state => tickGame(period)(state).resources[MONEY_ID] - state.resources[MONEY_ID]
    // Whole Bytes are converted to Bits after flooring; at most one Byte of rounding.
    expect(Math.abs(credit(playable) - credit(before) * 1.1)).toBeLessThan(8.8)
    expect(credit(playable)).toBeCloseTo(getMoneyPerSecond(playable) * period)
  })
  test.each([['f1ForHelp', 'tier01'], ['f5f5f5', 'tier05'], ['outOfMemory', 'tier08']])('%s increases only %s frequency, not batch size', (achievement, id) => {
    const initial = createInitialGameState()
    const tier = TIER_DEFINITIONS.find(t => t.id === id)
    const state = { ...initial, intro: { ...initial.intro, mainGameUnlocked: true, byteCreated: true },
      owned: { ...initial.owned, [id]: 100 }, resources: { ...initial.resources, [id]: 100 },
      purchased: { ...initial.purchased, [id]: 100 } }
    const control = withEarned(['howHardCanItBe'], state), reward = withEarned([achievement], state)
    for (const other of TIER_DEFINITIONS) {
      const factor = other.id === id ? 1.1 : 1
      expect(getTierAchievementDeliveryMultiplier(reward, other.id)).toBe(factor)
      expect(getEffectiveTierTickSpeedSeconds(reward, other.id)).toBeCloseTo(getEffectiveTierTickSpeedSeconds(control, other.id) / factor)
      expect(getEffectiveTierTickSpeedSeconds({ ...reward, runLevers: {} }, other.id)).toBe(getEffectiveTierTickSpeedSeconds(control, other.id))
    }
    const period = getEffectiveTierTickSpeedSeconds(reward, id)
    const resource = id === 'tier01' ? MONEY_ID : tier.producesResourceId
    const credit = (s, seconds) => tickGame(seconds)(s).resources[resource] - s.resources[resource]
    expect(credit(control, period)).toBe(0)
    expect(credit(reward, period)).toBeGreaterThan(0)
    expect(credit(reward, period)).toBe(credit(control, getEffectiveTierTickSpeedSeconds(control, id)))
  })
  it('Trial runs (runLevers) ignore every reward', () => {
    const all = ACHIEVEMENT_DEFINITIONS.map(def => def.id)
    for (const kind of Object.keys(ACHIEVEMENT_EFFECT_KINDS)) {
      expect(getAchievementEffect(withEarned(all, { runLevers: {} }), kind)).toBe(ACHIEVEMENT_EFFECT_KINDS[kind].base)
    }
  })
  it('every earned effect is monotone and bounded, with no cross-kind or seeded effect leakage', () => {
    const ids = ACHIEVEMENT_DEFINITIONS.map(def => def.id)
    const byId = Object.fromEntries(ACHIEVEMENT_DEFINITIONS.map(def => [def.id, def]))
    const all = withEarned(ids)
    const empty = withEarned([])
    const derived = [
      ['level multiplier base', getLevelMultiplierBase, false],
      ['Overclock requirement step', getOverclockRequirementStep, true],
      ['Foundry speed cooldown', getFoundrySpeedCooldownSeconds, true],
    ].map(([name, read, lower]) => ({ name, read, lower, base: read(empty), full: read(all) }))
    const kinds = Object.entries(ACHIEVEMENT_EFFECT_KINDS)
    // These are the physical quantities where going down is beneficial.
    const lowerIsBetter = new Set(['pingDecay', 'tierAutobuyerInterval', 'globalAutomationInterval'])
    for (const [kind, spec] of kinds) {
      expect(['min', 'max', 'add', 'multiply']).toContain(spec.combine)
      expect(Number.isFinite(spec.base)).toBe(true)
      const full = getAchievementEffect(all, kind)
      if (lowerIsBetter.has(kind)) expect(full).toBeLessThan(spec.base)
      else expect(full).toBeGreaterThan(spec.base)
    }
    // Every single achievement is checked once independently; random subsets
    // then exercise interaction between awards, including non-registry bonuses.
    for (const id of ids) {
      const award = withEarned([id])
      for (const [kind, spec] of kinds) {
        const before = spec.base
        const after = getAchievementEffect(award, kind)
        if (byId[id].effect?.kind === kind) {
          expect(lowerIsBetter.has(kind) ? after < before : after > before, `${id} / ${kind}`).toBe(true)
        } else {
          expect(after, `${id} / ${kind}`).toBe(before)
        }
      }
    }
    // Compute immutable full-career bounds once. Use direct invariants inside
    // this 200-case inner loop to avoid thousands of matcher allocations in CI.
    const bounds = kinds.map(([kind, spec]) => {
      const full = getAchievementEffect(all, kind)
      return { kind, spec, low: Math.min(spec.base, full) - 1e-10, high: Math.max(spec.base, full) + 1e-10 }
    })
    fc.assert(fc.property(fc.subarray(ids), fc.constantFrom(...ids), (subset, extraId) => {
      const before = withEarned(subset)
      const alreadyEarned = subset.includes(extraId)
      const after = withEarned(alreadyEarned ? subset : [...subset, extraId])
      const trial = { ...after, runLevers: {} }
      Object.freeze(before.achievements.earned)
      Object.freeze(after.achievements.earned)
      for (const { kind, spec, low, high } of bounds) {
        const a = getAchievementEffect(before, kind)
        const b = getAchievementEffect(after, kind)
        const finiteBounded = Number.isFinite(a) && Number.isFinite(b) &&
          a >= low && a <= high && b >= low && b <= high
        const monotone = lowerIsBetter.has(kind) ? b <= a + 1e-10 : b >= a - 1e-10
        const isolated = !(alreadyEarned || byId[extraId].effect?.kind !== kind) || b === a
        const trialNeutral = getAchievementEffect(trial, kind) === spec.base
        if (!finiteBounded || !monotone || !isolated || !trialNeutral) {
          throw new Error(`Effect ${kind} + ${extraId}: ${a} → ${b}, bounds [${low}, ${high}], finite/bounded=${finiteBounded}, monotone=${monotone}, isolated=${isolated}, trial=${trialNeutral}`)
        }
      }
      for (const { name, read, lower, base, full } of derived) {
        const a = read(before)
        const b = read(after)
        if (!Number.isFinite(a) || !Number.isFinite(b) ||
            a < Math.min(base, full) || a > Math.max(base, full) ||
            b < Math.min(base, full) || b > Math.max(base, full) ||
            (lower ? b > a : b < a)) {
          throw new Error(`${name} + ${extraId}: ${a} → ${b}; bounds ${base}, ${full}`)
        }
      }
      let stabilized = detectAchievements(after)
      // Some triggers depend on the already earned set (e.g. Onion routing);
      // finish settling derived unlocks before checking reference identity.
      stabilized = detectAchievements(stabilized)
      expect(detectAchievements(stabilized)).toBe(stabilized)
      const starsBefore = getAchievementStars(before)
      const starsAfter = getAchievementStars(after)
      if (!(starsAfter >= starsBefore && getAchievementProductionMultiplier(after) >= getAchievementProductionMultiplier(before)) ||
          ((byId[extraId].secret || byId[extraId].platformDependent) && starsAfter !== starsBefore)) {
        throw new Error(`Stars/production changed incorrectly for ${extraId}: ${starsBefore} → ${starsAfter}`)
      }
    }), { numRuns: 200, seed: 1349 })
  })

  it('Reclamation rewards are monotone for additional distinct recorded pool compactions', () => {
    // These rewards intentionally derive from permanent pool history rather
    // than an earned-id map; increasing history by one is the property input.
    const pools = TIER_DEFINITIONS.map((_, index) => index + 1)
    const stateWithHistory = compacted => {
      const state = createInitialGameState()
      return { ...state, intro: { ...state.intro, unlockedDiskSteps: 3,
        poolExponentBonuses: Object.fromEntries(compacted.map(pool => [pool, 1])) } }
    }
    const read = state => [
      getReclamationLevel(state.intro), getDataStreamSpeedExponent(state.intro),
      ...pools.map(pool => getDataLakeSpeedMultiplier(state, pool)),
      Number(isBitrateSyncedToCapacity(state.intro)),
    ]
    const low = read(stateWithHistory([]))
    const high = read(stateWithHistory(pools))
    fc.assert(fc.property(fc.subarray(pools), fc.constantFrom(...pools), (subset, extra) => {
      const before = read(stateWithHistory(subset))
      const after = read(stateWithHistory([...new Set([...subset, extra])]))
      for (let index = 0; index < before.length; index++) {
        expect(before[index]).toBeGreaterThanOrEqual(low[index])
        expect(after[index]).toBeGreaterThanOrEqual(before[index])
        expect(after[index]).toBeLessThanOrEqual(high[index])
      }
    }), { numRuns: 200, seed: 1056 })
  })

  it('disabled achievements read every effect base even with a fully earned career', () => {
    const all = withEarned(ACHIEVEMENT_DEFINITIONS.map(def => def.id))
    ACHIEVEMENTS_FEATURE.enabled = false
    for (const [kind, spec] of Object.entries(ACHIEVEMENT_EFFECT_KINDS)) {
      expect(getAchievementEffect(all, kind)).toBe(spec.base)
    }
    expect(getAchievementProductionMultiplier(all)).toBe(1)
  })

  it('every effect names a known kind and every effect kind has a rewarded definition', () => {
    const kinds = ACHIEVEMENT_DEFINITIONS.filter(def => def.effect).map(def => def.effect.kind)
    expect(kinds.every(kind => kind in ACHIEVEMENT_EFFECT_KINDS)).toBe(true)
    expect(Object.keys(ACHIEVEMENT_EFFECT_KINDS).every(kind => kinds.includes(kind))).toBe(true)
    expect(ACHIEVEMENT_DEFINITIONS.filter(def => def.effect && !def.shortBonus).map(def => def.id)).toEqual([])
  })
  it('a Ping adds the rewarded bonus and the bonus fades at the rewarded rate', () => {
    const initial = createInitialGameState()
    const pooled = { ...initial, intro: { ...initial.intro, byteCreated: true, mainGameUnlocked: true, capacity: 8 * 1024 * 1024 } }
    const base = tapPoolBuffer(1)(pooled)
    const rewarded = tapPoolBuffer(1)({ ...pooled, achievements: { counters: {}, earned: { pressAnyKey: true, pingOfDeath: true } } })
    expect(base.intro.poolTapBonusPercents[1]).toBe(FILL_MULTIPLIER_TAP_BONUS_PERCENT)
    expect(rewarded.intro.poolTapBonusPercents[1]).toBe(PING_ACHIEVEMENT_TAP_BONUS_PERCENT)
    expect(tickFillMultiplierDecay(2)(rewarded).intro.poolTapBonusPercents[1]).toBeCloseTo(PING_ACHIEVEMENT_TAP_BONUS_PERCENT - 2 * PING_OF_DEATH_DECAY_RATE)
    expect(tickFillMultiplierDecay(2)(base).intro.poolTapBonusPercents[1]).toBeCloseTo(FILL_MULTIPLIER_TAP_BONUS_PERCENT - 2 * FILL_MULTIPLIER_TAP_DECAY_PERCENT_PER_SECOND)
  })
})

describe('withManualLinkOpened', () => {
  it('records the RTFM secret once an achievement ⓘ opens the Manual', () => {
    const state = { ...createInitialGameState(), intro: { ...createInitialGameState().intro, mainGameUnlocked: true } }
    expect(isAchievementEarned(detectAchievements(state), 'rtfm')).toBe(false)
    expect(isAchievementEarned(detectAchievements(withManualLinkOpened(state)), 'rtfm')).toBe(true)
    const earned = detectAchievements(withManualLinkOpened(state))
    expect(getAchievementStars(earned)).toBe(getAchievementStars(detectAchievements(state)))
    expect(getAchievementGroupStars(earned, 'secrets')).toMatchObject({ earned: 0, bonus: 0, total: 0 })
  })
})

describe('getAchievementProgress / getAchievementReward', () => {
  it('reports current/target for numeric conditions and null for one-shot events', () => {
    const state = { ...createInitialGameState(), globalTickspeedMultiplier: 4, purchaseLevels: { tier01: 6 }, achievements: { earned: {}, counters: { pings: 10 } } }
    expect(getAchievementProgress(state, { kind: 'counter', key: 'pings', min: 256 })).toEqual({ current: 10, target: 256 })
    expect(getAchievementProgress(state, { kind: 'clockSpeedLevel', min: 10 })).toEqual({ current: 4, target: 10 })
    expect(getAchievementProgress(state, { kind: 'tierLevel', tierId: 'tier01', min: 10 })).toEqual({ current: 5, target: 9 })
    expect(getAchievementProgress(state, { kind: 'poolsCompacted', min: 3 })).toEqual({ current: 0, target: 3 })
    expect(getAchievementProgress({ ...state, intro: { ...state.intro, poolExponentBonuses: { 1: 2, 4: 1, 5: 0 } } }, { kind: 'poolsCompacted', min: 3 })).toEqual({ current: 2, target: 3 })
    expect(getAchievementProgress({ ...state, intro: { ...state.intro, capacity: 8 } }, { kind: 'storageUnlocked' })).toEqual({ current: 0, target: 3 })
    expect(getAchievementProgress({ ...state, intro: { ...state.intro, capacity: 800 } }, { kind: 'storageUnlocked' })).toEqual({ current: 2, target: 3 })
    expect(getAchievementProgress(state, { kind: 'counter', key: 'overflowDeepOverclock', min: 1 })).toBeNull()
    expect(getAchievementProgress(state, { kind: 'counter', key: 'maxFirstOverclock', min: 6 })).toBeNull()
    expect(getAchievementProgress(state, { kind: 'clockSpeedLevel', min: 1 })).toBeNull()
    expect(getAchievementProgress(state, { kind: 'poolsCompacted', min: 1 })).toBeNull()
    expect(getAchievementProgress(state, { kind: 'overclocked' })).toBeNull()
    expect(getAchievementProgress(state, { kind: 'byteCreated' })).toBeNull()
  })

  it('short forms fall back to the long text', () => {
    expect(getAchievementShortRequirement({ short: 'S', trigger: 'Long' })).toBe('S')
    expect(getAchievementShortRequirement({ short: null, trigger: 'Long' })).toBe('Long')
    expect(getAchievementShortReward({ shortBonus: 'sb', bonus: 'b' })).toBe('sb')
    expect(getAchievementShortReward({ shortBonus: null, bonus: 'b' })).toBe('b')
    expect(getAchievementShortReward({ shortBonus: null, bonus: null })).toBeNull()
  })

  it('rewards are the bonus text, or none (stars are score, not a reward)', () => {
    expect(getAchievementReward({ bonus: null })).toBeNull()
    expect(getAchievementReward({ bonus: 'does X' })).toBe('does X')
    expect(getAchievementReward({ bonus: null, shortBonus: 'X' })).toBe('X')
    expect(getAchievementLongRequirement({ short: 'S', trigger: 'Long' })).toBe('Long')
    expect(getAchievementLongRequirement({ short: 'S', trigger: null })).toBe('S')
  })
})

describe('Jump the Queue', () => {
  const condition = ACHIEVEMENT_DEFINITIONS.find(def => def.id === 'jumpTheQueue').condition
  const [kb, mb, gb, tb] = TIER_DEFINITIONS.map(tier => tier.id)
  const readyToBuy = (state, bits = 1e15) => ({
    ...state,
    resources: { ...state.resources, [MONEY_ID]: bits },
    owned: { ...state.owned, [kb]: 1, [mb]: 0, [gb]: 0, [tb]: 0 },
    purchaseLevels: { ...state.purchaseLevels, [kb]: 3, [mb]: 3, [gb]: 3, [tb]: 1 },
    everUnlockedTierIds: { ...state.everUnlockedTierIds, [mb]: true, [gb]: true, [tb]: true },
    autobuyers: { ...state.autobuyers, [kb]: 1, [mb]: 1, [gb]: 1, [tb]: 1 },
  })
  const manuallyBuy = (tierId, mode) => withManualPurchaseMark(buyTierQuantity(tierId, 1), tierId, mode)
  const progress = state => getAchievementProgress(state, condition).current

  it('credits distinct manual starts across Purges and unlocks on the third tier', () => {
    const first = manuallyBuy(mb)(readyToBuy(createInitialGameState()))
    expect(progress(first)).toBe(1)
    expect(isAchievementEarned(first, 'jumpTheQueue')).toBe(false)

    const purged = purgeGame({ ...first, resources: { ...first.resources, [MONEY_ID]: PURGE_THRESHOLD } })
    expect(progress(purged)).toBe(1)
    const repeated = manuallyBuy(mb)(readyToBuy(purged))
    expect(progress(repeated)).toBe(1)
    const second = manuallyBuy(gb)(repeated)
    expect(progress(second)).toBe(2)
    const third = manuallyBuy(tb)(second)
    expect(progress(third)).toBe(3)
    expect(isAchievementEarned(third, 'jumpTheQueue')).toBe(true)
  })

  it('requires a successful manual start, an unlocked target autobuyer and an enabled lower-tier autobuyer with units', () => {
    const ready = readyToBuy(createInitialGameState())
    expect(progress(buyTierQuantity(mb, 1)(ready))).toBe(0)
    expect(progress(manuallyBuy(mb)({ ...ready, owned: { ...ready.owned, [mb]: 1 } }))).toBe(0)
    expect(progress(manuallyBuy(mb)({ ...ready, autobuyers: { ...ready.autobuyers, [mb]: null } }))).toBe(0)
    expect(progress(manuallyBuy(mb)({ ...ready, autobuyersEnabled: { ...ready.autobuyersEnabled, [kb]: false } }))).toBe(0)
    expect(progress(manuallyBuy(mb)({ ...ready, owned: { ...ready.owned, [kb]: 0 } }))).toBe(0)
    expect(manuallyBuy(mb)(readyToBuy(createInitialGameState(), 0))).toMatchObject({ manualPurchaseThisCycle: false })
  })

  it('checks the lower autobuyer’s actual Buy mode against the Bits available before spending', () => {
    const ready = readyToBuy(createInitialGameState(), 1e6)
    ready.purchaseLevels = { ...ready.purchaseLevels, [kb]: 4, [mb]: 1 }
    expect(manuallyBuy(mb)(ready).owned[mb]).toBe(1)
    expect(progress(manuallyBuy(mb)(ready))).toBe(0)
    expect(progress(manuallyBuy(mb, AUTOBUYER_UNIT_BATCH)(ready))).toBe(1)
  })
})

describe('Power, Purge and Reboot achievements (#1051)', () => {
  const base = () => createInitialGameState()
  const withCounters = (state, counters) => ({ ...state, achievements: { ...state.achievements, counters: { ...state.achievements.counters, ...counters } } })

  it('lifetime Purges survive Reboot and earn the Purge count achievements from far past their point', () => {
    const s = { ...base(), purge: { ...base().purge, count: 0 }, achievements: { earned: {}, counters: { pings: 0, purges: 70 } } }
    const next = detectAchievements(s)
    for (const id of ['startAllOver', 'tenTypes', 'hex10', 'bit64']) expect(isAchievementEarned(next, id)).toBe(true)
  })

  it('a Purge bumps the lifetime count, and earns Look ma, no hands only without a manual purchase', () => {
    const ready = { ...base(), resources: { ...base().resources, [MONEY_ID]: PURGE_THRESHOLD } }
    const hands = purgeGame(ready)
    expect(hands.achievements.counters.purges).toBe(1)
    expect(isAchievementEarned(hands, 'noHands')).toBe(true)
    const manual = purgeGame({ ...ready, manualPurchaseThisCycle: true })
    expect(isAchievementEarned(manual, 'noHands')).toBe(false)
    expect(manual.manualPurchaseThisCycle).toBe(false)
  })

  it('manual purchase mark is set by a successful manual buy and carried through Scale Up', () => {
    const state = { ...base(), resources: { ...base().resources, [MONEY_ID]: 1e6 } }
    const tier = TIER_DEFINITIONS[0].id
    const bought = withManualPurchaseMark(buyTierQuantity(tier, 1))(state)
    expect(bought.manualPurchaseThisCycle).toBe(true)
    const nothing = withManualPurchaseMark(buyTierQuantity(tier, 1))(base())
    expect(nothing.manualPurchaseThisCycle).toBe(false)
    expect(buyTierQuantity(tier, 1)(state).manualPurchaseThisCycle).toBe(false)
  })

  it('a Reboot records Kernels, Kernel panic (two within an hour of play) and Reformat is counted', () => {
    const ready = () => ({ ...base(), purge: { ...base().purge, points: 1e100 } })
    const first = eraGame(ready())
    expect(isAchievementEarned(first, 'offAndOn')).toBe(true)
    expect(first.achievements.counters.kernelsEarned).toBeGreaterThan(0)
    expect(isAchievementEarned(first, 'kernelPanic')).toBe(false)
    const second = eraGame({ ...first, purge: { ...first.purge, points: 1e100 }, activePlaySeconds: first.activePlaySeconds + 600 })
    expect(isAchievementEarned(second, 'kernelPanic')).toBe(true)
    const late = eraGame({ ...first, purge: { ...first.purge, points: 1e100 }, activePlaySeconds: first.activePlaySeconds + 7200 })
    expect(isAchievementEarned(late, 'kernelPanic')).toBe(false)
    expect(isAchievementEarned(resetByteFoundry(base()), 'rmRf')).toBe(true)
  })

  it('Popcorn needs 100 lifetime Kernels', () => {
    expect(isAchievementEarned(detectAchievements(withCounters(base(), { kernelsEarned: 99 })), 'popcorn')).toBe(false)
    expect(isAchievementEarned(detectAchievements(withCounters(base(), { kernelsEarned: 100 })), 'popcorn')).toBe(true)
  })

  const pendingPurge = (state = base(), money = PURGE_THRESHOLD) => ({
    ...state, resources: { ...state.resources, [MONEY_ID]: money },
  })
  const overflowPurge = state => ({
    ...state, prestigeDoublePpLevel: 6, purge: { ...state.purge, unboundedUnlocked: true },
  })

  it('Remind me later requires strictly over an hour and clears the wait on a claim', () => {
    const frozen = pendingPurge()
    const first = tickGame(REMIND_ME_LATER_SECONDS - 1)(frozen)
    const quarterSecond = tickGame(0.25)
    const hour = quarterSecond(quarterSecond(quarterSecond(quarterSecond(first))))
    expect(isAchievementEarned(hour, 'remindMeLater')).toBe(false)
    expect(hour.purge.cycleSeconds).toBe(frozen.purge.cycleSeconds)
    expect(isAchievementEarned(quarterSecond(hour), 'remindMeLater')).toBe(true)
    expect(purgeGame(first).purge.remindMeLaterWait).toBeNull()
  })

  it('allows 9% projected PP growth and restarts the wait at exactly 10%', () => {
    const halfway = tickGame(1800)(overflowPurge(pendingPurge()))
    const ninePercent = pendingPurge(halfway, 8e109)
    expect(isAchievementEarned(tickGame(1801)(ninePercent), 'remindMeLater')).toBe(true)

    const tenPercent = pendingPurge(halfway, 8e110)
    const restarted = tickGame(1801)(tenPercent)
    expect(restarted.purge.remindMeLaterWait).toEqual({ seconds: 1801, startingPp: 110 })
    expect(isAchievementEarned(restarted, 'remindMeLater')).toBe(false)
    expect(isAchievementEarned(tickGame(1800)(restarted), 'remindMeLater')).toBe(true)
  })

  it('starts a fresh window after DeGoogoled and ignores background and offline time', () => {
    const almost = tickGame(3599)(pendingPurge())
    const overflow = tickGame(2)(overflowPurge(almost))
    expect(overflow.purge.remindMeLaterWait).toEqual({ seconds: 2, startingPp: 100 })
    expect(isAchievementEarned(overflow, 'remindMeLater')).toBe(false)

    expect(tickGame(2, 1, { isActivePlay: false })(almost).purge.remindMeLaterWait).toBeNull()
    const offline = applyOfflineProgress(5)(almost)
    expect(offline.purge.remindMeLaterWait).toBeNull()
    expect(isAchievementEarned(offline, 'remindMeLater')).toBe(false)
  })

  it('discards legacy wait progress and preserves an already-earned achievement on load', () => {
    const previous = pendingPurge()
    const slot = 'tens_game_state'
    const oldSave = { ...previous, achievements: { earned: {}, counters: { purgeWaitSeconds: 60 } } }
    localStorage.setItem(slot, JSON.stringify(oldSave))
    expect(isAchievementEarned(tickGame(3599)(loadGameState()), 'remindMeLater')).toBe(false)
    localStorage.setItem(slot, JSON.stringify({
      ...oldSave, achievements: { ...oldSave.achievements, earned: { remindMeLater: true } },
    }))
    expect(isAchievementEarned(loadGameState(), 'remindMeLater')).toBe(true)
  })

  it('Compression, Zip bomb, Auto-Purge and Overflow achievements read current state', () => {
    const s = detectAchievements({ ...base(), prestigeDoublePpLevel: 6 })
    for (const id of ['lossless', 'middleOut', 'zipBomb']) expect(isAchievementEarned(s, id)).toBe(true)
    expect(isAchievementEarned(detectAchievements({ ...base(), prestigeDoublePpLevel: 4 }), 'zipBomb')).toBe(false)
    const fast = detectAchievements({ ...base(), autoPurge: 1, automationIntervalLevels: { ...base().automationIntervalLevels, purge: 100 } })
    expect(isAchievementEarned(fast, 'whileTrue')).toBe(true)
    const overflow = detectAchievements({ ...base(), purge: { ...base().purge, unboundedUnlocked: true }, resources: { ...base().resources, [MONEY_ID]: PURGE_THRESHOLD } })
    expect(isAchievementEarned(overflow, 'notABug')).toBe(true)
    expect(isAchievementEarned(detectAchievements({ ...base(), resources: { ...base().resources, [MONEY_ID]: PURGE_THRESHOLD } }), 'notABug')).toBe(false)
  })

  it('autobuyer achievements and Ping while fully automated', () => {
    const some = { ...base(), autobuyers: { ...base().autobuyers, [TIER_DEFINITIONS[0].id]: 1 } }
    expect(isAchievementEarned(detectAchievements(some), 'scriptKiddie')).toBe(true)
    expect(isAchievementEarned(detectAchievements(some), 'cronJob')).toBe(false)
    const all = { ...base(), autobuyers: Object.fromEntries(TIER_DEFINITIONS.map(t => [t.id, 1])) }
    expect(isAchievementEarned(detectAchievements(all), 'cronJob')).toBe(true)
    expect(isAchievementEarned(tapIntroBit(all), 'stillClicker')).toBe(true)
    expect(isAchievementEarned(tapIntroBit(some), 'stillClicker')).toBe(false)
  })

  it('Power achievements: page, Battery, Fusion, Turbo and Stack Overflow', () => {
    const intro = patch => ({ ...base(), intro: { ...base().intro, ...patch } })
    expect(isAchievementEarned(detectAchievements(intro({ computeCoresEverEarned: 1 })), 'powerUser')).toBe(true)
    const battery = detectAchievements(intro({ computeClusters: 1 }))
    expect(isAchievementEarned(battery, 'batteriesIncluded')).toBe(true)
    expect(isAchievementEarned(battery, 'coldFusion')).toBe(false)
    expect(isAchievementEarned(detectAchievements(intro({ computeMegacomputers: 1 })), 'coldFusion')).toBe(true)
    const boosted = activateComputeBoost('burst', 1)({ ...base(), intro: { ...base().intro, computeBoosts: {}, ...Object.fromEntries(COMPUTE_BOOST_TIER_FIELDS.map(f => [f, COMPUTE_BOOST_MAX_STACKS + 1])) } })
    expect(boosted.achievements.counters.turboBoosts).toBe(1)
    let stacked = boosted
    for (let i = 0; i < COMPUTE_BOOST_MAX_STACKS; i += 1) stacked = stackComputeBoost('burst')(stacked)
    expect(isAchievementEarned(stacked, 'stackOverflow')).toBe(true)
  })
})

describe('review follow-ups (#1199)', () => {
  it('Reboot seeds lifetime Purges and Kernels from legacy state', () => {
    const s = createInitialGameState()
    const legacy = { ...s, purge: { ...s.purge, count: 63, points: 1e100 }, eons: { balance: 99 } }
    const after = eraGame(legacy)
    expect(after.achievements.counters.purges).toBe(63)
    expect(after.achievements.counters.kernelsEarned).toBeGreaterThanOrEqual(100)
    expect(isAchievementEarned(after, 'popcorn')).toBe(true)
  })

  it('a Purge in Overflow past a Googol earns the achievement even though it resets the balance', () => {
    const s = createInitialGameState()
    const ready = { ...s, purge: { ...s.purge, unboundedUnlocked: true }, resources: { ...s.resources, [MONEY_ID]: PURGE_THRESHOLD } }
    expect(isAchievementEarned(purgeGame(ready), 'notABug')).toBe(true)
  })

  it('Power user follows the Power tab predicate (Capacity unlocks it)', () => {
    const s = createInitialGameState()
    expect(isAchievementEarned(detectAchievements({ ...s, intro: { ...s.intro, capacity: 1e12 } }), 'powerUser')).toBe(true)
  })
})

describe('review follow-ups (#1199, round 2)', () => {
  it('Popcorn counts an unspent Kernel balance on load', () => {
    const s = createInitialGameState()
    expect(isAchievementEarned(detectAchievements({ ...s, eons: { balance: 100 } }), 'popcorn')).toBe(true)
  })

  it('records Overflow on a repeat challenge completion, which awards no Purge count', () => {
    const s = createInitialGameState()
    const id = CHALLENGE_DEFINITIONS[0].id
    const inChallenge = {
      ...s,
      purge: { ...s.purge, unboundedUnlocked: true },
      challenges: { ...s.challenges, active: id, completed: { [id]: true } },
    }
    const ready = { ...inChallenge, resources: { ...inChallenge.resources, [MONEY_ID]: Math.max(PURGE_THRESHOLD, getPurgeGoalBits(inChallenge)) } }
    const next = purgeGame(ready)
    expect(next.purge.count).toBe(ready.purge.count) // a replay awards no Purge
    expect(next.achievements.counters.overflowPurges).toBe(1)
    expect(isAchievementEarned(next, 'notABug')).toBe(true)
  })

  it('records Overflow on a tick that exceeds a Googol even when Auto Overclock resets the balance in that tick', () => {
    const s = createInitialGameState()
    const ready = {
      ...s,
      purge: { ...s.purge, unboundedUnlocked: true },
      resources: { ...s.resources, [MONEY_ID]: PURGE_THRESHOLD },
      autoPurge: null,
      autoOverclock: true,
      purchaseLevels: Object.fromEntries(TIER_DEFINITIONS.map(tier => [tier.id, 6])),
      owned: { ...s.owned, ...Object.fromEntries(TIER_DEFINITIONS.map(tier => [tier.id, 1])) },
      automationAttemptBudgets: { speedUp: 1, scaleUp: 1, overclock: 1 },
    }
    const next = tickGame(120)(ready)
    expect(next.overclockLastClaimCompletedLevels).not.toBeNull() // the Overclock reset ran this tick
    expect(next.resources[MONEY_ID]).toBeLessThan(PURGE_THRESHOLD) // ...and discarded the past-Googol balance
    expect(next.achievements.counters.overflowPurges).toBe(1)
    expect(isAchievementEarned(next, 'notABug')).toBe(true)
  })
})

describe('getAchievementProductionMultiplier', () => {
  it('is 1 with no stars and adds 1% per star additively', () => {
    const base = createInitialGameState()
    expect(getAchievementProductionMultiplier(base)).toBe(1)
    const earned = { helloWorld: true, itCompiles: true, pingOfDeath: true }
    const state = { ...base, achievements: { ...base.achievements, earned } }
    expect(getAchievementProductionMultiplier(state)).toBeCloseTo(1 + 0.01 * getAchievementStars(state), 10)
    expect(getAchievementStars(state)).toBeGreaterThanOrEqual(3)
  })
})

describe('star production bonus in tickGame', () => {
  it('credits production ×(1 + 0.01 × stars) per tick', () => {
    const base = { ...createInitialGameState(), owned: { tier01: 100 }, intro: { ...createInitialGameState().intro, mainGameUnlocked: true } }
    const earned = Object.fromEntries(ACHIEVEMENT_DEFINITIONS.slice(0, 10).map(def => [def.id, true]))
    const boosted = { ...base, achievements: { ...base.achievements, earned } }
    const stars = getAchievementStars(boosted)
    expect(stars).toBeGreaterThanOrEqual(10)
    const gain = state => (tickGame(1, 1)(state).resources[MONEY_ID] ?? 0) - (state.resources[MONEY_ID] ?? 0)
    // Compare after the earned set is stable (tick may detect more achievements); the ratio must be at least the bonus.
    expect(gain(boosted)).toBeGreaterThanOrEqual(Math.floor(gain(base) * (1 + 0.01 * stars)) - 1)
    expect(gain(boosted)).toBeGreaterThan(gain(base))
  })
})

describe('isAchievementRevealed (spoiler gate)', () => {
  const def = id => ACHIEVEMENT_DEFINITIONS.find(entry => entry.id === id)
  const fresh = () => createInitialGameState()

  test('first-session achievements are revealed from the start; later groups wait for their layer', () => {
    expect(isAchievementRevealed(fresh(), def('helloWorld'))).toBe(true)
    expect(isAchievementRevealed(fresh(), def('powerUser'))).toBe(false)
    expect(isAchievementRevealed(fresh(), def('offAndOn'))).toBe(false)
    expect(isAchievementRevealed({ ...fresh(), era: { count: 1 } }, def('offAndOn'))).toBe(true)
  })

  test('an earned achievement is always revealed', () => {
    const state = { ...fresh(), achievements: { earned: { offAndOn: true }, counters: {} } }
    expect(isAchievementRevealed(state, def('offAndOn'))).toBe(true)
  })

  test('a definition reveal overrides its group, and later series steps wait for the previous step', () => {
    const main = { ...fresh(), intro: { ...fresh().intro, mainGameUnlocked: true } }
    expect(isAchievementRevealed(main, def('justGoogolIt'))).toBe(true)
    expect(isAchievementRevealed(main, def('remindMeLater'))).toBe(false)
    expect(isAchievementRevealed(main, def('tier01Bought'))).toBe(true)
    expect(isAchievementRevealed(main, def('tier02Bought'))).toBe(false)
    const withFirst = { ...main, achievements: { earned: { tier01Bought: true }, counters: {} } }
    expect(isAchievementRevealed(withFirst, def('tier02Bought'))).toBe(true)
  })

  test('reveal never affects detection', () => {
    const state = { ...fresh(), era: { count: 0 }, achievements: { earned: {}, counters: { reformats: 1 } } }
    expect(isAchievementRevealed(state, def('rmRf'))).toBe(false)
    expect(detectAchievements(state).achievements.earned.rmRf).toBe(true)
  })

  test('Patient Overclock is revealed once the last tier is bought, before any Overclock claim', () => {
    const main = { ...fresh(), intro: { ...fresh().intro, mainGameUnlocked: true } }
    expect(isAchievementRevealed(main, def('overclockStep1'))).toBe(false)
    expect(isAchievementRevealed({ ...main, purchased: { tier10: 1 } }, def('overclockStep1'))).toBe(true)
  })

  test('reveals latch: a Purge or Reformat never turns a revealed achievement back into ???', () => {
    const main = { ...fresh(), intro: { ...fresh().intro, mainGameUnlocked: true } }
    // Last tier bought this cycle (earned tier10Bought), then the cycle resets those per-cycle facts.
    const afterPurge = { ...main, achievements: { earned: { tier10Bought: true, warrantyVoid: true }, counters: {} } }
    expect(isAchievementRevealed(afterPurge, def('quettaSpent'))).toBe(true)
    expect(isAchievementRevealed(afterPurge, def('overclockStep1'))).toBe(true)
    // Reformat wipes intro (Power page facts) — the earned Power user achievement keeps the group revealed.
    const afterReformat = { ...main, achievements: { earned: { powerUser: true }, counters: {} } }
    expect(isAchievementRevealed(afterReformat, def('coldFusion'))).toBe(true)
  })

  test('Reboot achievements wait for Googol PP, but an earlier Reboot keeps them visible', () => {
    const state = fresh()
    const overflow = { ...state, purge: { ...state.purge, points: 9.9e99, unboundedUnlocked: true } }
    expect(isAchievementRevealed(overflow, def('offAndOn'))).toBe(false)
    expect(isAchievementRevealed({ ...overflow, purge: { ...overflow.purge, points: 1e100 } }, def('offAndOn'))).toBe(true)
    expect(isAchievementRevealed({ ...state, era: { ...state.era, count: 1 } }, def('offAndOn'))).toBe(true)
  })
})

describe('sleep achievements', () => {
  const ids = ['nap', 'siesta', 'sweetDreams', 'hibernate']

  test.each([
    [3, []], [4, ['nap']], [7, ['nap']], [8, ['nap', 'siesta']],
    [15, ['nap', 'siesta']], [16, ['nap', 'siesta', 'sweetDreams']],
    [23, ['nap', 'siesta', 'sweetDreams']], [24, ids],
  ])('unlocks the correct achievements at %i whole hours away', (hours, expected) => {
    const initial = createInitialGameState()
    const current = detectAchievements({ ...initial, achievements: { earned: {}, counters: { longestSleepHours: hours } } })
    expect(ids.filter(id => isAchievementEarned(current, id))).toEqual(expected)
  })

  it('measures the actual absence even though the starting payout cap is 4 hours', () => {
    const initial = createInitialGameState()
    expect(getMaxOfflineSeconds(initial)).toBe(4 * 3600)
    const after = applyOfflineProgress(24 * 3600)(initial)
    expect(after.achievements.counters.longestSleepHours).toBe(24)
    expect(ids.every(id => isAchievementEarned(after, id))).toBe(true)
  }, 15000)

  it('does not add separate naps together', () => {
    const nap = applyOfflineProgress(2 * 3600)
    const after = nap(nap(createInitialGameState()))
    expect(after.achievements.counters.longestSleepHours).toBe(2)
    expect(isAchievementEarned(after, 'nap')).toBe(false)
  }, 15000)

  it('does not infer 24 hours from the old cap counter', () => {
    const initial = createInitialGameState()
    const legacy = { ...initial, achievements: { earned: {}, counters: { fullSleeps: 1 } } }
    expect(isAchievementEarned(detectAchievements(legacy), 'hibernate')).toBe(false)
  })
})

describe('reward carriers for the achievements that became secrets (#1349)', () => {
  it('Broadband: earned at the fifth lifetime Reformat', () => {
    const at = reformats => detectAchievements({ ...createInitialGameState(), achievements: { earned: {}, counters: { pings: 0, reformats } } })
    expect(isAchievementEarned(at(BROADBAND_REFORMATS - 1), 'broadband')).toBe(false)
    expect(isAchievementEarned(at(BROADBAND_REFORMATS), 'broadband')).toBe(true)
  })

  it('DevOps: earned once every global automation is unlocked, Auto-Purge last', () => {
    const flags = { autoGlobalTickspeed: true, autoXpTickspeed: true, autoScaleUp: true, autoOverclock: true }
    const allButPurge = { ...createInitialGameState(), ...flags, autoPurge: null }
    expect(isAchievementConditionMet(allButPurge, { kind: 'allGlobalAutomations' })).toBe(false)
    expect(isAchievementConditionMet({ ...allButPurge, autoScaleUp: false, autoPurge: 1 }, { kind: 'allGlobalAutomations' })).toBe(false)
    expect(isAchievementEarned(detectAchievements({ ...allButPurge, autoPurge: 1 }), 'devOps')).toBe(true)
  })

  it('Press any key: the third Ping step, earned at its Ping count', () => {
    const at = pings => detectAchievements({ ...createInitialGameState(), achievements: { earned: { helloWorld: true, pingOfDeath: true }, counters: { pings } } })
    expect(isAchievementEarned(at(PRESS_ANY_KEY_PINGS - 1), 'pressAnyKey')).toBe(false)
    expect(isAchievementEarned(at(PRESS_ANY_KEY_PINGS), 'pressAnyKey')).toBe(true)
  })
})

describe('Challenges group triggers', () => {
  const withChallenges = patch => {
    const base = createInitialGameState()
    return detectAchievements({ ...base, challenges: { ...base.challenges, ...patch } })
  }
  const earnedIds = state => Object.keys(state.achievements.earned ?? {})
  test.each([
    ['howHardCanItBe', { enteredCount: 1 }],
    ['altF4', { exitedCount: 1 }],
    ['f1ForHelp', { completed: { F1: true } }],
    ['outOfMemory', { completed: { F8: true } }],
    ['blueScreen', { bitRotLosses: 1 }],
    ['f5f5f5', { run: { ...createInitialGameState().challenges.run, refreshes: 3 } }],
    ['f13Exists', { completed: { F13: true } }],
  ])('%s is earned from the challenge record', (id, patch) => {
    expect(earnedIds(withChallenges(patch))).toContain(id)
    expect(earnedIds(withChallenges({}))).not.toContain(id)
  })

  it('does not count Restart-resettable progress below three refreshes, or completing only part of F1-F12', () => {
    expect(earnedIds(withChallenges({ run: { ...createInitialGameState().challenges.run, refreshes: 2 } }))).not.toContain('f5f5f5')
    const eleven = Object.fromEntries(Array.from({ length: 11 }, (_, i) => [`F${i + 1}`, true]))
    expect(earnedIds(withChallenges({ completed: eleven }))).not.toContain('functionRow')
    expect(earnedIds(withChallenges({ completed: { ...eleven, F12: true } }))).toContain('functionRow')
    expect(earnedIds(withChallenges({ completed: { F12: true } }))).not.toContain('f13Exists')
  })

  it('entering then exiting an already-completed challenge earns How hard can it be? and Alt+F4 immediately', () => {
    const base = createInitialGameState()
    const ready = { ...base, purge: { ...base.purge, count: 1000 }, autobuyers: Object.fromEntries(TIER_DEFINITIONS.map(t => [t.id, 1])), challenges: { ...base.challenges, completed: { F2: true } } }
    const entered = enterChallenge('F2')(ready)
    expect(entered).not.toBe(ready)
    expect(earnedIds(entered)).toContain('howHardCanItBe')
    expect(earnedIds(entered)).not.toContain('altF4')
    expect(earnedIds(exitChallenge(entered))).toContain('altF4')
  })

  it('stays hidden until the Challenges page is revealed', () => {
    const group = ACHIEVEMENT_GROUPS.find(g => g.id === 'factoryChallenges')
    expect(group.reveal).toEqual({ kind: 'challengesPageUnlocked' })
  })
})

describe("Moore's Law", () => {
  const fresh = () => createInitialGameState()
  const ready = (state, playSeconds) => {
    // Scale Up reads the current target tier's completed levels.
    const tierId = TIER_DEFINITIONS[state.scaleUpTargetTierIndex ?? 0].id
    return { ...state, purchaseLevels: { ...state.purchaseLevels, [tierId]: getScaleUpRequirement(state) + 1 }, activePlaySeconds: playSeconds }
  }
  it('needs two Scale Ups within 18 s of active play; a slow second one only re-arms the window', () => {
    const first = scaleUpGame(ready(fresh(), 100))
    expect(first.achievements.counters.lastScaleUpPlaySeconds).toBe(100)
    expect(isAchievementEarned(first, 'mooresLaw')).toBe(false)
    const slow = scaleUpGame(ready(first, 119))
    expect(isAchievementEarned(slow, 'mooresLaw')).toBe(false)
    const quick = scaleUpGame(ready(slow, 137))
    expect(isAchievementEarned(quick, 'mooresLaw')).toBe(true)
  })
  it('Auto Scale Up never counts, however little active play separates the runs', () => {
    const auto = state => tickGame(1, 1, { isActivePlay: false })({ ...ready(state, 500), autoScaleUp: true, autoScaleUpEnabled: true, automationAttemptBudgets: { ...state.automationAttemptBudgets, scaleUp: 1e6 }, automationTimers: {} })
    const second = auto(auto({ ...fresh(), achievements: { ...fresh().achievements, counters: { lastScaleUpPlaySeconds: 500 } } }))
    expect(second.scaleUpCount).toBeGreaterThan(0)
    expect(isAchievementEarned(second, 'mooresLaw')).toBe(false)
  })
  it('a refused Scale Up records nothing', () => {
    const refused = scaleUpGame({ ...fresh(), activePlaySeconds: 50 })
    expect(refused.achievements.counters.lastScaleUpPlaySeconds).toBeUndefined()
  })
  it('stays hidden until Scale Up itself is revealed, so its trigger never spoils Scale Up', () => {
    const def = ACHIEVEMENT_DEFINITIONS.find(d => d.id === 'mooresLaw')
    const factory = { ...fresh(), intro: { ...fresh().intro, mainGameUnlocked: true } }
    expect(isAchievementRevealed(factory, def)).toBe(false)
    expect(isAchievementRevealed({ ...factory, guides: { ...factory.guides, scaleUpRevealed: true } }, def)).toBe(true)
  })
})
