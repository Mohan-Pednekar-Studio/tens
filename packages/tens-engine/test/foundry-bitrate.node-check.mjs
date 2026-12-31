import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { getSiCleanEquivalentBits } from '../src/numeric/siCleanSeries.js'
import * as rules from '../src/storage/foundryBitrateRules.js'
import * as bitrate from '../src/storage/foundryBitrate.js'
import * as core from '../src/index.js'
const decode=(key,value)=>value&&typeof value==='object'&&Object.hasOwn(value,'nonfinite')?Number(value.nonfinite):value
const golden=JSON.parse(readFileSync(new URL('./fixtures/foundry-bitrate.json',import.meta.url)),decode)
const close=(actual,expected)=>{
 if (!Number.isFinite(actual)||!Number.isFinite(expected)||actual===0||expected===0||Number.isSafeInteger(expected)) assert.equal(actual,expected)
 else assert.ok(Math.abs(actual-expected)<=16*Number.EPSILON*Math.abs(expected),`${actual} != ${expected}`)
}
test('foundry Bitrate rule arrays and public package exports preserve shared singleton identity',()=>{
 assert.deepEqual({...rules},golden.registry)
 for(const [name,value] of Object.entries({...rules,...bitrate}))assert.equal(core[name],value)
})
test('Reclamation count, synced Bitrate and exponent geometry match all original disk transitions',()=>{
 for(const row of golden.exponents){
  const intro={unlockedDiskSteps:row.unlockedDiskSteps,poolExponentBonuses:structuredClone(golden.maps[row.mapIndex])}
  const before=structuredClone(intro)
  assert.equal(bitrate.getUnlockedDiskSteps(intro),row.unlocked)
  assert.equal(bitrate.getCompactedPoolCount({intro}),row.compacted)
  assert.equal(bitrate.getReclamationLevel(intro),row.reclaim)
  assert.equal(bitrate.isBitrateSyncedToCapacity(intro),row.synced)
  close(bitrate.getDataStreamSpeedExponent(intro),row.exponent)
  assert.deepEqual(intro,before)
 }
})
test('binary and SI basis ladders, legacy snapping and rate power retain protected geometry',()=>{
 for(const row of golden.basisRows){
  assert.equal(bitrate.getMaxSpeedBasisBits(row.bits),row.max)
  assert.equal(bitrate.getMaxUpgradeSpeedBasisBits(row.bits),row.upgrade)
  assert.equal(bitrate.snapBitrateBasisBits(row.bits),row.snap)
 }
 for(const row of golden.speeds) close(bitrate.getDataStreamSpeedBytesPerSecond(row.bits,row.exponent),row.actual)
})
test('legacy and synced intro states retain exact gain, next basis, upgrade rate and cost',()=>{
 for(const row of golden.rates){
  const intro={capacity:row.capacity,speedCapacity:row.speedCapacity,bitrateGainLevel:row.bitrateGainLevel,unlockedDiskSteps:row.mapIndex?30:1,poolExponentBonuses:structuredClone(golden.maps[row.mapIndex])}
  const before=structuredClone(intro)
  assert.equal(bitrate.getSpeedBasisBits(intro),row.basis)
  assert.equal(bitrate.getBitrateGainBits(intro),row.gain)
  close(bitrate.getIntroProductionRate(intro),row.rate)
  close(bitrate.getSpeedUpgradeCostBits(intro),row.price)
  assert.equal(bitrate.getNextSpeedBasisBits(intro),row.next)
  assert.deepEqual(intro,before)
 }
})


test('extreme finite Capacity returns the highest finite increasing basis for both ladders and synced Bitrate',()=>{
 const capacities=[8e32,1e300,1e307,2**1023,Number.MAX_VALUE/2,Number.MAX_VALUE*.99,Number.MAX_VALUE]
 // Enumerate representable binary exponents, independent of the production next-basis loop.
 const expected=(capacity,increment)=>{
  const candidates=Array.from({length:Math.floor((1023-3)/increment)+1},(_,i)=>2**(3+i*increment))
  return candidates.filter(basis=>getSiCleanEquivalentBits(basis)<=capacity).at(-1)
 }
 const moduleURL=new URL('../src/storage/foundryBitrate.js',import.meta.url).href
 const child=spawnSync(process.execPath,['--input-type=module','-e',`
  import { getMaxSpeedBasisBits,getMaxUpgradeSpeedBasisBits,getSpeedBasisBits } from ${JSON.stringify(moduleURL)}
  const pools=Object.fromEntries(Array.from({length:10},(_,i)=>[i+1,1]))
  const result=${JSON.stringify(capacities)}.map(capacity=>[
   getMaxSpeedBasisBits(capacity),
   getMaxUpgradeSpeedBasisBits(capacity),
   getSpeedBasisBits({capacity,speedCapacity:8,poolExponentBonuses:pools})
  ])
  process.stdout.write(JSON.stringify(result))
 `],{encoding:'utf8',timeout:3000})
 // A regression to the old non-finite loop must fail the test, not hang the test worker.
 assert.equal(child.error,undefined,child.error?.message)
 assert.equal(child.status,0,child.stderr)
 const actual=JSON.parse(child.stdout)
 assert.deepEqual(actual,capacities.map(capacity=>[expected(capacity,1),expected(capacity,2),expected(capacity,1)]))
 for(const row of actual)for(const basis of row)assert.ok(Number.isFinite(basis)&&basis>=8)
})
