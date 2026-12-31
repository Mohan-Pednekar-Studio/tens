import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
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
