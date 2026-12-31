import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import * as rules from '../src/economy/purgeEconomyRules.js'
import * as mechanics from '../src/economy/purgeEconomy.js'
import * as core from '../src/index.js'

const golden=JSON.parse(readFileSync(new URL('./fixtures/purge-economy.json',import.meta.url)))
const close=(actual,expected)=>{
  if (!Number.isFinite(actual)||!Number.isFinite(expected)||actual===0||expected===0||Number.isSafeInteger(expected)) assert.equal(actual,expected)
  else assert.ok(Math.abs(actual-expected)<=8*Number.EPSILON*Math.abs(expected), `${actual} != ${expected}`)
}
const checkTransition=(before,actual,want)=>{
  assert.equal(actual===before,want.same)
  assert.deepEqual(actual,want.after)
}
test('Purge economy exports and registry are shared unchanged',()=>{
  assert.deepEqual({...rules},golden.registry)
  for(const [name,value] of Object.entries({...rules,...mechanics})) assert.equal(core[name],value)
  assert.equal(mechanics.getPrestigeDoublePpHalvingLevels(),golden.halving)
})
test('baseline award, compression, geometry and speed vectors remain exact',()=>{
  for(const row of golden.awards){
    const calls=[]
    const m=mechanics.createPurgeEconomyMechanics((state,kind)=>{calls.push([state,kind]);return row.effect})
    assert.equal(m.getPrestigePointsAwarded(row.money,row.level,row.unbounded,row.state),row.award)
    assert.deepEqual(calls,row.money>=core.PURGE_THRESHOLD?[[row.state,'purgePointAward']]:[])
  }
  for(const row of golden.geometry){
    assert.equal(mechanics.getMoneyExponent(row.money),row.exponent)
    assert.equal(mechanics.getXpMilestoneExponent(row.money),row.xp)
    assert.equal(mechanics.getPurgePercent(row.money),row.purge)
    assert.equal(mechanics.getPurgePercent(row.money,8e110),row.custom)
    close(mechanics.getNextBytePowerProgressFraction(row.money),row.progress)
  }
  for(const row of golden.compression){
    close(mechanics.getPrestigePowersPerPp(row.level),row.powers)
    close(mechanics.getPrestigePpPerPower(row.level),row.pp)
    close(mechanics.getPrestigeDoublePpUpgradeCost(row.level),row.cost)
  }
  for(const row of golden.speed){
    const m=mechanics.createPurgeEconomyMechanics((state,kind)=>{assert.equal(state,row.state);assert.equal(kind,'purgeSpeedBonus');return row.effect})
    assert.equal(m.getPrestigeBonusTenths(row.count,row.state),row.tenths)
    close(m.getPrestigeProductionMultiplier(row.count,row.unlocked,row.state),row.multiplier)
  }
})
test('baseline purchase and XP-watermark transitions preserve state and no-op identity',()=>{
  for(const row of golden.purchases){
    const state=structuredClone(row.state)
    assert.equal(mechanics.isPrestigeSpeedBonusUnlocked(state),row.unlocked)
    checkTransition(state,mechanics.buyPrestigeDoublePp(state),row.compression)
    checkTransition(state,mechanics.buyPrestigeSpeedBonus(state),row.speed)
    assert.deepEqual(state,row.state)
  }
  for(const row of golden.milestones){
    const purge=structuredClone(row.purge)
    checkTransition(purge,mechanics.checkMilestones(row.resources,purge),row.result)
    assert.deepEqual(purge,row.purge)
  }
})
