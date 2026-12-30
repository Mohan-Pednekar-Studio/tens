import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as migration from '../src/state/save-migration/index.js'
import * as root from '../src/index.js'
const vectors = JSON.parse(readFileSync(new URL('./save-baseline-vectors.json',import.meta.url)))
test('unchanged save schema API and baseline wire results',()=>{
  assert.equal(migration.SAVE_SCHEMA_VERSION,3)
  for(const key of Object.keys(migration)) assert.strictEqual(root[key],migration[key])
  for(const vector of vectors){
    const raw=structuredClone(vector.raw)
    const expected=structuredClone(vector.raw)
    assert.deepEqual(migration.adaptSaveForCurrentSchema(raw),vector.adapt)
    assert.deepEqual(migration.getSaveIncompatibilityReason(raw),vector.reason)
    if('migrate' in vector) assert.deepEqual(migration.migrateToV3(raw),vector.migrate)
    assert.deepEqual(raw,expected)
  }
})
test('non-plain object, undefined and null prototype behavior preserved',()=>{
  for(const raw of [undefined,new Date(),new Map(),new (class Save {})()]){
    assert.deepEqual(migration.adaptSaveForCurrentSchema(raw),{ok:false,reason:'invalid_payload'})
  }
  const raw=Object.assign(Object.create(null),{intro:{mainGameUnlocked:true}})
  assert.deepEqual(migration.adaptSaveForCurrentSchema(raw),{ok:true,payload:{intro:{mainGameUnlocked:true}}})
})
