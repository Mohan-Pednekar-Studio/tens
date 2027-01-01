import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'
import { getFillMultiplierPercent, getFillCurveSeconds, getFillCurveDelta, getFactoryTuningCost, normalizeFactoryTuning, normalizeFactoryTuningLevel } from '../src/index.js'
import { matchesGoldenCurve } from './curve-golden-tolerance.mjs'
const fixtures = JSON.parse(readFileSync(new URL('./baseline-vectors.json', import.meta.url), 'utf8'))

test('all golden curve results match the approved app source within the cross-runtime ULP bound', () => {
  const check = (actual, expected, speed) => assert.ok(matchesGoldenCurve(actual, expected, speed), `speed ${speed}: ${actual} vs ${expected}`)
  for (const v of fixtures.rows) {
    check(getFillMultiplierPercent(v.from,v.speed),v.multiplier,v.speed)
    check(getFillCurveSeconds(v.start,v.end,v.capacity,v.rate,v.speed),v.seconds,v.speed)
    check(getFillCurveDelta(v.start,v.capacity,v.rate,v.elapsed,v.speed),v.delta,v.speed)
  }
})
test('golden tolerance admits the observed runtime rounding only within a tight relative bound', () => {
  const expected = 168.1792830507429
  const adjacent = 168.17928305074292 // observed on Node 20/22 vs the Node 24 fixture
  assert.equal(matchesGoldenCurve(adjacent, expected, 2),true)
  assert.equal(matchesGoldenCurve(adjacent, expected, 1),false)
  assert.equal(matchesGoldenCurve(expected * (1 + 32 * Number.EPSILON), expected, 2),false)
  assert.equal(matchesGoldenCurve(Number.MIN_VALUE, 0, 2),false)
  assert.equal(matchesGoldenCurve(0, null, 2),false)
  assert.equal(matchesGoldenCurve(NaN, expected, 2),false)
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
