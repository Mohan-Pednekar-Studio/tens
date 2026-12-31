import { spawnSync } from 'node:child_process'
import assert from 'node:assert/strict'
import { it } from 'vitest'

const script = 'ios/App/ci_scripts/ci_pre_xcodebuild.sh'

it('allows only test-only Xcode Cloud actions using Xcode and SDK major 27; non-cloud archive unchanged', async () => {
  const {mkdtempSync,writeFileSync,rmSync}=await import('node:fs');
  const {tmpdir}=await import('node:os');
  const {join}=await import('node:path');
  const dir=mkdtempSync(join(tmpdir(),'xcode-cloud-27-'));
  try {
    writeFileSync(join(dir,'xcodebuild'),'#!/bin/bash\nset -eu\n[[ "$*" == "-version" ]] || exit 7\nprintf "%s\\n" "$MOCK_XCODE_VERSION"\n',{mode:0o755});
    writeFileSync(join(dir,'xcrun'),'#!/bin/bash\nset -eu\n[[ "$*" == "--sdk iphonesimulator --show-sdk-version" ]] || exit 7\nprintf "%s\\n" "$MOCK_SDK_VERSION"\n',{mode:0o755});
    const run=(cloud,action,xcode='Xcode 27.1\nBuild version 18B1',sdk='27.1')=>spawnSync('bash',[script],{env:{...process.env,PATH:dir+':'+process.env.PATH,CI_XCODE_CLOUD:cloud,CI_XCODEBUILD_ACTION:action,MOCK_XCODE_VERSION:xcode,MOCK_SDK_VERSION:sdk}}).status;
    for(const action of ['build','build-for-testing','test-without-building','analyze']) assert.equal(run('TRUE',action),0);
    for(const action of ['archive','','unknown']) assert.notEqual(run('TRUE',action),0);
    for(const version of ['Xcode 26.6','Xcode 28.0','Xcode 270.1','Xcode 27.beta','27.1','']) assert.notEqual(run('TRUE','build',version),0);
    for(const sdk of ['26.6','28.0','270.1','27.beta','']) assert.notEqual(run('TRUE','build','Xcode 27.1',sdk),0);
    for(const version of ['Xcode 27','Xcode 27.0','Xcode 27.3.1']) assert.equal(run('TRUE','build',version,'27'),0);
    assert.equal(run('FALSE','archive','malformed','malformed'),0);
  }finally{rmSync(dir,{recursive:true,force:true})}
})
