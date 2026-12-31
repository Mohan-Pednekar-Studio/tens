import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import * as rules from '../src/state/offlineRules.js'
import * as offline from '../src/state/offlinePolicy.js'
import * as core from '../src/index.js'
const golden=JSON.parse(readFileSync(new URL('./fixtures/offline-policy.json',import.meta.url)))
const effectFor=(policy,kind)=>kind==='sleepSpeed'?policy.speedMultiplier:policy.fullSpeedThresholdSeconds
test('offline rule constants, cap-cost array and package exports retain identity',()=>{
  assert.deepEqual({...rules},golden.registry)
  assert.equal(offline.SLEEP_MODE_CAP_MAX_LEVEL,golden.maxLevel)
  for(const [name,value] of Object.entries({...rules,...offline})) assert.equal(core[name],value)
})
test('baseline cap purchases preserve the prior gate, cost, no-op and untouched fields',()=>{
  for(const row of golden.purchases){
    const state=structuredClone(row.state)
    assert.equal(offline.getSleepModeCapLevel(state),row.level)
    assert.equal(offline.getMaxOfflineSeconds(state),row.cap)
    assert.equal(offline.isSleepModeCapRaisable(state),row.raisable)
    assert.equal(offline.getSleepModeCapUpgradeCost(row.level),row.cost)
    const actual=offline.buySleepModeCapUpgrade(state)
    assert.equal(actual===state,row.same)
    assert.deepEqual(actual,row.actual)
    assert.deepEqual(state,row.state)
  }
})
test('offline timing, malformed receipt guard and exact credited-second top-ups match protected source vectors',()=>{
  for(const row of golden.effective) assert.equal(offline.getOfflineEffectiveSeconds(row.seconds,row.cap,row.policy),row.actual)
  for(const row of golden.bonus) assert.equal(offline.getOfflineRewardBonusSeconds(row.seconds,row.cap,row.granted),row.actual)
  for(const bad of [NaN,Infinity,-Infinity,0.1,-1,Number.MAX_SAFE_INTEGER+1]) assert.equal(offline.getOfflineRewardBonusSeconds(3600,14400,bad),0)
  assert.equal(offline.getOfflineRewardBonusSeconds(3600,NaN),0)
})
test('capture the live earned policy exactly once per effect and freeze the resulting plan',()=>{
  for(const row of golden.plans){
    const policy={speedMultiplier:row.actual.speedMultiplier,fullSpeedThresholdSeconds:row.actual.fullSpeedThresholdSeconds}
    const calls=[]
    const m=offline.createOfflinePolicy((state,kind)=>{calls.push([state,kind]);return effectFor(policy,kind)})
    const actual=m.getOfflineProgressPlan(row.seconds,row.state)
    assert.deepEqual(actual,row.actual)
    assert.equal(Object.isFrozen(actual),row.frozen)
    assert.deepEqual(calls,[[row.state,'sleepSpeed'],[row.state,'sleepFullSpeed']])
  }
  for(const row of golden.policy){
    const m=offline.createOfflinePolicy((state,kind)=>{assert.equal(state,row.state);return effectFor(row.policy,kind)})
    assert.deepEqual(m.getOfflineProgressPolicy(row.state),row.policy)
  }
})
