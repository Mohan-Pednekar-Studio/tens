import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'
import * as pkg from '../src/index.js'
import * as tiers from '../src/economy/tierDefinitions.js'
import * as rules from '../src/economy/tierCostRules.js'
import * as cost from '../src/economy/tierCost.js'
import * as core from '../src/numeric/engineCore.js'
const golden = JSON.parse(readFileSync(new URL('./tier-cost-baseline-vectors.json', import.meta.url)))

test('canonical tier table, indexes, rules and core are unchanged shared identities', () => {
  for (const [name, value] of Object.entries({...tiers, ...rules, ...cost, ...core})) assert.strictEqual(pkg[name], value)
  assert.deepEqual(tiers.TIER_DEFINITIONS, golden.tierDefinitions)
  assert.equal(Object.getPrototypeOf(tiers.TIER_BY_ID), null)
  assert.equal(Object.getPrototypeOf(tiers.TIER_INDEX_BY_ID), null)
  tiers.TIER_DEFINITIONS.forEach((tier, i) => {
    assert.strictEqual(tiers.TIER_BY_ID[tier.id], tier)
    assert.equal(tiers.TIER_INDEX_BY_ID[tier.id], i)
  })
  for (const id of ['missing','toString','constructor','__proto__','valueOf']) {
    assert.equal(tiers.TIER_BY_ID[id], undefined)
    assert.equal(tiers.TIER_INDEX_BY_ID[id], undefined)
  }
  assert.deepEqual([rules.DEFAULT_PURCHASE_BLOCK_SIZE,rules.PURCHASE_BLOCK_SIZE_GROWTH_INTERVAL_LEVELS,rules.PURCHASE_BLOCK_SIZE_GROWTH_STEP,rules.TIER_COST_SPACING_GROWTH_LEVELS], golden.rules)
  assert.equal(core.TICK_ACCUMULATION_EPSILON, golden.tickEpsilon)
  assert.equal(core.getLastTierId(), golden.lastTier)
  // Keep the old mutable singleton semantics; do not freeze or reconstruct
  // this array or change getLastTierId to a hardcoded identifier.
  tiers.TIER_DEFINITIONS.push({id:'future-tier'})
  try { assert.equal(core.getLastTierId(), 'future-tier') }
  finally { tiers.TIER_DEFINITIONS.pop() }
  assert.equal(core.getLastTierId(), golden.lastTier)
})

test('all tiers and generic exponents retain exact pre-extraction golden results', () => {
  for (const [epoch,expected] of golden.generic) assert.equal(cost.getCostEpochExponent(epoch),expected)
  for (const {tier,epochs,costs} of golden.tiers) {
    for(const [epoch,expected] of epochs) assert.equal(cost.getTierCostExponent(tier,epoch),expected)
    for(const [level,expected] of costs) {
      const exponent = epochs.find(([e]) => e === Math.max(0,level-1))[1]
      const actual = cost.getTierCost(tier,level)
      // Exact formula/operation order on this runtime. For baseline portability
      // only, native exponentiation can differ by a few ULPs on other V8 builds.
      assert.equal(actual,tier.baseCost*(10**(exponent-1)))
      if(expected === 'Infinity') assert.equal(actual,Infinity)
      else if(Number.isSafeInteger(expected)) assert.equal(actual,expected)
      else assert.ok(Number.isFinite(actual) && Math.abs(actual-expected)<=8*Number.EPSILON*Math.abs(expected), `${tier.id} level ${level}: ${actual} vs ${expected}`)
    }
  }
  for(const epoch of [undefined,null,NaN,Infinity,-Infinity]) {
    assert.equal(cost.getCostEpochExponent(epoch),1)
    assert.equal(cost.getTierCostExponent(tiers.TIER_DEFINITIONS[0],epoch),1)
  }
})

test('block growth, bulk caps and finite guards remain exact and input state stays untouched', () => {
  for(const [level,expected] of golden.blocks) {
    const state={purchaseLevels:{tier10:level,tier01:1001}}
    const before=structuredClone(state)
    assert.equal(cost.getPurchaseBlockSize(state),expected)
    assert.deepEqual(state,before)
  }
  assert.equal(cost.getPurchaseBlockSize({}),8)
  for(const [args,expected] of golden.bulk) assert.equal(cost.getTierBulkQuantity(...args),expected)
  for(const [value,expected] of golden.clamp) assert.equal(core.clampNonNegative(value),expected)
  for(const v of [NaN,Infinity,-Infinity,undefined]) {
    assert.equal(core.clampNonNegative(v),0)
    assert.equal(cost.getTierBulkQuantity(v,0,10),0)
    assert.equal(cost.getTierBulkQuantity(8,2,v),0)
  }
})
