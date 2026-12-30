import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as history from '../src/state/history/index.js'
import * as root from '../src/index.js'
const golden=JSON.parse(readFileSync(new URL('./history-baseline-vectors.json',import.meta.url)))
test('portable history uses exact old state and export identity',()=>{
  for(const [key,value] of Object.entries(history)) assert.strictEqual(root[key],value)
  for(const v of golden.historyCases){
    const state=structuredClone(v.state)
    assert.deepEqual(history.getRecentPrestiges(state),v.recent)
    assert.deepEqual(history.recordPrestige(state,'purge',23,10.5),v.recorded)
    assert.deepEqual(state,v.state)
  }
  for(const seconds of [undefined,null,-1,Infinity,NaN]){
    assert.equal(history.validRunSeconds(seconds),false)
    assert.equal(history.recordPrestige({},'purge',4,seconds)[0].seconds,null)
  }
})
test('reset sequences and damaged-save normalization replay exact old state',()=>{
  for(const v of golden.normalized){
    const raw=structuredClone(v.raw)
    assert.deepEqual(history.normalizeResetTrends(raw),v.value)
    assert.deepEqual(raw,v.raw)
  }
  let state
  for(const v of golden.snapshots){
    const before=structuredClone(state)
    const next=history.recordReset(state,v.reset,v.context)
    assert.deepEqual(state,before)
    assert.deepEqual(next,v.state)
    state=next
  }
})
test('bounded history with unbounded counts and like-for-like comparison unchanged',()=>{
  let state
  for(const [reset,context] of golden.capped.steps) state=history.recordReset(state,reset,context)
  assert.deepEqual(state,golden.capped.expected)
  assert.equal(state.groups.scaleUp.length,history.RESET_TREND_GROUP_LIMIT)
  assert.equal(state.groups.scaleUp[0].runs.length,history.RESET_TREND_RUN_LIMIT)
  assert.equal(state.groups.scaleUp[0].count,25)
  const {later,earlier,expected,average}=golden.comparison
  assert.deepEqual(history.compareGroups(later,earlier),expected)
  assert.equal(history.getGroupAverage(later),average)
  assert.equal(history.compareGroups({runs:[[1,5]]},undefined).ratio,null)
})
