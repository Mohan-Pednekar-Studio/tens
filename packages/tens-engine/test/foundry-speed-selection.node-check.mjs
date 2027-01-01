import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import * as selection from '../src/storage/foundrySpeedSelection.js'
import * as root from '../src/index.js'
const decode=(k,v)=>v&&typeof v==='object'&&Object.hasOwn(v,'nonfinite')?Number(v.nonfinite):v
const golden=JSON.parse(readFileSync(new URL('./fixtures/foundry-speed-selection.json', import.meta.url)),decode)
test('neutral Foundry speed selectors share exact package identities',()=>{
  for(const [name,value] of Object.entries(selection)) assert.equal(root[name],value)
})
test('original capacity limits, overrides, saved max and explicit clamp behavior',()=>{
  for(const row of golden.speed){
    const {intro,poolIndex,maximum}=row,initial=JSON.stringify(intro)
    assert.equal(selection.getFoundrySpeedMaximum(intro),row.limit)
    assert.equal(selection.getFoundrySpeed(intro,maximum),row.direct)
    assert.equal(selection.getPoolFoundrySpeedOverride(intro,poolIndex),row.override)
    assert.equal(selection.getPoolFoundrySpeed(intro,poolIndex,maximum),row.pool)
    assert.equal(JSON.stringify(intro),initial)
  }
})
test('original earned cooldown precedence and explicit saved-time computations',()=>{
  const mechanics=selection.createFoundrySpeedCooldown((state,id)=>Boolean(state.achievements?.earned?.[id]))
  for(const row of golden.cooldown){
    const initial=JSON.stringify(row.state)
    assert.equal(mechanics.getFoundrySpeedCooldownSeconds(row.state),row.seconds)
    assert.equal(mechanics.getFoundrySpeedRemainingSeconds(row.state,row.now),row.remaining)
    assert.equal(JSON.stringify(row.state),initial)
  }
})
