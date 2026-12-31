import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'
import * as core from '../src/index.js'
import * as rules from '../src/compute/mergeRules.js'
import * as transitions from '../src/compute/mergeTransitions.js'

const golden = JSON.parse(readFileSync(new URL('./compute-merge-baseline-vectors.json', import.meta.url)))
const check = (state, actual, expected) => {
  assert.equal(actual === state, expected.same)
  assert.deepEqual(actual, expected.after)
}

test('Power ladder rules retain exact registries and barrel identities', () => {
  for (const [name, value] of Object.entries({...rules, ...transitions})) assert.strictEqual(core[name], value)
  assert.deepEqual({...rules}, golden.registry)
  assert.equal(rules.COMPUTE_MERGE_BOUNDARIES.length, 9)
  assert.equal(rules.COMPUTE_BOOST_TIER_FIELDS.length, 10)
  for (const [i, boundary] of rules.COMPUTE_MERGE_BOUNDARIES.entries()) {
    assert.equal(boundary.inputField, rules.COMPUTE_BOOST_TIER_FIELDS[i])
    assert.equal(boundary.outputField, rules.COMPUTE_BOOST_TIER_FIELDS[i + 1])
  }
})

test('all nine boundaries preserve old cap, Charger progress, manual/legacy transitions, and exact no-op identity', () => {
  for (const row of golden.rows) {
    const {i, keys, elapsed, selectors} = row
    const state = structuredClone(row.s)
    const b = rules.COMPUTE_MERGE_BOUNDARIES[i]
    assert.deepEqual({
      progress: transitions.getChargerUnlockProgress(state,b.autoFlagField),
      reserves: transitions.getComputeReserveHeld(state,i+1),
      cap: transitions.getComputeFieldEffectiveCap(state,b.outputField),
      room: transitions.getComputeEntityFieldRoom(state,i+1),
      auto: transitions.isComputeEntityAutoMergeUnlocked(state,i+1),
      charging: transitions.isComputeCharging(state,i),
      seconds: transitions.getComputeChargeSeconds(state,i),
      transfers: transitions.getComputeChargeTransfers(state,i),
    }, selectors)
    check(state, transitions[keys.merge](state), row.merge)
    check(state, transitions[keys.enable](state), row.enable)
    assert.equal(transitions[keys.unlock](state),row.unlock)
    check(state, transitions[keys.start](state), row.start)
    assert.equal(transitions[keys.available](state),row.available)
    check(state, transitions.tickComputeCharges(elapsed)(state), row.charge)
    assert.deepEqual(state,row.s)
  }
  check(golden.multiState,transitions.tickComputeCharges(8)(golden.multiState),golden.multi)
})

test('all nine reserve timers keep original lazy duration, auto-start, clamping, pause, and completion', () => {
  for (const row of golden.rows) {
    const {i, elapsed, duration} = row
    const state = structuredClone(row.s)
    const b = rules.COMPUTE_MERGE_BOUNDARIES[i]
    let calls = 0
    const tick = transitions.createComputeMergeBoundaryTicker((s,index) => {
      calls += 1
      assert.strictEqual(s,state)
      assert.equal(index,i)
      return duration
    })
    check(state,tick(elapsed,b.inputField,b.outputField,b.autoFlagField,b.timerField,i)(state),row.tick)
    const shouldReadDuration = (state.intro?.[b.timerField] ?? 0) > 0 ||
      (Boolean(state.intro?.[b.autoFlagField]) && (state.computeAutoChargeEnabled ?? true) &&
        !transitions.isComputeCharging(state,i) && (state.intro?.[b.inputField] ?? 0) >= rules.COMPUTE_ENTITY_AUTO_MERGE_CAP)
    assert.equal(calls, shouldReadDuration ? 1 : 0)
    assert.deepEqual(state,row.s)
  }
})
