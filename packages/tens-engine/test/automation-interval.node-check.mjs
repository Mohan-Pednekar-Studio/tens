import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'
import * as core from '../src/index.js'
import * as rules from '../src/automation/intervalRules.js'
import * as staticRules from '../src/automation/intervalMechanics.js'
import { createAutomationIntervalMechanics } from '../src/automation/intervalPurchases.js'
import * as numeric from '../src/numeric/siCleanSeries.js'

const golden=JSON.parse(readFileSync(new URL('./automation-interval-baseline-vectors.json',import.meta.url)))
// As for prior numeric golden fixtures, composed pow/log may differ by a few
// ULPs. Keep safe integers, zero, and all discrete/guard outcomes strict.
const exactNumber=(actual,expected)=>{
  if(Object.is(actual,expected)) return
  assert.ok(!Number.isSafeInteger(expected) && expected!==0 &&
    Number.isFinite(actual) && Number.isFinite(expected) &&
    Math.abs(actual-expected)<=8*Number.EPSILON*Math.abs(expected),
    `expected ${expected}, got ${actual}`)
}
const compare=(before,actual,expected)=>{
  assert.equal(actual===before,expected.same)
  assert.deepEqual(actual,{...before,...expected.changed})
}
const resolver=()=>{throw new Error('purchase must use purchased interval, not an achievement-adjusted rate')}

test('automation registry and SI-clean numeric kernels retain prior export and arithmetic contracts',()=>{
  for(const [name,value] of Object.entries({...rules,...staticRules,...numeric})) assert.strictEqual(core[name],value)
  assert.deepEqual({...rules},golden.registry)
  for(const [bits,next,clean,binary] of golden.geometry){
    exactNumber(core.getNextSiDoubledValue(bits),next)
    exactNumber(core.getSiCleanEquivalentBits(bits),clean)
    exactNumber(core.getBinaryCleanEquivalentBits(bits),binary)
  }
  for(const [level,want] of golden.factors) exactNumber(core.getSiCleanDoublingFactor(level),want)
  for(const [base,level,want] of golden.costs) exactNumber(core.siCleanSeriesCost(base,level),want)
  for(const row of golden.milestones) compare(row.s,core.applyAutobuyerMilestones(row.s),row.after)
})

test('tier and global interval, bulk caps, unlock milestones and purchase cost ladders preserve source-derived values',()=>{
  for(const row of golden.intervalRows){
    const {id,level,s}=row
    const m=createAutomationIntervalMechanics({getAchievementEffect:(state,kind)=>{
      assert.strictEqual(state,s)
      assert.equal(kind,'tierAutobuyerInterval')
      return row.effect
    }})
    assert.equal(core.getAutobuyerBaseIntervalSeconds(id),row.base)
    assert.equal(core.getAutobuyerIntervalMaxLevel(id),row.max)
    exactNumber(core.getAutobuyerIntervalSecondsAtLevel(id,level),row.at)
    exactNumber(core.getPurchasedAutobuyerIntervalSeconds(s,id),row.purchased)
    exactNumber(m.getAutobuyerIntervalSeconds(s,id),row.effective)
    assert.equal(core.getAutobuyerBulkExtraLevels(s,id),row.extra)
    assert.equal(core.getAutobuyerBulkLevels(s,id),row.bulk)
    assert.equal(core.getAutobuyerSpeedUpgradeMaxLevel(id),row.speedMax)
    exactNumber(core.getAutobuyerIntervalUpgradeCost(level,id),row.cost)
    exactNumber(core.getTierTickspeedIntervalSeconds(s,id),row.tick)
    exactNumber(core.getTierTickspeedIntervalUpgradeCost(level,id),row.tickCost)
    assert.equal(core.getTierTickspeedIntervalMaxLevel(),row.tickMax)
    assert.equal(core.getAutobuyerUnlockCost(id),row.unlockCost)
    assert.equal(core.getAutobuyerUnlockMilestone(id),row.unlock)
    assert.equal(core.getTierTickspeedAutobuyerMilestone(id),row.tickUnlock)
  }
  for(const row of golden.globalRows){
    const {key,level,s}=row
    const m=createAutomationIntervalMechanics({getAchievementEffect:(state,kind)=>{
      assert.strictEqual(state,s)
      assert.equal(kind,'globalAutomationInterval')
      return row.effect
    }})
    assert.equal(core.getAutomationIntervalMaxLevel(key),row.max)
    exactNumber(core.getPurchasedAutomationIntervalSeconds(s,key),row.purchased)
    exactNumber(m.getAutomationIntervalSeconds(s,key),row.effective)
    exactNumber(core.getAutomationIntervalUpgradeCost(key,level),row.cost)
    assert.equal(core.isAutomationIntervalChainUnlocked(s,key),row.unlocked)
  }
})

test('all three PP purchase chains retain original admission, challenge gating and achievement callback boundaries',()=>{
  for(const row of golden.cases){
    const s=structuredClone({...golden.initial,...row.overrides})
    const before=structuredClone(s)
    let marked=0
    const m=createAutomationIntervalMechanics({
      getAchievementEffect:resolver,
      isProductionFrozen:state=>{assert.strictEqual(state,s);return row.frozen},
      markFastAutobuyerUpgrade:(after,previous,next)=>{
        marked++
        assert.ok(row.mark)
        compare(s,after,row.mark.state)
        exactNumber(previous,row.mark.previousInterval)
        exactNumber(next,row.mark.nextInterval)
        return {...s,...row.after.changed}
      },
    })
    const buy=row.kind==='tierAutobuyer'?m.buyAutobuyerIntervalUpgrade:row.kind==='tierTickspeed'?m.buyTierTickspeedIntervalUpgrade:m.buyAutomationIntervalUpgrade
    compare(s,buy(row.key)(s),row.after)
    assert.equal(marked,row.mark?1:0)
    assert.deepEqual(s,before)
  }
})
