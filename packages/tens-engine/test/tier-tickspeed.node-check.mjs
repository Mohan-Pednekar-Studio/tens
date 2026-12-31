import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import * as rules from '../src/economy/tierTickspeedRules.js'
import * as ticks from '../src/economy/tierTickspeed.js'
import * as core from '../src/index.js'
const decode=(key,value)=>value&&typeof value==='object'&&Object.hasOwn(value,'nonfinite')?Number(value.nonfinite):value
const golden=JSON.parse(readFileSync(new URL('./fixtures/tier-tickspeed.json',import.meta.url)),decode)
const close=(actual,expected)=>{
  if (!Number.isFinite(actual)||!Number.isFinite(expected)||actual===0||expected===0||Number.isSafeInteger(expected)) assert.equal(actual,expected)
  else assert.ok(Math.abs(actual-expected)<=16*Number.EPSILON*Math.abs(expected),`${actual} != ${expected}`)
}
test('tier tickspeed rules and base delivery getter retain exact identities',()=>{
  for(const [name,value] of Object.entries(golden.registry)) assert.equal(rules[name],value)
  for(const [name,value] of Object.entries({...rules,...ticks})) assert.equal(core[name],value)
  for(const row of golden.basePeriods) assert.equal(rules.getTierBaseTickSpeedSeconds(row.tierId),row.actual)
})
test('source-derived tier price, spend and retained-unit requirements are unchanged',()=>{
  for(const row of golden.base) close(ticks.getTickspeedMultiplierBaseCost(row.index),row.cost)
  for(const row of golden.costs){
    close(ticks.getTickspeedMultiplierCost(row.tierId,row.level),row.cost)
    close(ticks.getTickspeedMultiplierSpend(row.tierId,row.level),row.spend)
    close(ticks.getTickspeedMultiplierRequirement(row.tierId,row.level),row.requirement)
  }
})
test('compounded tier delivery and final-tier XP arithmetic match protected vectors',()=>{
  for(const row of golden.multipliers)close(ticks.getTickspeedProductionMultiplier(row.level,row.step),row.actual)
  for(const row of golden.xp){
    close(ticks.getLastTierXpTickspeedMultiplier(row.amount),row.multiplier)
    assert.equal(ticks.getLastTierXpTickspeedMinConsumption(row.amount),row.min)
  }
})
test('all existing Challenge period/progress rules and finite guard replay source-derived callback values',()=>{
  for(const row of golden.periods){
    const state=structuredClone(golden.states[row.stateIndex])
    const m=ticks.createTierTickspeedMechanics({
      getChallengeClockSpeedMultiplier:value=>{assert.equal(value,state);return row.global},
      getTierAchievementDeliveryMultiplier:(value,tierId)=>{assert.equal(value,state);assert.equal(tierId,row.tierId);return row.delivery}
    })
    close(m.getEffectiveTierTickSpeedSeconds(state,row.tierId),row.period)
    assert.ok(Number.isFinite(row.period)&&row.period>0)
    for(const progress of row.progress) assert.equal(m.getTierProductionProgressPercent(state,row.tierId,progress.previous,progress.elapsed),progress.value)
    assert.deepEqual(state,golden.states[row.stateIndex])
  }
})
