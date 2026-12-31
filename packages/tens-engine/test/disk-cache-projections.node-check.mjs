import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import * as projections from '../src/storage/diskCacheProjections.js'
import * as root from '../src/index.js'
import {getDiskLadderSizeBits} from '../src/storage/dataLakeTransitions.js'
const decode=(k,v)=>v&&typeof v==='object'&&Object.hasOwn(v,'nonfinite')?Number(v.nonfinite):v
const golden=JSON.parse(readFileSync(new URL('./fixtures/disk-cache-projections.json',import.meta.url)),decode)
test('neutral disk cache projections share package identities',()=>{
  for(const [name,value] of Object.entries(projections)) assert.equal(root[name],value)
})
test('original current and legacy write-cache progress and transfer identity',()=>{
  for(const row of golden.merges){
    const {merge}=row,initial=JSON.stringify(merge)
    const transfers=projections.getDiskWriteCacheTransfers(merge)
    assert.equal(projections.getDiskWriteCacheCollectedBits(merge),row.bits)
    assert.deepEqual(transfers,row.transfers)
    assert.equal(transfers===merge?.transfers,row.sameTransfers)
    assert.equal(projections.getDiskWriteCacheSegmentFill(merge),row.segment)
    assert.equal(projections.getDiskWriteCacheFlushFill(merge),row.flush)
    assert.equal(JSON.stringify(merge),initial)
  }
  for(const row of golden.transfers) assert.equal(projections.getTransferProgressBits(row.transfer),row.progress)
  for(const row of golden.flushes) assert.equal(projections.getDiskReadCacheFlushFill(row.flush),row.fill)
})
test('original read/write cache state projections, same-object identities and actual tier-claim pauses',()=>{
  for(const row of golden.states){
    const {state,size}=row,initial=JSON.stringify(state)
    const merge=projections.getDiskWriteCacheMerge(state,size),flush=projections.getDiskReadCacheFlush(state,size)
    assert.deepEqual(merge,row.merge)
    assert.deepEqual(flush,row.flush)
    assert.equal(merge===state.intro?.diskWriteCache?.[size],row.sameMerge)
    assert.equal(flush===state.intro?.diskReadCacheFlush?.[size],row.sameFlush)
    assert.equal(projections.isDiskFillExpedited(state,size),row.expedited)
    assert.equal(projections.isDiskWriteCacheCollectPaused(state,size),row.writePaused)
    assert.equal(projections.isDiskReadCacheFlushPaused(state,size),row.readPaused)
    assert.equal(JSON.stringify(state),initial)
  }
})
test('original canonical source size and read-cache structural pool boundaries',()=>{
  for(const row of golden.sizes){
    const size=row.step===undefined?row.size:getDiskLadderSizeBits(row.step)
    // Use original captured ladder ordinal, exact local-runtime key.
    assert.equal(projections.getDiskWriteCacheSourceSize(size),row.sourceStep===null?row.source:getDiskLadderSizeBits(row.sourceStep))
    assert.equal(projections.isDiskReadCacheEligible(size),row.eligible)
  }
})
