import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'
import * as core from '../src/index.js'
import * as rules from '../src/compute/boostRules.js'
import * as lanes from '../src/compute/boostLanes.js'
import { createComputeBoostMechanics } from '../src/compute/boostMechanics.js'

const golden=JSON.parse(readFileSync(new URL('./power-boost-baseline-vectors.json',import.meta.url)))
const compare=(before,actual,expected)=>{
  assert.equal(actual===before,expected.same)
  assert.deepEqual(actual,expected.after)
}

test('Power Boost presets and static lane helpers preserve exact identities and legacy state semantics',()=>{
  for(const [name,value] of Object.entries({...rules,...lanes})) assert.strictEqual(core[name],value)
  assert.strictEqual(core.createComputeBoostMechanics,createComputeBoostMechanics)
  assert.deepEqual({...rules},golden.registry)
  for(const row of golden.vectors){
    const s=structuredClone(row.state),p=row.preset
    assert.deepEqual(lanes.getComputeBoostLanes(s.intro),row.lanes)
    assert.deepEqual(lanes.getComputeBoostLane(s.intro,p),row.lane)
    const stored=s.intro.computeBoosts?.[p]?.queue
    if(stored?.length) assert.strictEqual(lanes.getComputeBoostLane(s.intro,p).queue,stored)
    assert.equal(lanes.getComputeBoostCoveredTierCount(s.intro),row.covered)
    assert.equal(lanes.getUnusedComputeBoostStacks(s,p),row.unused)
    assert.equal(lanes.canReclaimComputeBoost(s,p),row.reclaimable)
    assert.equal(lanes.canForfeitComputeBoost(s,p),row.forfeitable)
    assert.equal(lanes.getDefaultComputeBoostType(s),row.default)
    assert.equal(lanes.getHighestAutomatedComputeTier(s),row.highest)
    assert.equal(lanes.isAnyComputeMergeInFlight(s),row.mergeInFlight)
    for(const v of row.fieldsInfo) assert.equal(lanes.getComputeBoostTierField(v.tier),v.field)
    compare(s,lanes.reclaimComputeBoost(p)(s),row.actions.reclaim)
    compare(s,lanes.forfeitComputeBoost(p)(s),row.actions.forfeit)
    compare(s,lanes.setComputeAutoBoostEnabled(false)(s),row.actions.toggle)
    compare(s,lanes.setDefaultComputeBoostType(p)(s),row.actions.preference)
    assert.deepEqual(s,row.state)
  }
})

test('three presets retain source-derived effect values, activation and queued lane timers without an achievement provider',()=>{
  for(const row of golden.vectors){
    const s=structuredClone(row.state),p=row.preset
    const m=createComputeBoostMechanics((state,kind)=>{
      assert.strictEqual(state,s)
      assert.ok(Object.hasOwn(row.effect,kind))
      return row.effect[kind]
    })
    assert.equal(m.getComputeBoostMultiplier(s.intro,s),row.multiple)
    assert.equal(m.getComputeBoostPoolBonusPercent(p,s),row.poolBonus)
    assert.equal(m.getComputeBoostMaxStacks(s),row.max)
    assert.equal(m.canStackComputeBoost(s,p),row.stackable)
    assert.equal(m.isStackComputeBoostTurnAvailable(s,p),row.stackTurn)
    assert.equal(m.isComputeUpgradeTurnAvailable(s),row.upgradeTurn)
    assert.equal(m.getLoginAutoBoostTier(s),row.loginTier)
    for(const v of row.fieldsInfo){
      assert.equal(m.getComputeBoostTierMultiplier(p,v.tier,s),v.multiple)
      assert.equal(m.getComputeBoostTierDurationSeconds(p,v.tier,s),v.duration)
      assert.equal(m.canActivateComputeBoost(s,p,v.tier),v.can)
      assert.equal(m.isComputeBoostTurnAvailable(s,p,v.tier),v.turn)
      assert.equal(m.getFactoryTierBoostMultiplier(s.intro,v.tier,s),v.factory)
      assert.equal(m.getComputeBoostPoolMultiplier(s.intro,v.tier,s),v.pool)
    }
    compare(s,m.activateComputeBoostCore(p,row.tier)(s),row.actions.activateCore)
    compare(s,m.tickComputeBoost(row.elapsed)(s),row.actions.tick)
    compare(s,m.tickComputeBoost(row.long)(s),row.actions.tickLong)
    assert.deepEqual(s,row.state)
  }
})
