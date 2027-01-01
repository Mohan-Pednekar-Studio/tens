import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'
import * as core from '../src/index.js'
import * as rules from '../src/storage/dataLakeRules.js'
import * as transitions from '../src/storage/dataLakeTransitions.js'

const golden=JSON.parse(readFileSync(new URL('./data-lake-baseline-vectors.json',import.meta.url)))
// As in the fill-curve golden tests, native exponentiation can differ by a
// few last bits across engines. Keep exact safe integers and all non-finite,
// zero and discrete checks strict; allow only eight relative epsilon units
// for the large finite geometry values, not an absolute tolerance.
const assertGoldenGeometry=(actual,expected)=>{
  if(Object.is(actual,expected)) return
  assert.ok(!Number.isSafeInteger(expected) && expected!==0 &&
    Number.isFinite(actual) && Number.isFinite(expected) &&
    Math.abs(actual-expected)<=8*Number.EPSILON*Math.abs(expected),
    `expected geometry ${expected}, got ${actual}`)
}
const compare=(before,actual,expected)=>{
  assert.equal(actual===before,expected.same)
  assert.deepEqual(actual,expected.after)
}
test('shared lake and disk geometry registry and exact unmodified save defaults',()=>{
  for(const [name,value] of Object.entries({...rules,...transitions})) assert.strictEqual(core[name],value)
  for(const [name,value] of Object.entries(golden.registry)) assert.deepEqual(core[name],value)
  const a=core.createEmptyDataLakes(),b=core.createEmptyDataLakes()
  assert.deepEqual(a,golden.empty)
  assert.deepEqual(b,golden.empty)
  assert.notStrictEqual(a,b)
  for(const key of Object.keys(a)) assert.notStrictEqual(a[key],b[key])
  for(const [size,step,tier,sub] of golden.geometry){
    // The inverse requires exact equality to this runtime's own ladder value.
    // Reconstruct only known-valid inputs; the independent old forward-size
    // baselines still constrain every reconstructed value.
    const input=step===null?size:core.getDiskLadderSizeBits(step)
    assertGoldenGeometry(input,size)
    assert.equal(core.getDiskLadderStep(input),step)
    assert.equal(core.getDataLakeTierIndex(input),tier)
    assert.equal(core.getDataLakeSubSize(input),sub)
    if(step!==null) assert.equal(core.getDiskLadderStep(input*(1+1e-6)),null)
  }
  for(const [input,size,unit,label] of golden.ladder){
    assertGoldenGeometry(core.getDiskLadderSizeBits(input),size)
    assertGoldenGeometry(core.getDataLakeUnitBits(input),unit)
    assert.equal(core.getDataLakeTierLabel(input),label)
  }
})
test('all ten lakes retain exact capacities, tape hierarchy, spendability, purchase and buffer overflow contracts',()=>{
  for(const row of golden.rows){
    const {tier,selectors,payments}=row
    const state=structuredClone(row.state)
    for(const [name,want] of Object.entries(selectors)) assert.deepEqual(core[name](state,tier),want)
    for(const [cost,want] of payments) assert.deepEqual(core.findDataLakeExactPayment(state,tier,cost),want)
    assert.equal(core.getBoosterPurchaseCost(tier)(state),row.cost)
    compare(state,core.buyBooster(tier,4)(state),row.buy)
    const unit=core.getDataLakeUnitBits(tier)
    assert.deepEqual(core.fillDataLakeBuffer(state,state.intro.dataLakes,tier,unit/2),row.fill)
    assert.deepEqual(core.applyDataLakeOverflow(state,tier,unit,0.2,unit/2),row.overflow)
    assert.deepEqual(state,row.state)
  }
})
test('all ten lakes retain exact independent timed transfers given the app-derived live rates',()=>{
  for(const row of golden.rows){
    const state=structuredClone(row.state)
    const rates=new Map(row.rates)
    const tick=core.createDataLakeTransferTicker((view,tier,target)=>{
      assert.equal(tier,row.tier)
      assert.deepEqual(view.intro.disksBuiltTotal,state.intro.disksBuiltTotal)
      return rates.get(target===1?1:10)
    })
    compare(state,tick(row.elapsed)(state),row.tick)
    assert.deepEqual(state,row.state)
  }
})
