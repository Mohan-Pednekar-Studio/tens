import assert from 'node:assert/strict'
import test from 'node:test'
import {readFileSync} from 'node:fs'
import * as core from '../src/index.js'
import * as currency from '../src/economy/currencyRules.js'
import * as defs from '../src/challenges/challengeDefinitions.js'
import * as rules from '../src/challenges/challengeRules.js'
import * as trans from '../src/challenges/challengeTransitions.js'
const golden=JSON.parse(readFileSync(new URL('./challenge-baseline-vectors.json',import.meta.url)))

test('canonical Factory challenge registry and literal currency rules keep exact object identities',()=>{
  for(const [name,value] of Object.entries({...currency,...defs,...rules,...trans})) assert.strictEqual(core[name],value)
  assert.deepEqual([currency.MONEY_ID,currency.MONEY_STARTING_AMOUNT,currency.GOOGOL,currency.BITS_PER_BYTE,currency.PURGE_THRESHOLD],golden.currency)
  assert.deepEqual(defs.CHALLENGE_DEFINITIONS,golden.definitions)
  assert.deepEqual([...defs.LIVE_CHALLENGE_IDS],golden.definitions.map(x=>x.id))
  // Existing challenge registry is a plain object (unlike tier's null-prototype index).
  assert.strictEqual(Object.getPrototypeOf(defs.CHALLENGE_BY_ID),Object.prototype)
  for(const c of defs.CHALLENGE_DEFINITIONS) assert.strictEqual(defs.CHALLENGE_BY_ID[c.id],c)
  for(const o of golden.live){
    assert.equal(rules.isChallengeLive(o.id),o.isLive)
    assert.strictEqual(rules.getLiveChallengeForAutomation(o.automation.kind,o.automation.key),defs.CHALLENGE_BY_ID[o.found])
    assert.equal(rules.isSpeedUpgradeChallengeGated(golden.selectors[0].state,o.automation.kind,o.automation.key),o.gated)
  }
  for(const id of ['missing','constructor','__proto__','toString']) {
    assert.equal(rules.isChallengeLive(id),false)
    assert.equal(rules.getActiveChallenge({challenges:{active:id}}),null)
  }
  const live=defs.LIVE_CHALLENGE_IDS, original=[...live]
  try {
    live.delete('F1')
    const state={challenges:{active:'F1'},runLevers:{production:.9}}
    assert.equal(rules.getActiveChallenge(state),null)
    assert.equal(rules.getLiveChallengeForAutomation('tierAutobuyer','tier01'),null)
    assert.equal(rules.getChallengeProductionMultiplier(state,'tier01'),.9)
    assert.equal(rules.isSpeedUpgradeChallengeGated(state,'tierAutobuyer','tier01'),false)
  } finally { live.clear(); original.forEach(id=>live.add(id)) }
  assert.strictEqual(defs.LIVE_CHALLENGE_IDS,live)
})

test('every live challenge and isolated run retains source-derived tier, lever, gate, goal and peak projections',()=>{
  for(const o of golden.selectors){
    const s=structuredClone(o.state)
    assert.strictEqual(rules.getActiveChallenge(s),o.active===null?null:defs.CHALLENGE_BY_ID[o.active])
    for(const [id,value] of o.completed) assert.equal(rules.isChallengeCompleted(s,id),value)
    const [effect,has,scope]=o.effect
    assert.equal(rules.hasChallengeEffect(s,effect),has)
    assert.equal(rules.getChallengeEffectTier(s,effect),scope)
    for(const [name,value] of o.levers) assert.equal(rules.getChallengeLever(s,name,99),value)
    assert.equal(rules.getEffectiveTierCount(s),o.count)
    assert.strictEqual(rules.getEffectiveLastTier(s),core.TIER_BY_ID[o.last])
    assert.equal(rules.isDutyCycleOn(s),o.on)
    assert.equal(rules.getPurgeGoalBits(s),o.goal)
    assert.deepEqual(rules.mergeRunPeaks(golden.previous,s),o.peaks)
    for(const v of o.tiers){
      const priced=rules.getChallengeTier(s,v.id)
      assert.deepEqual(priced??null,v.priced)
      assert.equal(priced===core.TIER_BY_ID[v.id],v.same)
      assert.equal(rules.getChallengeProductionMultiplier(s,v.id),v.production)
      assert.equal(rules.getEffectiveTickspeedLevel(s,v.id),v.tickspeed)
    }
    assert.deepEqual(s,o.state)
  }
  assert.equal(rules.getChallengeTier({},'missing'),undefined)
  assert.equal(rules.getLiveChallengeForAutomation('global','missing'),null)
  assert.equal(rules.isDutyCycleOn({challenges:{activeSeconds:NaN}}),true)
})

test('source-derived clock, purchase, boundary and Memory Leak state transitions preserve exact results and no-op identity',()=>{
  const fresh=trans.createChallengeRun()
  assert.deepEqual(fresh,golden.run)
  assert.notStrictEqual(fresh,trans.createChallengeRun())
  const check=(result,expected,same,source)=>{
    assert.deepEqual(result,expected)
    assert.equal(result===source,same)
    assert.strictEqual(result.outside,source.outside)
  }
  for(const o of golden.ticks){
    const state=structuredClone(o.state)
    check(trans.tickChallengeClock(o.dt)(state),o.result,o.same,state)
    assert.deepEqual(state,o.state)
  }
  for(const o of golden.patches){
    const state=structuredClone(o.state)
    check(trans.withChallengeRun(state,o.patch),o.result,false,state)
    assert.deepEqual(state,o.state)
  }
  for(const o of golden.purchases){
    const before=structuredClone(o.before)
    const after=o.writes?{...before,owned:{...before.owned,[o.tier]:(before.owned[o.tier]??0)+1}}:before
    const afterCopy=structuredClone(after)
    check(trans.applyChallengePurchaseEffects(o.tier,before,after),o.result,o.same,after)
    assert.deepEqual(after,afterCopy)
    assert.deepEqual(before,o.before)
  }
  assert.deepEqual(Object.keys(trans.CHALLENGE_BOUNDARIES),['hardRefresh','clockDrift','dutyCycle'])
  for(const o of golden.boundaries){
    const state=structuredClone(o.state), b=trans.CHALLENGE_BOUNDARIES[o.effect]
    assert.equal(b.interval,o.interval)
    check(b.apply(state,o.tier),o.result,o.same,state)
    assert.deepEqual(state,o.state)
  }
  for(const o of golden.leaks){
    const state=structuredClone(o.state)
    check(trans.applyChallengeMemoryLeak(o.dt,state),o.result,o.same,state)
    assert.deepEqual(state,o.state)
  }
})
