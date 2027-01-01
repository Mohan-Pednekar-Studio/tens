import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { prepareWatchProject } from './prepare-ios-watch.mjs'
const project = readFileSync('ios/App/App.xcodeproj/project.pbxproj', 'utf8')
const id = '7E115800000000000000'
const app = readFileSync('ios/App/TensTV/TensTVApp.swift', 'utf8')
const read = (path) => readFileSync('ios/App/TensVisionAssets.xcassets/' + path)
const block = (suffix) => project.match(new RegExp(id + suffix + '[^\\n]* = \\{[\\s\\S]*?^\\t\\t\\};', 'm'))[0]
test('native vision target is standalone and uses the same universal identity', () => {
  const scheme = readFileSync('ios/App/App.xcodeproj/xcshareddata/xcschemes/TensVision.xcscheme','utf8')
  expect(scheme).toContain('BlueprintIdentifier="' + id + '0034"')
  expect(scheme).toContain('BuildableName="TensVision.app"')
  expect(block('0034')).toContain('dependencies = ();')
  for (const config of ['0039', '003A']) {
    expect(block(config)).toContain('SDKROOT = xros;')
    expect(block(config)).toContain('XROS_DEPLOYMENT_TARGET = 26.0;')
    expect(block(config)).toContain('TARGETED_DEVICE_FAMILY = 7;')
    expect(block(config)).toContain('PRODUCT_BUNDLE_IDENTIFIER = com.mohanpednekar.tens;')
    expect(block(config)).not.toContain('CODE_SIGN_ENTITLEMENTS')
  }
  expect(prepareWatchProject(project, false)).toContain('TensVision.app')
})
test('vision uses the same view, practice session, C engine and bundled rules as TV', () => {
  const phase=block('0035')
  for (let i=1;i<=9;i++) expect(phase).toContain(id+'000'+i)
  for (const [i,ref] of [['1','7E1157000000000000000030'],['2','7E1157000000000000000031'],['3','A7C0FFEE0000000000000004'],['4','A7C0FFEE0000000000000006']]) {
    expect(project).toContain(id+'000'+i)
    expect(project.split('\n').find(line=>line.includes(id+'000'+i+' /*')&&line.includes('fileRef'))).toContain('fileRef = '+ref)
  }
  expect(block('0037')).toContain(id+'000A')
  expect(app).toContain('.defaultSize(width: 960, height: 760)')
  expect(app).toContain('.adaptive(minimum: choiceWidth)')
  expect(app).toContain('Button("Play practice", action: model.start)')
  expect(app).toContain('.disabled(!choice.enabled)')
  expect(app).toContain('if phase == .background { model.leave() }')
})
test('layered vision icon is square with opaque back and transparent front', () => {
  const root='TensVisionIcon.solidimagestack/'
  expect(JSON.parse(read(root+'Contents.json')).layers.map(x=>x.filename)).toEqual(['Front.solidimagestacklayer','Back.solidimagestacklayer'])
  for (const layer of ['Front','Back']) {
    const dir=root+layer+'.solidimagestacklayer/Content.imageset/'
    const image=JSON.parse(read(dir+'Contents.json')).images[0]
    expect(image.idiom).toBe('vision')
    expect(image.scale).toBe('2x')
    const png=read(dir+image.filename)
    expect(png.readUInt32BE(16)).toBe(1024)
    expect(png.readUInt32BE(20)).toBe(1024)
    expect(png[25]).toBe(layer==='Front'?6:2)
  }
})
