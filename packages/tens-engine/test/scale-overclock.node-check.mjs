import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import * as engine from '../src/economy/scaleOverclock.js'
import * as rules from '../src/economy/scaleOverclockRules.js'
import * as root from '../src/index.js'
const golden = JSON.parse(readFileSync(new URL('./fixtures/scale-overclock.json', import.meta.url)))
const close = (actual, expected) => {
  if (!Number.isFinite(actual) || !Number.isFinite(expected) || Number.isSafeInteger(expected)) assert.equal(actual, expected)
  else assert.ok(Math.abs(actual-expected) <= 16*Number.EPSILON*Math.abs(expected), `${actual} != ${expected}`)
}

test('the factory progression exports share neutral identities', () => {
  for (const [name,value] of Object.entries({...rules,...engine})) assert.equal(root[name],value)
})
test('original tuned bases and compounded rewards', () => {
  for (const row of golden.scalar) {
    assert.equal(engine.getScaleUpTunedBase(row.tuning),row.scaleBase)
    assert.equal(engine.getOverclockTunedBase(row.tuning),row.overclockBase)
    close(engine.getScaleUpMultiplier(row.count,row.tuning),row.scale)
    close(engine.getOverclockMultiplier(row.count,row.tuning),row.overclock)
  }
})
test('original ladder projections, reduced last-tier bounds, legacy Overclock and earned step reductions', () => {
  for (const row of golden.states) {
    const {state}=row
    const mechanics=engine.createScaleOverclockMechanics({
      getAchievementEffect: (actual,kind) => { assert.equal(actual,state); assert.equal(kind,'scaledTierProduction'); return row.effects },
      effectiveFactoryTuning: (actual,key) => { assert.equal(actual,state); assert.equal(key,'scaleUp'); return row.tuning },
      ACHIEVEMENT_DEFINITIONS: [{id:'overclockStep1',group:'overclockStep'},{id:'overclockStep2',group:'overclockStep'},{id:'overclockStep3',group:'overclockStep'},{id:'unrelated',group:'other'}],
      isAchievementEarned: (actual,id) => { assert.equal(actual,state); return Boolean(state.achievements?.earned?.[id]) },
    })
    const initial=JSON.stringify(state)
    assert.deepEqual(engine.advanceScaleUpProgress(state),row.projection)
    assert.equal(engine.getScaleUpTargetTier(state).id,row.target)
    assert.equal(engine.getScaleUpRequirement(state),row.requirement)
    assert.equal(engine.getOverclockLevel(state),row.overclockLevel)
    assert.equal(mechanics.getOverclockRequirement(state),row.overclockRequirement)
    assert.equal(mechanics.getOverclockRequirementStep(state),row.overclockStep)
    close(mechanics.getScaleUpStepMultiplier(state),row.step)
    for (let i=0;i<row.multipliers.length;i++) close(mechanics.getTierScaleUpMultiplier(state,`tier${String(i+1).padStart(2,'0')}`),row.multipliers[i])
    assert.equal(JSON.stringify(state),initial)
  }
})
