import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import * as rules from '../src/storage/foundryCapacityRules.js'
import * as capacity from '../src/storage/foundryCapacity.js'
import * as core from '../src/index.js'
const decode=(key,value)=>value&&typeof value==='object'&&Object.hasOwn(value,'nonfinite')?Number(value.nonfinite):value
const golden=JSON.parse(readFileSync(new URL('./fixtures/foundry-capacity.json',import.meta.url)),decode)
const close=(actual,expected)=>{
 if (!Number.isFinite(actual)||!Number.isFinite(expected)||actual===0||expected===0||Number.isSafeInteger(expected)) assert.equal(actual,expected)
 else assert.ok(Math.abs(actual-expected)<=16*Number.EPSILON*Math.abs(expected),`${actual} != ${expected}`)
}
test('Capacity singleton declarations and shared package exports retain original identity',()=>{
 for(const [name,value] of Object.entries(golden.registry))assert.equal(rules[name],value)
 for(const [name,value] of Object.entries({...rules,...capacity}))assert.equal(core[name],value)
 assert.equal(capacity.getStoragePoolCount(),golden.poolCount)
})
test('raw denomination decade, next Capacity and legacy snapping match protected source',()=>{
 for(const row of golden.capacity){
  assert.equal(capacity.getByteDecade(row.bits),row.decade)
  close(capacity.getNextIntroCapacity(row.bits),row.next)
  close(capacity.snapCapacityBits(row.bits),row.snap)
  close(capacity.getDecadePowerEquivalentBits(row.bits),row.equivalent)
 }
})
test('SI pool bounds, thresholds and structural Disk sizes retain protected geometry',()=>{
 for(const row of golden.bounds){
  const actual=rules.getStoragePoolMemoryBounds(row.pool)
  close(actual.startBits,row.bounds.startBits)
  close(actual.endBits,row.bounds.endBits)
  close(capacity.getPoolCapacityUnlockThresholdBits(row.pool),row.threshold)
  const sizes=capacity.getStoragePoolSizes(row.pool)
  assert.equal(sizes.length,row.sizes.length)
  sizes.forEach((size,i)=>close(size,row.sizes[i]))
 }
 for(const row of golden.index){
  // Derive the exact local-runtime ladder rung so a floating power ULP difference does not
  // turn a valid disk into a different input on Node20/22/24.
  const size=core.getDiskLadderSizeBits(row.step)
  assert.equal(capacity.getPoolIndexForDiskSize(size),row.actual)
  assert.equal(capacity.getPoolIndexForDiskSize(size*1.001),row.invalid)
 }
 for(const row of golden.invalidIndex)assert.equal(capacity.getPoolIndexForDiskSize(row.bits),row.actual)
})
test('raw Capacity is clamped to the exact pool window without app visibility or save dependency',()=>{
 for(const row of golden.poolCapacity)close(capacity.getStoragePoolCapacityAtRawCapacity(row.bits,row.pool),row.raw)
})
