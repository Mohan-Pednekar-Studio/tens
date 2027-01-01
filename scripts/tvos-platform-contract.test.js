import { readFileSync, statSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { prepareWatchProject } from './prepare-ios-watch.mjs'

const pbx = readFileSync('ios/App/App.xcodeproj/project.pbxproj', 'utf8')
const schemes = 'ios/App/App.xcodeproj/xcshareddata/xcschemes/'
const tv = (path) => readFileSync('ios/App/TensTV/' + path, 'utf8')

describe('native TV practice target', () => {
  it('has a standalone shared scheme with the same universal app identity and tvOS26', () => {
    const scheme = readFileSync(schemes + 'TensTV.xcscheme', 'utf8')
    expect(scheme).toContain('BlueprintIdentifier="7E1157000000000000000034"')
    expect(scheme).toContain('BlueprintName="TensTV"')
    expect(scheme).toContain('BuildableName="TensTV.app"')
    expect(scheme).toContain('buildForArchiving="YES"')
    for (const name of ['0039', '003A']) {
      const config = pbx.match(new RegExp('7E115700000000000000' + name + ' /\\* (Debug|Release) \\*/ = \\{[\\s\\S]*?^\\t\\t\\};', 'm'))[0]
      expect(config).toContain('SDKROOT = appletvos;')
      expect(config).toContain('TVOS_DEPLOYMENT_TARGET = 26.0;')
      expect(config).toContain('PRODUCT_BUNDLE_IDENTIFIER = com.mohanpednekar.tens;')
      expect(config).not.toContain('CODE_SIGN_ENTITLEMENTS')
    }
    expect(prepareWatchProject(pbx, false)).toContain('TensTV.app')
    expect(pbx).not.toContain('Embed Watch Content')
  })

  it('reuses exact Watch source and bundled mode, not a second rules engine', () => {
    expect(pbx).toContain('fileRef = A7C0FFEE0000000000000004 /* MinuteFrame.swift */')
    expect(pbx).toContain('fileRef = A7C0FFEE0000000000000006 /* JSMinuteEngine.swift */')
    expect(pbx).toContain('fileRef = A7C0FFEE000000000000000D /* minute-engine.js */')
    expect(tv('TVPracticeSession.swift')).toContain('engine.start(.free(wallMs: wallMilliseconds))')
    expect(tv('TVPracticeSession.swift')).toContain('!engine.canonicalProgressSupported')
    expect(tv('TVPracticeSession.swift')).not.toMatch(/UserDefaults|CloudKit|GameKit|AttemptBank\(/)
    expect(tv('TensTVApp.swift')).toContain('Button("Play practice"')
    expect(tv('TensTVApp.swift')).toContain('ForEach(frame.choices)')
    expect(tv('TensTVApp.swift')).toContain('.disabled(!choice.enabled)')
  })

  it('ships both landscape icon scales and top shelf artwork', () => {
    const root = 'ios/App/TensTV/Assets.xcassets/App Icon & Top Shelf Image.brandassets/'
    const assets = JSON.parse(readFileSync(root + 'Contents.json', 'utf8')).assets
    const expected = [
      ['App Icon - App Store.imagestack',1280,768,1],
      ['App Icon.imagestack',400,240,2],
      ['Top Shelf Image Wide.imageset',2320,720,2],
      ['Top Shelf Image.imageset',1920,720,2]
    ]
    expect(assets.map(a => a.filename)).toEqual(expected.map(a => a[0]))
    for (const [name,w,h,scales] of expected) {
      const sets = name.endsWith('.imagestack')
        ? ['Back.imagestacklayer/Content.imageset/','Front.imagestacklayer/Content.imageset/']
        : ['']
      for (const path of sets) {
        const base = root + name + '/' + path
        const list = JSON.parse(readFileSync(base + 'Contents.json', 'utf8')).images
        expect(list).toHaveLength(scales)
        for (let i = 0; i < scales; i++) {
          expect(statSync(base + list[i].filename).size).toBeGreaterThan(100)
          const image = readFileSync(base + list[i].filename)
          expect(image.readUInt32BE(16)).toBe(w * (i+1))
          expect(image.readUInt32BE(20)).toBe(h * (i+1))
        }
      }
    }
  })
})
