import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'
import { getFillMultiplierPercent, getFillCurveSeconds, getFillCurveDelta, getFactoryTuningCost, normalizeFactoryTuning, normalizeFactoryTuningLevel } from '../src/index.js'
const fixtures = JSON.parse(readFileSync(new URL('./baseline-vectors.json', import.meta.url), 'utf8'))

test('all golden curve results exactly match the approved app source', () => {
  for (const v of fixtures.rows) {
    assert.equal(getFillMultiplierPercent(v.from,v.speed),v.multiplier)
    assert.equal(getFillCurveSeconds(v.start,v.end,v.capacity,v.rate,v.speed),v.seconds)
    assert.equal(getFillCurveDelta(v.start,v.capacity,v.rate,v.elapsed,v.speed),v.delta)
  }
})
test('all tuning costs and normalizations exactly match old saves', () => {
  for (const v of fixtures.tuning) {
    assert.deepEqual(normalizeFactoryTuning(v.state),v.normalized)
    assert.equal(getFactoryTuningCost(v.state,'scaleUp'),v.scaleUpCost)
    assert.equal(getFactoryTuningCost(v.state,'overclock'),v.overclockCost)
  }
})
test('elapsed-time partitioning conserves fill and never crosses buffer capacity', () => {
  const close = (a,b,c) => assert.ok(Math.abs(a-b) <= Math.max(1e-12,c*2e-12),`${a} vs ${b}`)
  for (const v of fixtures.rows) {
    const once=getFillCurveDelta(v.start,v.capacity,v.rate,v.elapsed,v.speed)
    const half=getFillCurveDelta(v.start,v.capacity,v.rate,v.elapsed/2,v.speed)
    const second=getFillCurveDelta(v.start+half,v.capacity,v.rate,v.elapsed/2,v.speed)
    close(once,half+second,v.capacity)
    assert.ok(once>=0 && once<=v.capacity-v.start)
  }
})
test('existing zero/range handling and stock tuning stay intact', () => {
  assert.equal(getFillCurveSeconds(0,1,0,1),null)
  assert.equal(getFillCurveSeconds(3,2,8,1),null)
  assert.equal(getFillCurveDelta(8,8,1,1),0)
  assert.equal(getFillCurveDelta(0,8,1,0),0)
  assert.deepEqual(normalizeFactoryTuning({}),{scaleUp:0,overclock:0})
  assert.equal(getFactoryTuningCost({},'unknown'),null)
  assert.equal(normalizeFactoryTuningLevel('overclock',Infinity),0)
})
