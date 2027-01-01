import { execFileSync, spawnSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { expect, it } from 'vitest'
import { prepareInternalICloudProject } from './prepare-ios-icloud.mjs'

const project = readFileSync('ios/App/App.xcodeproj/project.pbxproj', 'utf8')
const fastfile = readFileSync('fastlane/Fastfile', 'utf8')

it('enables only the TENS App Release target and rejects ambiguous or premodified source', () => {
  const after = prepareInternalICloudProject(project)
  expect(after.match(/TENS_ICLOUD_BACKUP_ENABLED = NO;/g)).toHaveLength(1)
  expect(after.match(/TENS_ICLOUD_BACKUP_ENABLED = YES;/g)).toHaveLength(1)
  expect(after.match(/CODE_SIGN_ENTITLEMENTS = App\/iCloudBackup\.entitlements;/g)).toHaveLength(1)
  expect(after).toMatch(/\/\* Release \*\/ = \{[^}]*PRODUCT_BUNDLE_IDENTIFIER = com\.mohanpednekar\.tens;\s*TENS_ICLOUD_BACKUP_ENABLED = YES;\s*CODE_SIGN_ENTITLEMENTS = App\/iCloudBackup\.entitlements;/)
  expect(() => prepareInternalICloudProject(after)).toThrow(/default-off/)
  expect(() => prepareInternalICloudProject(project + project)).toThrow(/uniquely/)
})

it('refuses public or unclassified CLI builds and checks the signed archive before upload', () => {
  const dir = mkdtempSync(join(tmpdir(), 'tens-icloud-'))
  const path = join(dir, 'project.pbxproj')
  try {
    writeFileSync(path, project)
    for (const lane of ['', 'external']) {
      const run = spawnSync(process.execPath, ['scripts/prepare-ios-icloud.mjs', path], { env: { ...process.env, TESTFLIGHT_CADENCE_LANE: lane } })
      expect(run.status).not.toBe(0)
      expect(readFileSync(path, 'utf8')).toBe(project)
    }
    execFileSync(process.execPath, ['scripts/prepare-ios-icloud.mjs', path], { env: { ...process.env, TESTFLIGHT_CADENCE_LANE: 'internal' } })
    expect(readFileSync(path, 'utf8')).toBe(prepareInternalICloudProject(project))
  } finally { rmSync(dir, { force: true, recursive: true }) }
  expect(fastfile).toContain("icloud_internal = internal_only && cadence == 'internal'")
  expect(fastfile.indexOf('iCloud is missing from the signed')).toBeLessThan(fastfile.indexOf("sh('xcodebuild', '-exportArchive'"))
  expect(fastfile).toContain("export[:iCloudContainerEnvironment] = 'Production'")
})

it('checks iCloud from Internal What to Test notes, never from public notes', async () => {
  const { makeBetaNotes } = await import('./store-release-notes.mjs')
  const changelog = readFileSync('CHANGELOG.md', 'utf8')
  const version = JSON.parse(readFileSync('package.json', 'utf8')).version
  expect(makeBetaNotes({ changelog, version, mode: 'internal', icloudEnabled: true })).toContain('disposable normal slot')
  expect(makeBetaNotes({ changelog, version, mode: 'internal' })).not.toContain('Set up automatic sync')
  for (const mode of ['external', 'external-snapshot']) {
    expect(makeBetaNotes({ changelog, version, mode, icloudEnabled: true })).not.toContain('Set up automatic sync')
  }
})

it('uses the combined entitlement only when Game Center is opted into', () => {
  const combined = prepareInternalICloudProject(project, { gameCenter: true })
  expect(combined.match(/CODE_SIGN_ENTITLEMENTS = App\/iCloudAndGameCenter\.entitlements;/g)).toHaveLength(1)
  const original = readFileSync('ios/App/App/iCloudBackup.entitlements', 'utf8')
  const next = readFileSync('ios/App/App/iCloudAndGameCenter.entitlements', 'utf8')
  expect(next.replace('\n    <key>com.apple.developer.game-center</key>\n    <true/>', '')).toBe(original)
  expect(fastfile.indexOf('Signed Game Center capability')).toBeLessThan(fastfile.indexOf("sh('xcodebuild', '-exportArchive'"))
})

const appTarget = '504EC3031FED79650016851F'
const tvTarget = '7E1157000000000000000034'
const appList = '504EC3161FED79650016851F'
const tvList = '7E1157000000000000000038'
const appDebug = '504EC3171FED79650016851F'
const appRelease = '504EC3181FED79650016851F'
const tvRelease = '7E115700000000000000003A'
const projectRelease = '504EC3151FED79650016851F'
const block = (source, id) => {
  const match = source.match(new RegExp('^\\t\\t'+id+'(?: /\\* [^\\n]*? \\*/)? = \\{\\n[\\s\\S]*?^\\t\\t\\};','m'))
  if (!match) throw new Error('Missing expected test block '+id)
  return match[0]
}
const alter = (source, id, edit) => {
  const before = block(source,id)
  const after = edit(before)
  if (before === after) throw new Error('Test mutation did not change '+id)
  return source.replace(before, () => after)
}
const extraSetting = text => body => body.replace('buildSettings = {\n',()=> 'buildSettings = {\n\t\t\t\t'+text+'\n')

it('follows the App Release configuration while preserving every TV, Watch, Debug and other project byte', () => {
  const originalApp = block(project, appRelease)
  const expectedApp = originalApp.replace('TENS_ICLOUD_BACKUP_ENABLED = NO;',
    'TENS_ICLOUD_BACKUP_ENABLED = YES;\n\t\t\t\tCODE_SIGN_ENTITLEMENTS = App/iCloudBackup.entitlements;')
  // Both native platform targets legitimately use the same bundle identity.
  expect(block(project,tvRelease)).toContain('PRODUCT_BUNDLE_IDENTIFIER = com.mohanpednekar.tens;')
  expect(block(project,tvRelease)).toContain('SDKROOT = appletvos;')
  expect(originalApp).not.toContain('SDKROOT')
  expect(block(project,projectRelease)).toContain('SDKROOT = iphoneos;')
  const result = prepareInternalICloudProject(project)
  expect(result).toBe(project.replace(originalApp,expectedApp))
  expect(block(result,tvRelease)).toBe(block(project,tvRelease))
  expect(block(result,appDebug)).toBe(block(project,appDebug))
  expect(block(result,projectRelease)).toBe(block(project,projectRelease))
  expect(prepareInternalICloudProject(project,{gameCenter:true})).toBe(
    project.replace(originalApp,expectedApp.replace('iCloudBackup.entitlements','iCloudAndGameCenter.entitlements')))
})

it('refuses ambiguous ownership or a malformed target, list, project or release reference', () => {
  const swap = (source,left,right) => source.replaceAll(left,'SWAP_PLACEHOLDER').replaceAll(right,left).replaceAll('SWAP_PLACEHOLDER',right)
  const cases = [
    ['second App target', alter(project,tvTarget,b=>b.replace('name = TensTV;','name = App;'))],
    ['shared App configuration list', alter(project,tvTarget,b=>b.replace(tvList,appList))],
    ['App list redirects to TV', alter(project,appTarget,b=>b.replace(appList,tvList))],
    ['two distinct targets switch their lists', alter(alter(project,appTarget,b=>b.replace(appList,tvList)),tvTarget,b=>b.replace(tvList,appList))],
    ['Release shared by two lists', alter(project,tvList,b=>b.replace(tvRelease,appRelease))],
    ['two distinct lists switch Release IDs', alter(alter(project,appList,b=>b.replace(appRelease,tvRelease)),tvList,b=>b.replace(tvRelease,appRelease))],
    ['unknown Release reference', alter(project,appList,b=>b.replace(appRelease,'FFFFFFFFFFFFFFFFFFFFFFFF'))],
    ['two Releases in the App list', alter(project,appDebug,b=>b.replace('name = Debug;','name = Release;'))],
    ['duplicate target object ID', project.replace(block(project,tvTarget),block(project,tvTarget)+'\n'+block(project,appTarget))],
    ['duplicate App configuration object ID', project.replace(block(project,tvRelease),block(project,tvRelease)+'\n'+block(project,appRelease))],
    ['duplicate config list object ID', project.replace(block(project,tvList),block(project,tvList)+'\n'+block(project,appList))],
    ['duplicate project root', project.replace(/^(\trootObject = [^\n]+)$/m,'$1\n$1')],
    ['mismatched project root', project.replace(/^(\trootObject = )[A-F0-9]{24}/m,'$1FFFFFFFFFFFFFFFFFFFFFFFF')],
    ['App absent from actual project', project.replace('\t\t\t\t'+appTarget+' /* App */,\n','')],
    ['malformed target closing brace', project.replace(block(project,appTarget),block(project,appTarget).replace(/\t\t\};$/,''))],
    ['wrong application product type', alter(project,appTarget,b=>b.replace('"com.apple.product-type.application"','"com.apple.product-type.bundle.ui-testing"'))]
  ]
  for (const [name, malformed] of cases) {
    expect(malformed,name).not.toBe(project)
    expect(()=>prepareInternalICloudProject(malformed),name).toThrow()
  }
  // Renaming the two unique IDs everywhere does not change the target graph.
  // We follow the ownership references, not a hardcoded Release object ID.
  const renamed = swap(project,appRelease,tvRelease)
  expect(prepareInternalICloudProject(renamed)).toBe(swap(prepareInternalICloudProject(project),appRelease,tvRelease))
})

it('refuses non-iOS, conditional, ambiguous, inherited or already enabled signing settings', () => {
  for (const [name, malformed] of [
    ['project uses tvOS', alter(project,projectRelease,b=>b.replace('SDKROOT = iphoneos;','SDKROOT = appletvos;'))],
    ['target overrides SDK to tvOS', alter(project,appRelease,extraSetting('SDKROOT = appletvos;'))],
    ['conditional SDK override', alter(project,appRelease,extraSetting('"SDKROOT[sdk=iphoneos*][arch=arm64]" = appletvos;'))],
    ['duplicate SDK', alter(project,projectRelease,extraSetting('SDKROOT = appletvos;'))],
    ['non-iOS supported platforms', alter(project,appRelease,extraSetting('SUPPORTED_PLATFORMS = appletvos;'))],
    ['wrong device family', alter(project,appRelease,b=>b.replace('TARGETED_DEVICE_FAMILY = "1,2";','TARGETED_DEVICE_FAMILY = 3;'))],
    ['wrong bundle', alter(project,appRelease,b=>b.replace('PRODUCT_BUNDLE_IDENTIFIER = com.mohanpednekar.tens;','PRODUCT_BUNDLE_IDENTIFIER = com.mohanpednekar.other;'))],
    ['wrong app plist', alter(project,appRelease,b=>b.replace('INFOPLIST_FILE = App/Info.plist;','INFOPLIST_FILE = TensTV/Info.plist;'))],
    ['inherited configuration file', alter(project,appRelease,b=>b.replace('isa = XCBuildConfiguration;','isa = XCBuildConfiguration;\n\t\t\tbaseConfigurationReference = FFFFFFFFFFFFFFFFFFFFFFFF;'))],
    ['duplicate iCloud flag', alter(project,appRelease,extraSetting('TENS_ICLOUD_BACKUP_ENABLED = YES;'))],
    ['conditional iCloud flag', alter(project,appRelease,extraSetting('"TENS_ICLOUD_BACKUP_ENABLED[sdk=iphoneos*]" = YES;'))],
    ['existing target entitlements', alter(project,appRelease,extraSetting('CODE_SIGN_ENTITLEMENTS = App/other.entitlements;'))],
    ['conditional target entitlements', alter(project,appRelease,extraSetting('"CODE_SIGN_ENTITLEMENTS[sdk=iphoneos*][arch=arm64]" = App/other.entitlements;'))],
    ['inherited project entitlements', alter(project,projectRelease,extraSetting('CODE_SIGN_ENTITLEMENTS = App/other.entitlements;'))],
    ['inherited project iCloud flag', alter(project,projectRelease,extraSetting('TENS_ICLOUD_BACKUP_ENABLED = YES;'))]
  ]) {
    expect(()=>prepareInternalICloudProject(malformed),name).toThrow()
  }
  expect(()=>prepareInternalICloudProject(project,{gameCenter:'false'})).toThrow(/explicit Game Center/)
})

it('unknown CLI choice or cadence never changes the temporary source project', () => {
  const dir = mkdtempSync(join(tmpdir(), 'tens-icloud-guard-'))
  const path = join(dir, 'project.pbxproj')
  try {
    writeFileSync(path,project)
    for(const [lane,args] of [['nightly',[]],['public',[]],['internal',['unknown']],['internal',['game-center','extra']]]) {
      const run=spawnSync(process.execPath,['scripts/prepare-ios-icloud.mjs',path,...args],{
        env:{...process.env,TESTFLIGHT_CADENCE_LANE:lane}
      })
      expect(run.status).not.toBe(0)
      expect(readFileSync(path,'utf8')).toBe(project)
    }
  } finally { rmSync(dir,{force:true,recursive:true}) }
})

it('preserves unrelated literal replacement metacharacters in the selected Release body', () => {
  const literal = "TENS_TEST_LITERAL = \"$& $` $' $$\";"
  const source = alter(project,appRelease,extraSetting(literal))
  const before = block(source,appRelease)
  const expected = source.replace(before,()=>before.replace('TENS_ICLOUD_BACKUP_ENABLED = NO;',
    'TENS_ICLOUD_BACKUP_ENABLED = YES;\n\t\t\t\tCODE_SIGN_ENTITLEMENTS = App/iCloudBackup.entitlements;'))
  const result = prepareInternalICloudProject(source)
  expect(result).toBe(expected)
  expect(block(result,appRelease)).toContain(literal)
  expect(block(result,tvRelease)).toBe(block(source,tvRelease))
})

it('lexically rejects hidden entitlement and SDK overrides, not just lines with canonical spacing', () => {
  for (const assignment of [
    'CODE_SIGN_ENTITLEMENTS /* comment */ = App/other.entitlements;',
    'TENS_X = YES; CODE_SIGN_ENTITLEMENTS = App/other.entitlements;',
    'SDKROOT /* comment */ = appletvos;',
    'TENS_X = YES; SDKROOT = appletvos;',
    'CODE_SIGN_ENTITLEMENTS/*comment*/= App/other.entitlements;',
    'CODE_SIGN_ENTITLEMENTS // comment\n\t\t\t\t= App/other.entitlements;',
    '"CODE_SIGN_ENTITLEMENTS" /* comment */ = App/other.entitlements;',
    '"CODE_SIGN_ENTITLEMENTS[sdk=iphoneos*][arch=arm64]" /* comment */ = App/other.entitlements;',
    '"SDKROOT" = appletvos;',
    '"SDKROOT " = appletvos;',
    '"CODE_SIGN_ENTITLEMENTS " = App/other.entitlements;',
    '"SDKROOT[sdk=iphoneos*][arch=arm64]" = appletvos;',
    '"\\U0053DKROOT" = appletvos;',
    'TENS_X = YES; TENS_ICLOUD_BACKUP_ENABLED /* comment */ = YES;'
  ]) {
    expect(()=>prepareInternalICloudProject(alter(project,appRelease,extraSetting(assignment))),assignment).toThrow()
  }
  for(const assignment of [
    'TENS_X = YES; SDKROOT = appletvos;',
    'SDKROOT /* comment */ = appletvos;',
    'TENS_X = YES; CODE_SIGN_ENTITLEMENTS /* comment */ = App/other.entitlements;'
  ]) {
    expect(()=>prepareInternalICloudProject(alter(project,projectRelease,extraSetting(assignment))),assignment).toThrow()
  }
})

it('structural properties, configuration references and identity names cannot conceal comment or same-line duplicates', () => {
  const cases = [
    alter(project,appTarget,b=>b.replace('name = App;','name = App; name /* comment */ = TensTV;')),
    alter(project,tvTarget,b=>b.replace('name = TensTV;','name /* comment */ = App;')),
    alter(project,tvTarget,b=>b.replace('name = TensTV;','"name" = "App";')),
    alter(project,appTarget,b=>b.replace('name = App;','name = App; buildConfigurationList /* comment */ = '+tvList+';')),
    alter(project,appTarget,b=>b.replace(appList, tvList).replace('buildConfigurationList =','buildConfigurationList /* comment */ =')),
    alter(project,appList,b=>b.replace('defaultConfigurationName = Release;',
      'defaultConfigurationName = Release; buildConfigurations /* comment */ = ('+tvRelease+',);')),
    alter(project,appDebug,b=>b.replace('name = Debug;','name /* comment */ = Release;')),
    alter(project,appRelease,b=>b.replace('name = Release;','name = Release; "name" = "Release";')),
    alter(project,appRelease,b=>b.replace('name = Release;','name = Release; buildSettings /* comment */ = { SDKROOT = appletvos; };')),
    alter(project,appRelease,b=>b.replace('name = Release;','name = Release; baseConfigurationReference /* comment */ = FFFFFFFFFFFFFFFFFFFFFFFF;')),
    alter(project,appRelease,b=>b.replace('name = Release;','name = Release; baseConfigurationReferenceAnchor = FFFFFFFFFFFFFFFFFFFFFFFF; baseConfigurationReferenceRelativePath = App/other.xcconfig;')),
    project.replace(/(\trootObject = [^;]+;)/,'$1 rootObject /* comment */ = FFFFFFFFFFFFFFFFFFFFFFFF;')
  ]
  for(const malformed of cases)expect(()=>prepareInternalICloudProject(malformed)).toThrow()
})

it('preserves legitimate lexical comments, lists, same-line unrelated values and quoted semicolons', () => {
  const payload='TENS_X = "value; CODE_SIGN_ENTITLEMENTS = literal; $&"; TENS_Y = ("SDKROOT = appletvos; \\"quoted\\"; $\'", ("$&","$`"),);'
  const source = alter(
    alter(
      alter(project,appTarget,b=>b.replace('name = App;','name /* legitimate comment */ = App;')),
      appList,b=>b.replace('buildConfigurations = (','buildConfigurations /* legitimate comment */ = (')),
    appRelease,extraSetting(payload))
  const before=block(source,appRelease)
  const expected=source.replace(before,()=>before.replace('TENS_ICLOUD_BACKUP_ENABLED = NO;',
    'TENS_ICLOUD_BACKUP_ENABLED = YES;\n\t\t\t\tCODE_SIGN_ENTITLEMENTS = App/iCloudBackup.entitlements;'))
  expect(prepareInternalICloudProject(source)).toBe(expected)
  expect(block(expected,appRelease)).toContain(payload)
  expect(()=>prepareInternalICloudProject(alter(project,appRelease,extraSetting('TENS_X = (foo, /* unterminated')))).toThrow()
  expect(()=>prepareInternalICloudProject(alter(project,appRelease,extraSetting('TENS_X = (foo bar);')))).toThrow()
})
