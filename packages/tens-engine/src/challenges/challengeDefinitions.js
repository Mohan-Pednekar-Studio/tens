import { TIER_DEFINITIONS } from '../economy/tierDefinitions.js'
import { BITS_PER_BYTE, PURGE_THRESHOLD } from '../economy/currencyRules.js'

// ── Challenge mode (epic #1037) ───────────────────────────────────────────────────────────────────
// F25 "Scope Creep" raises the Purge goal to this many Bytes (retuned by #1043), expressed
// in Bits like PURGE_THRESHOLD.
export const SCOPE_CREEP_GOAL_BYTES_EXPONENT = 120
export const SCOPE_CREEP_PURGE_GOAL = 10 ** SCOPE_CREEP_GOAL_BYTES_EXPONENT * BITS_PER_BYTE
export const CHALLENGE_LAYER_FACTORY = 'F'
// Automation kinds a challenge can target (which interval-level map gates its speed upgrades):
// 'tierAutobuyer' → autobuyerIntervalLevels[tierId], 'tierTickspeed' → tierTickspeedIntervalLevels[tierId],
// 'global' → automationIntervalLevels[key] (key in AUTOMATION_INTERVAL_CONFIG).
// `effect` names the one run rule the engine applies while the challenge is active.
// `levers` (optional) are run-wide nerfs on top of the named `effect`, all active only during the challenge:
// `production` × every tier's output, `clockSpeedPower` / `scaleUpPower` raise the Accelerate / per-tier Scale Up
// multiplier to that power (<1 weakens it; 0 removes it), `costMultiplier` × every tier's purchase cost (Factory purchases only; the Foundry's automatic Kilobytes conversion is not repriced).
const tierChallenge = (index, code, kind, codename, effect, rule, levers = {}) => ({
  id: code, layer: CHALLENGE_LAYER_FACTORY,
  target: `${kind === 'tierTickspeed' ? '⚙ ' : ''}${TIER_DEFINITIONS[index].name}`,
  codename, automation: { kind, key: TIER_DEFINITIONS[index].id }, effect, rule, goal: PURGE_THRESHOLD, levers,
})
const RAW_CHALLENGE_DEFINITIONS = [
  tierChallenge(0, 'F1', 'tierAutobuyer', 'Half Duplex', 'halfDuplex', 'Kilobytes produce at half speed.', { clockSpeedPower: 0.85 }),
  tierChallenge(1, 'F2', 'tierAutobuyer', 'Write Lock', 'writeLock', 'Buying Megabytes pauses production briefly.', { scaleUpPower: 0.9 }),
  tierChallenge(2, 'F3', 'tierAutobuyer', 'Cascade Delete', 'cascadeDelete', 'Buying Gigabytes resets lower tiers\' owned counts.', { costMultiplier: 3 }),
  tierChallenge(3, 'F4', 'tierAutobuyer', 'Premium Tier', 'premiumTier', 'Terabytes cost ×1000.', { clockSpeedPower: 0.85 }),
  tierChallenge(4, 'F5', 'tierAutobuyer', 'Hard Refresh', 'hardRefresh', 'Petabytes owned resets every 10s.'),
  tierChallenge(5, 'F6', 'tierAutobuyer', 'Address Space', 'addressSpace', 'Exabytes is the top tier.', { scaleUpPower: 2, clockSpeedPower: 1.5 }),
  tierChallenge(6, 'F7', 'tierAutobuyer', 'Single Instance', 'singleInstance', 'Scale Up never doubles Zettabytes.', { costMultiplier: 3 }),
  tierChallenge(7, 'F8', 'tierAutobuyer', 'Memory Leak', 'memoryLeak', 'Yottabytes lose 1% owned per second.'),
  tierChallenge(8, 'F9', 'tierAutobuyer', 'Bit Rot', 'bitRot', 'Corruption grows exponentially; if it passes your Bits, the cycle restarts.', { scaleUpPower: 0.85 }),
  tierChallenge(9, 'F10', 'tierAutobuyer', 'Flat Rate', 'flatRate', 'Quettabytes get no level multiplier.'),
  tierChallenge(0, 'F11', 'tierTickspeed', 'Clock Gated', 'clockGated', 'Kilobytes tickspeed disabled.', { clockSpeedPower: 0.4 }),
  tierChallenge(1, 'F12', 'tierTickspeed', 'Half Step', 'halfStep', 'Megabytes tickspeed gives 5% per level, not 10%.', { scaleUpPower: 0.75 }),
  tierChallenge(2, 'F13', 'tierTickspeed', 'Clock Skew', 'clockSkew', 'Gigabytes delivery period ×2.', { costMultiplier: 10 }),
  tierChallenge(3, 'F14', 'tierTickspeed', 'Rate Limit', 'rateLimit', 'Terabytes tickspeed capped at +3 levels.', { scaleUpPower: 0.65, costMultiplier: 3 }),
  tierChallenge(4, 'F15', 'tierTickspeed', 'Clock Drift', 'clockDrift', 'Petabytes tickspeed loses a level every 10 min.', { clockSpeedPower: 0.75, costMultiplier: 10 }),
  tierChallenge(5, 'F16', 'tierTickspeed', 'Egress Fees', 'egressFees', 'Exabytes tickspeed levels cost one level more.', { costMultiplier: 20 }),
  tierChallenge(6, 'F17', 'tierTickspeed', 'Noisy Neighbour', 'noisyNeighbour', 'Each Zettabytes tickspeed level slows other tiers 2%.', { production: 0.5, clockSpeedPower: 0.75 }),
  tierChallenge(7, 'F18', 'tierTickspeed', 'Daisy Chain', 'daisyChain', 'Yottabytes tickspeed capped at Zettabytes\' level.', { scaleUpPower: 0.6 }),
  tierChallenge(8, 'F19', 'tierTickspeed', 'Duty Cycle', 'dutyCycle', 'Ronnabytes tickspeed alternates 30 s on, 30 s off.', { clockSpeedPower: 0.25 }),
  tierChallenge(9, 'F20', 'tierTickspeed', 'Burn Rate', 'burnRate', 'Quettabytes tickspeed spends its full requirement.', { production: 0.5, scaleUpPower: 0.75, costMultiplier: 3 }),

  { id: 'F21', layer: CHALLENGE_LAYER_FACTORY, target: 'Accelerate', codename: 'Base Clock', automation: { kind: 'global', key: 'speedUp' }, effect: 'clockSpeedDisabled', rule: 'Accelerate is disabled.', goal: PURGE_THRESHOLD, levers: { costMultiplier: 30 } },
  { id: 'F22', layer: CHALLENGE_LAYER_FACTORY, target: 'Scale Up', codename: 'Scale Out', automation: { kind: 'global', key: 'scaleUp' }, effect: 'scaleUpNoDoubling', rule: 'Scale Up doubles nothing.', goal: PURGE_THRESHOLD },
  { id: 'F23', layer: CHALLENGE_LAYER_FACTORY, target: 'Restage', codename: 'Code Freeze', automation: { kind: 'global', key: 'restage' }, effect: 'restageDisabled', rule: 'Restage disabled.', goal: PURGE_THRESHOLD, levers: { costMultiplier: 250 } },
  { id: 'F24', layer: CHALLENGE_LAYER_FACTORY, target: 'Overclock', codename: 'Stock Cooling', automation: { kind: 'global', key: 'overclock' }, effect: 'overclockDisabled', rule: 'Overclock is disabled.', goal: PURGE_THRESHOLD, levers: { scaleUpPower: 0.5, clockSpeedPower: 0.5, costMultiplier: 40 } },
  { id: 'F25', layer: CHALLENGE_LAYER_FACTORY, target: 'Purge', codename: 'Scope Creep', automation: { kind: 'global', key: 'purge' }, effect: 'raisedGoal', rule: 'Higher Purge goal; no freeze at 1 Googol.', goal: SCOPE_CREEP_PURGE_GOAL, levers: { clockSpeedPower: 0.5, costMultiplier: 30 } },
]
// Player-facing text for a challenge's run-wide levers, appended to its rule.
const describeLevers = ({ production, clockSpeedPower, scaleUpPower, costMultiplier } = {}) => [
  production != null && `Production ×${production}.`,
  clockSpeedPower != null && `Accelerate ^${clockSpeedPower}.`,
  scaleUpPower != null && `Scale Up ^${scaleUpPower}.`,
  costMultiplier != null && `Costs ×${costMultiplier}.`,
].filter(Boolean)
export const CHALLENGE_DEFINITIONS = RAW_CHALLENGE_DEFINITIONS.map(def => {
  const rules = [def.rule, ...describeLevers(def.levers)]
  return { ...def, rules, rule: rules.join(' ') }
})
// Challenge numbers (retuned by #1043 against the maintainer's bands: F1–F10 1–2×, F11–F20 2–10×, F21–F25 10–100×). All rules apply only while their challenge is active.
export const HALF_DUPLEX_PRODUCTION_MULTIPLIER = 0.5 // F1
export const WRITE_LOCK_HALT_SECONDS = 10 // F2
export const PREMIUM_TIER_COST_MULTIPLIER = 1000 // F4
export const HARD_REFRESH_INTERVAL_SECONDS = 10 // F5
export const ADDRESS_SPACE_TIER_COUNT = 6 // F6
export const MEMORY_LEAK_RATE_PER_SECOND = 0.01 // F8
export const BIT_ROT_GRACE_SECONDS = 120 // F9: no corruption for this long after a cycle starts
export const BIT_ROT_BASE_CORRUPTION = 1000 // F9: corruption (Bits) when the grace period ends
export const BIT_ROT_DOUBLING_SECONDS = 30 // F9: corruption doubles this often
export const BIT_ROT_CORRUPTION_CAP = 1e6 // F9: cap, so the threat belongs to the early part of a run
export const BIT_ROT_DISK_RELIEF = 10 // F9: corruption ÷ this per Foundry Disk ladder size beyond the first
export const HALF_STEP_PRODUCTION_STEP = 0.05 // F12 (normally TICKSPEED_PRODUCTION_STEP = 0.1)
export const CLOCK_SKEW_PERIOD_MULTIPLIER = 2 // F13
export const RATE_LIMIT_MAX_LEVELS_ABOVE_BASELINE = 3 // F14
export const CLOCK_DRIFT_INTERVAL_SECONDS = 600 // F15
export const NOISY_NEIGHBOUR_PERIOD_STEP = 0.02 // F17
export const DUTY_CYCLE_WINDOW_SECONDS = 30 // F19
export const CHALLENGE_BY_ID = Object.fromEntries(CHALLENGE_DEFINITIONS.map(def => [def.id, def]))
// The only rollout switch: a challenge gates upgrades and can be entered only while its id is in this
// set. Each slice of epic #1037 adds its challenges here when it merges; tests add/remove ids.
export const LIVE_CHALLENGE_IDS = new Set(CHALLENGE_DEFINITIONS.map(def => def.id))

// A challenge unlocks at this multiple of its target automation's unlock Purge count (engine.js's
// getChallengeUnlockPurges): tier01's F1 at Purge 5, F21 (Accelerate, automation at 8) at 40.
export const CHALLENGE_UNLOCK_PURGE_MULTIPLIER = 5
