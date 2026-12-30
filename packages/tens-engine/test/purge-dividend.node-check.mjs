import assert from 'node:assert/strict'
import test from 'node:test'
import {readFileSync} from 'node:fs'
import * as core from '../src/index.js'
import * as dividend from '../src/economy/purgeDividend.js'
import * as rules from '../src/economy/purgeDividendRules.js'
const golden=JSON.parse(readFileSync(new URL('./dividend-baseline-vectors.json',import.meta.url)))
const state=(record,points=0)=>({purge:{points,count:16,dividend:record},outside:{tag:'untouched'}})

test('portable dividend API preserves literal rules and exact export identity',()=>{
  assert.equal(rules.PURGE_DIVIDEND_COST_BASE,100)
  assert.equal(rules.PURGE_DIVIDEND_MAX_LEVEL,10)
  for(const [name,value] of Object.entries({...dividend,...rules})) assert.strictEqual(core[name],value)
})
test('all source-derived record, legacy normalization and elapsed-time vectors unchanged',()=>{
  for(const v of golden.cases){
    if(v.type==='create'){
      const record=dividend.createPurgeDividend(v.level)
      assert.deepEqual(record,v.expected)
      assert.equal(dividend.getPurgeDividendNextCost(record),v.cost)
    }else if(v.type==='record'){
      const before=structuredClone(v.before)
      const actual=dividend.recordPurgeDividendRun(before,v.award,v.seconds)
      assert.deepEqual(actual,v.expected)
      assert.deepEqual(dividend.getPurgeDividendTerms(actual),v.terms)
      assert.deepEqual(before,v.before)
    }else if(v.type==='sanitize') assert.deepEqual(dividend.sanitizePurgeDividend(v.value),v.expected)
    else assert.fail('Unknown case type')
  }
  for(const v of golden.tickCases){
    const before=structuredClone(v.before)
    assert.deepEqual(dividend.tickPurgeDividend(before,v.elapsed),v.expected)
    assert.deepEqual(before,v.before)
  }
})
test('whole PP per settlement, no fractional carry across credit intervals',()=>{
  for(const [award,expected] of [[9,0],[19,1],[94.54,9]]){
    const start=state(dividend.recordPurgeDividendRun(dividend.createPurgeDividend(1),award,2))
    const live=Array.from({length:5}).reduce(s=>dividend.tickPurgeDividend(s,2),start)
    const offline=dividend.tickPurgeDividend(start,10)
    assert.equal(live.purge.points,5*expected)
    assert.equal(offline.purge.points,5*expected)
    assert.equal(offline.purge.dividend.pending,0)
    assert.equal(offline.purge.dividend.progress,0)
    assert.strictEqual(offline.outside,start.outside)
    assert.equal(offline.purge.count,start.purge.count)
  }
  const tiny=state(dividend.recordPurgeDividendRun(dividend.createPurgeDividend(1),1,.1))
  assert.equal(Array.from({length:1000}).reduce(s=>dividend.tickPurgeDividend(s,.1),tiny).purge.points,0)
  assert.equal(dividend.floorPurgeDividendPayout(.9),0)
  assert.equal(dividend.floorPurgeDividendPayout(1.9),1)
  assert.equal(dividend.floorPurgeDividendPayout(9.454),9)
})
test('partial intervals retain only legitimate pending credit, including rate/cadence changes',()=>{
  const start=state(dividend.recordPurgeDividendRun(dividend.createPurgeDividend(1),100,10))
  const half=dividend.tickPurgeDividend(start,5)
  const upgraded={...half,purge:{...half.purge,dividend:{...half.purge.dividend,level:2}}}
  assert.equal(dividend.tickPurgeDividend(upgraded,5).purge.points,15)
  assert.equal(Array.from({length:50}).reduce(s=>dividend.tickPurgeDividend(s,.1),upgraded).purge.points,15)
  const before=dividend.tickPurgeDividend(state(dividend.recordPurgeDividendRun(dividend.createPurgeDividend(1),40,20)),10)
  assert.equal(before.purge.dividend.pending,2)
  const changed={...before,purge:{...before.purge,dividend:dividend.recordPurgeDividendRun(before.purge.dividend,1,10)}}
  const paid=dividend.tickPurgeDividend(changed,5)
  assert.equal(paid.purge.points,3)
  assert.equal(paid.purge.dividend.pending,0)
  assert.equal(paid.purge.dividend.progress,0)
})
test('legacy invalid clocks, no-op identity and finite guard remain strict',()=>{
  const start=state(dividend.createPurgeDividend(1))
  for(const elapsed of [0,-1,Infinity,NaN,undefined]) assert.strictEqual(dividend.tickPurgeDividend(start,elapsed),start)
  assert.deepEqual(dividend.sanitizePurgeDividend({level:1,shortest:0,bestAward:Infinity,bestSeconds:0,progress:-3}),{...dividend.createPurgeDividend(1),cycleSeconds:null})
  assert.equal(dividend.getPurgeDividendNextCost(dividend.createPurgeDividend(10)),null)
})
