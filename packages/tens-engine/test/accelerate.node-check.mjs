import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import * as acceleration from '../src/economy/accelerate.js'
import * as rules from '../src/economy/accelerateRules.js'
import * as root from '../src/index.js'
const golden=JSON.parse(readFileSync(new URL('./fixtures/accelerate.json',import.meta.url)))
const close=(actual,expected)=>{
  if (!Number.isFinite(actual)||!Number.isFinite(expected)||Number.isSafeInteger(expected)) assert.equal(actual,expected)
  else assert.ok(Math.abs(actual-expected)<=16*Number.EPSILON*Math.abs(expected),`${actual} != ${expected}`)
}
const mechanicsFor=row=>acceleration.createAccelerateMechanics({
  isAchievementEarned:(state,id)=>{ assert.equal(state,row.state); assert.equal(id,'megahertzMyth'); return row.earned },
  getAchievementEffect:(state,kind)=>{ assert.equal(state,row.state); assert.equal(kind,'accelerateStep'); return row.effect },
  effectiveFactoryTuning:(state,key)=>{ assert.equal(state,row.state); assert.equal(key,'overclock'); return row.tuning },
})
test('Accelerate exports share neutral identities',()=>{
  for (const [name,value] of Object.entries({...rules,...acceleration})) assert.equal(root[name],value)
})
test('original Accelerate price, affordability and live Challenge clock projections',()=>{
  for (const row of golden.states) {
    const mechanics=mechanicsFor(row),{state}=row, initial=JSON.stringify(state)
    assert.equal(acceleration.isIsolatedAccelerateRun(state),row.isolated)
    close(mechanics.getGlobalTickspeedMultiplierCost(state),row.cost)
    close(mechanics.getGlobalTickspeedMultiplierCostBits(state),row.bits)
    assert.equal(mechanics.isGlobalTickspeedAffordable(state),row.affordable)
    close(mechanics.getChallengeClockSpeedMultiplier(state),row.speed)
    close(mechanics.getChallengeClockSpeedStep(state),row.step)
    assert.equal(JSON.stringify(state),initial)
  }
})
test('original direct compound progression with all earned and isolated effects',()=>{
  for(const row of golden.direct){
    const mechanics=mechanicsFor(row)
    close(mechanics.getGlobalTickspeedStep(row.overclock,row.tuning,row.state),row.step)
    close(mechanics.getGlobalTickspeedProductionMultiplier(row.level,row.overclock,row.tuning,row.state),row.production)
  }
})
