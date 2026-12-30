import { describe, expect, it } from 'vitest'
import * as standalone from '../../packages/tens-engine/src/index.js'
import * as legacyCurve from './foundryFillCurve.js'
import * as legacyTuning from './factoryTuning.js'
import { getFillCurveDelta, getFillCurveSeconds, getFillMultiplierPercent } from './engine.js'
import vectors from '../../packages/tens-engine/test/baseline-vectors.json'
import { matchesGoldenCurve } from '../../packages/tens-engine/test/curve-golden-tolerance.mjs'

describe('standalone TENS engine first-slice compatibility', () => {
  it('retains existing app imports and exact export identities', () => {
    for (const [name,value] of Object.entries({...legacyCurve,...legacyTuning})) expect(standalone[name]).toBe(value)
    expect(getFillCurveSeconds).toBe(standalone.getFillCurveSeconds)
    expect(getFillCurveDelta).toBe(standalone.getFillCurveDelta)
    expect(getFillMultiplierPercent).toBe(standalone.getFillMultiplierPercent)
  })
  it('replays the pre-extraction golden fill/tuning vectors through the app exports', () => {
    const check = (actual, expected, speed) => expect(matchesGoldenCurve(actual, expected, speed), `speed ${speed}: ${actual} vs ${expected}`).toBe(true)
    for (const v of vectors.rows) {
      check(getFillCurveSeconds(v.start,v.end,v.capacity,v.rate,v.speed),v.seconds,v.speed)
      check(getFillCurveDelta(v.start,v.capacity,v.rate,v.elapsed,v.speed),v.delta,v.speed)
      check(getFillMultiplierPercent(v.from,v.speed),v.multiplier,v.speed)
    }
    for (const v of vectors.tuning) {
      expect(legacyTuning.normalizeFactoryTuning(v.state)).toEqual(v.normalized)
      expect(legacyTuning.getFactoryTuningCost(v.state,'scaleUp')).toBe(v.scaleUpCost)
      expect(legacyTuning.getFactoryTuningCost(v.state,'overclock')).toBe(v.overclockCost)
    }
  })
})

import * as legacyHistory from './prestigeHistory.js'
import * as legacyTrends from './resetTrends.js'

it('retains exact history and reset-trend export identities with the app', () => {
  for (const [name,value] of Object.entries({...legacyHistory,...legacyTrends})) expect(standalone[name]).toBe(value)
})
