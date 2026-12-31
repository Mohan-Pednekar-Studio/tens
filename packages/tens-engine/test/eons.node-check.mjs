import assert from 'node:assert/strict'
import test from 'node:test'
import {readFileSync} from 'node:fs'
import * as core from '../src/index.js'
import * as e from '../src/economy/eonPurchases.js'
import * as rules from '../src/economy/eonRules.js'
const golden=JSON.parse(readFileSync(new URL('./eons-baseline-vectors.json',import.meta.url)))

function expectedScalar(actual, expected) {
  if (expected==='Infinity') assert.equal(actual,Infinity)
  else if (Number.isSafeInteger(expected)) assert.equal(actual,expected)
  else assert.ok(Number.isFinite(actual) && Math.abs(actual-expected)<=8*Number.EPSILON*Math.abs(expected))
}

test('Eon contracts keep exact registry singleton and literal pricing',()=>{
  for (const [name,value] of Object.entries({...e,...rules})) assert.strictEqual(core[name],value)
  assert.deepEqual(rules.EON_UPGRADE_DEFINITIONS,golden.definitions)
  assert.equal(Object.getPrototypeOf(rules.EON_UPGRADE_BY_ID),null)
  rules.EON_UPGRADE_DEFINITIONS.forEach(def=>assert.strictEqual(rules.EON_UPGRADE_BY_ID[def.id],def))
  assert.deepEqual([rules.HYPERSCALER_EON_COST_BASE,rules.HYPERSCALER_EON_COST_MULTIPLIER,rules.EON_AMPLIFIER_AWARD_BASE,rules.AUTO_HYPERSCALER_EON_COST],golden.rules)
  for(const v of golden.scalar){
    const level=Math.max(0,v.level)
    const actual=e.getEonsAwarded({eonsUpgrades:{eonAmplifierLevel:v.level}})
    assert.equal(actual,10**level)
    expectedScalar(actual,v.award)
    assert.equal(e.getHyperscalerEonCost(v.level),1*(10**level))
    expectedScalar(e.getHyperscalerEonCost(v.level),v.hyperscalerCost)
    for (const [id,cost] of v.upgradeCosts){
      const def=rules.EON_UPGRADE_BY_ID[id]
      assert.equal(e.getEonUpgradeCost(id,v.level),def?def.costBase*(def.costGrowth**level):Infinity)
      expectedScalar(e.getEonUpgradeCost(id,v.level),cost)
    }
  }
  for(const invalid of [NaN,Infinity,-Infinity,undefined,null]){
    assert.equal(e.getEonsAwarded({eonsUpgrades:{eonAmplifierLevel:invalid}}),1)
    assert.equal(e.getHyperscalerEonCost(invalid),1)
  }
  for(const id of ['missing','constructor','__proto__','toString']) assert.equal(rules.EON_UPGRADE_BY_ID[id],undefined)
})

test('all pre-extraction Eon purchase/saturation/auto purchase state vectors are unchanged',()=>{
  for (const v of golden.states){
    const state=structuredClone(v.state)
    const operations=[
      [e.buyHyperscaler,state=>e.canBuyHyperscaler(state),v.hyperscaler],
      [e.buyAutoHyperscaler,state=>e.canBuyAutoHyperscaler(state),v.autoUnlock],
      [e.tickAutoHyperscaler,()=>true,v.autoTick],
      [e.setAutoHyperscalerEnabled(false),()=>true,v.toggle]
    ]
    for(const [operation,allowed,expected] of operations){
      const next=operation(state)
      assert.deepEqual(next,expected)
      assert.strictEqual(next.outside,state.outside)
      if(!allowed(state)) assert.strictEqual(next,state)
    }
    for(const u of v.upgrades){
      assert.equal(e.getEonUpgradeLevel(state,u.id),u.level)
      assert.equal(e.isEonUpgradeMaxed(state,u.id),u.maxed)
      assert.equal(e.canBuyEonUpgrade(state,u.id),u.canBuy)
      const next=e.buyEonUpgrade(u.id)(state)
      assert.deepEqual(next,u.after)
      assert.strictEqual(next.outside,state.outside)
      if(!u.canBuy) assert.strictEqual(next,state)
    }
    assert.deepEqual(state,v.state)
  }
})

test('auto-Hyperscaler exact purchase and no-op boundaries and upgrade caps',()=>{
  const base={eons:{balance:111},hyperscalerCount:0,eonsUpgrades:{autoHyperscalerUnlocked:true}}
  const bought=e.tickAutoHyperscaler(base)
  assert.equal(bought.hyperscalerCount,3)
  assert.equal(bought.eons.balance,0)
  assert.strictEqual(e.tickAutoHyperscaler(bought),bought)
  const disabled={...base,eonsUpgrades:{autoHyperscalerUnlocked:true,autoHyperscalerEnabled:false}}
  assert.strictEqual(e.tickAutoHyperscaler(disabled),disabled)
  const locked={...base,eonsUpgrades:{autoHyperscalerUnlocked:false}}
  assert.strictEqual(e.tickAutoHyperscaler(locked),locked)
  const maxed={eons:{balance:1e100},eonsUpgrades:{eonAmplifierLevel:9,hyperscalerEfficiencyLevel:10}}
  for(const id of ['eonAmplifier','hyperscalerEfficiency']) assert.strictEqual(e.buyEonUpgrade(id)(maxed),maxed)
  const invalid={eons:{balance:Infinity}}
  assert.strictEqual(e.buyHyperscaler(invalid),invalid)
  assert.strictEqual(e.buyAutoHyperscaler(invalid),invalid)
})
