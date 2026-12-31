import assert from 'node:assert/strict'
import test from 'node:test'
import {readFileSync} from 'node:fs'
import * as core from '../src/index.js'
import * as f from '../src/economy/flopsPurchases.js'
import * as rules from '../src/economy/flopsRules.js'
const golden=JSON.parse(readFileSync(new URL('./flops-baseline-vectors.json',import.meta.url)),(_k,v)=>v==='Infinity'?Infinity:v==='-Infinity'?-Infinity:v==='NaN'?NaN:v)

// Tier/state vectors originate from the pre-extraction production functions,
// not the code under test. Keep exact JS finite, discrete and no-op behavior.
test('Flops rules share the exact mutable registry and literal cost/query contracts',()=>{
  for(const [name,value] of Object.entries({...f,...rules})) assert.strictEqual(core[name],value)
  assert.deepEqual(rules.COMPUTE_FLOPS_TIER_DEFINITIONS,golden.definitions)
  assert.deepEqual([rules.COMPUTE_FLOPS_REVEAL_PP,rules.COMPUTE_FLOPS_FIRST_TIER_COST_PP,rules.COMPUTE_FLOPS_LAST_TIER_COST_PP,rules.COMPUTE_FLOPS_BOOST_RATE_PER_UNIT_PER_SEC,rules.FLOPS_AUTOBUYER_ERA_START,rules.FLOPS_AUTOBUYER_ERA_STEP],golden.rules)
  for(const registry of [rules.COMPUTE_FLOPS_TIER_BY_ID,rules.COMPUTE_FLOPS_TIER_INDEX_BY_ID]) assert.equal(Object.getPrototypeOf(registry),null)
  rules.COMPUTE_FLOPS_TIER_DEFINITIONS.forEach((tier,index)=>{
    assert.strictEqual(rules.COMPUTE_FLOPS_TIER_BY_ID[tier.id],tier)
    assert.equal(rules.COMPUTE_FLOPS_TIER_INDEX_BY_ID[tier.id],index)
  })
  for(const [id,expected] of golden.unlocks) assert.equal(f.getFlopsAutobuyerUnlockEra(id),expected)
  for(const [index,expected] of golden.weights) assert.equal(f.getComputeFlopsTierWeight(index),expected)
  for(const id of ['missing','constructor','__proto__','toString']) assert.equal(rules.COMPUTE_FLOPS_TIER_BY_ID[id],undefined)
  for(const row of golden.tierRows){
    const tier=rules.COMPUTE_FLOPS_TIER_BY_ID[row.id]
    for(const [owned,expected] of row.costs){
      assert.equal(f.getComputeFlopsTierCost(tier,owned),expected)
      assert.equal(f.getComputeFlopsTierCost(tier,owned),core.getTierCost({baseCost:tier.baseCostPP},owned+1))
    }
    for(const {owned,quantity,points,result} of row.afford) assert.deepEqual(f.getComputeFlopsAffordableQuantity(tier,owned,points,quantity),result)
    assert.deepEqual(f.getComputeFlopsAffordableQuantity(tier,0,Infinity,3),{affordable:3,totalCost:0})
  }
  for(const invalid of [NaN,Infinity,-Infinity,undefined,null]) assert.equal(f.getComputeFlopsTierWeight(invalid),1)
})

test('source-derived Flops purchase, cumulative query, autobuyer and budget vectors preserve state and identity',()=>{
  for(const row of golden.stateRows){
    const state=structuredClone(row.state)
    const check=(actual,expected,same)=>{
      assert.deepEqual(actual,expected)
      assert.equal(actual===state,same)
      assert.strictEqual(actual.outside,state.outside)
    }
    assert.equal(f.isComputeFlopsPageRevealed(state),row.revealed)
    check(f.latchComputeFlopsPageUnlocked(state),row.latched,row.latchSame)
    assert.equal(f.getComputeFlopsTotal(state),row.total)
    for(const [id,expected] of row.multipliers) assert.equal(f.getComputeFlopsTierProductionMultiplier(state,id),expected)
    check(f.applyFlopsAutobuyerMilestones(state),row.milestones,row.milestonesSame)
    for(const o of row.purchases){
      assert.equal(f.canBuyComputeFlopsTier(state,o.id),o.canBuy)
      assert.deepEqual(f.getComputeFlopsAffordableAndCost(state,o.id,3),o.affordable)
      check(f.buyComputeFlopsTier(o.id,3)(state),o.bought,o.same)
    }
    for(const o of row.explicitQuantity) check(f.buyComputeFlopsTierQuantity(o.id,o.quantity,o.cost)(state),o.bought,o.same)
    for(const o of row.toggles) check(f.setComputeFlopsAutobuyerEnabled(o.id,o.enabled)(state),o.result,o.same)
    for(const o of row.ticks) check(f.tickComputeFlopsAutobuyers(o.elapsed)(state),o.result,o.same)
    assert.deepEqual(state,row.state)
  }
})

test('Flops budgets accrue until affordable and consume only completed purchases, no clock or hidden reset',()=>{
  const base={purge:{points:0},computeFlops:{owned:{},cumulativeBoost:{}},computeFlopsAutobuyers:{flop01:1},computeFlopsAutobuyerAttemptBudgets:{flop01:0},computeFlopsAutobuyersEnabled:{}}
  assert.strictEqual(f.tickComputeFlopsAutobuyers(0)(base),base)
  const waiting=f.tickComputeFlopsAutobuyers(2.5)(base)
  assert.equal(waiting.computeFlopsAutobuyerAttemptBudgets.flop01,2.5)
  const bought=f.tickComputeFlopsAutobuyers(.5)({...waiting,purge:{points:11000}})
  assert.equal(bought.computeFlops.owned.flop01,2)
  assert.equal(bought.purge.points,0)
  assert.equal(bought.computeFlopsAutobuyerAttemptBudgets.flop01,1)
  assert.equal(bought.computeFlops.pageUnlocked,true)
  assert.strictEqual(bought.computeFlops.cumulativeBoost,base.computeFlops.cumulativeBoost)
  const disabled={...waiting,computeFlopsAutobuyersEnabled:{flop01:false}}
  assert.strictEqual(f.tickComputeFlopsAutobuyers(50)(disabled),disabled)
  const invalid={...base,purge:{points:Infinity}}
  assert.strictEqual(f.buyComputeFlopsTier('flop01')(invalid),invalid)
  assert.deepEqual(f.getComputeFlopsAffordableAndCost(invalid,'flop01',3),{affordable:0,totalCost:0})
})
