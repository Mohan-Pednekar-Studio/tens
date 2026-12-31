import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import * as topology from '../src/storage/diskTierTopology.js'
import * as root from '../src/index.js'
import { getDiskLadderSizeBits } from '../src/storage/dataLakeTransitions.js'
import { TIER_DEFINITIONS } from '../src/economy/tierDefinitions.js'
const decode=(k,v)=>v&&typeof v==='object'&&Object.hasOwn(v,'nonfinite')?Number(v.nonfinite):v
const golden=JSON.parse(readFileSync(new URL('./fixtures/disk-tier-topology.json',import.meta.url)),decode)
// Canonical size keys can differ by one ULP across V8 versions; use the independently
// captured original ladder ordinal, then require the exact current-runtime ladder key.
const sizeOf=result=>result.step===null?result.raw:getDiskLadderSizeBits(result.step)
test('neutral disk topology and existing tier objects use the shared exact identities',()=>{
  for(const [name,value] of Object.entries(topology)) assert.equal(root[name],value)
})
test('original complete disk ladder geometry, tier status, and within-pool cache feed',()=>{
  for(const row of golden.geometry){
    const size=row.sourceStep===undefined?row.size:getDiskLadderSizeBits(row.sourceStep)
    const state=row.state,initial=JSON.stringify(state)
    const tier=row.matching===null?undefined:TIER_DEFINITIONS.find(t=>t.id===row.matching)
    assert.equal(topology.getDiskRequiredTierLevel(size),row.required)
    assert.equal(topology.getMatchingTierForDiskSize(state,size),tier)
    assert.equal(topology.getDiskRedeemTierName(state,size),row.name)
    assert.equal(topology.isDiskRedeemable(state,size),row.redeemable)
    assert.equal(topology.isDiskStrandedByAdvancedTier(state,size),row.stranded)
    assert.equal(topology.getNextDiskLadderSize(size),sizeOf(row.next))
    assert.equal(topology.canDiskSizeFeedWriteCache(size),row.canFeed)
    assert.equal(JSON.stringify(state),initial)
  }
})
test('original inverse tier-level geometry including invalid and terminal endpoints',()=>{
  for(const row of golden.inverse) assert.equal(topology.getDiskSizeForTierLevel(row.tierIndex,row.level),sizeOf(row.result))
})
