import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { prepareWatchProject } from './prepare-ios-watch.mjs'
const read = file => readFileSync('ios/App/App/' + file, 'utf8')
const project = readFileSync('ios/App/App.xcodeproj/project.pbxproj', 'utf8')

describe('native Mac Catalyst probe', () => {
  it('keeps both committed App configurations Catalyst-disabled with unchanged universal ID and deployment target, leaving Watch untouched', () => {
    expect(project.match(/SUPPORTS_MACCATALYST = NO;/g)).toHaveLength(2)
    expect(project).not.toContain('SUPPORTS_MACCATALYST = YES;')
    expect(project.match(/DERIVE_MACCATALYST_PRODUCT_BUNDLE_IDENTIFIER = NO;/g)).toHaveLength(2)
    for (const id of ['504EC3171FED79650016851F', '504EC3181FED79650016851F']) {
      const config = project.match(new RegExp(id + ' /\\* (Debug|Release) \\*/ = \\{[\\s\\S]*?^\\t\\t\\};', 'm'))[0]
      expect(config).toContain('PRODUCT_BUNDLE_IDENTIFIER = com.mohanpednekar.tens;')
      expect(config).toContain('IPHONEOS_DEPLOYMENT_TARGET = 26.0;')
      expect(config).toContain('MACOSX_DEPLOYMENT_TARGET = 26.0;')
      expect(config).toContain('SUPPORTS_MACCATALYST = NO;')
    }
    expect(project.match(/WATCHOS_DEPLOYMENT_TARGET = 11.0;/g)).toHaveLength(2)
    expect(prepareWatchProject(project, false)).toContain('Embed Watch Content')
  })

  it('admits only the separate unsigned command-line probe, never the current signed Fastlane or workflows', () => {
    const docs = readFileSync('docs/MAC_CATALYST_PROBE.md', 'utf8')
    expect(docs).toContain('SUPPORTS_MACCATALYST = NO')
    expect(docs).toContain('SUPPORTS_MACCATALYST=YES CODE_SIGNING_ALLOWED=NO CODE_SIGNING_REQUIRED=NO build')
    expect(docs).toContain('**unverified**. If Xcode does not discover that destination, stop;')
    expect(readFileSync('fastlane/Fastfile', 'utf8')).not.toContain('SUPPORTS_MACCATALYST=YES')
    for (const file of ['store-release.yml', 'ios-native-tests.yml', 'native-validation.yml']) {
      expect(readFileSync('.github/workflows/' + file, 'utf8')).not.toContain('SUPPORTS_MACCATALYST=YES')
    }
  })

  it('keeps phone-only APIs out of the Catalyst compile path', () => {
    for (const file of ['NativeAppNavPlugin.swift', 'GameHapticsPlugin.swift', 'AppIconPlugin.swift']) {
      expect(read(file)).toMatch(/^#if !targetEnvironment\(macCatalyst\)\n/)
    }
    expect(read('AppDelegate.swift')).toContain('#if !targetEnvironment(macCatalyst)\nimport WatchConnectivity\n#endif')
    expect(read('AppDelegate.swift')).toContain('if !TensDevicePlatform.isNonHandheld {')
    const bridge = read('SandboxFilePlugin.swift')
    expect(bridge).toContain('bridge?.registerPluginInstance(SandboxFilePlugin())')
    expect(bridge).toContain('bridge?.registerPluginInstance(GameServicesPlugin())')
    expect(bridge).toMatch(/#if !targetEnvironment\(macCatalyst\)[\s\S]*registerPluginInstance\(navigation\)\n        #endif/)
  })

  it('fences the iOS 26.1-only Foundation API while retaining the iOS 26.0 floor', () => {
    const app = read('AppDelegate.swift')
    const guardStart = app.indexOf('if #available(iOS 26.1, *) {')
    const visionAccess = app.indexOf('if info.isiOSAppOnVision { return true }')
    expect(guardStart).toBeGreaterThan(-1)
    expect(visionAccess).toBeGreaterThan(guardStart)
    expect(app.slice(guardStart, visionAccess)).toMatch(/^if #available\(iOS 26\.1, \*\) \{\s+$/)
    expect(app.match(/\.isiOSAppOnVision\b/g)).toHaveLength(1)
    expect(app).toContain('info.isMacCatalystApp || info.isiOSAppOnMac')
    expect(app).toContain('return idiom == .mac || idiom == .vision')
    expect(app).toContain('guard backend.watchCanonicalConfigured, WCSession.isSupported() else { return }')
    expect(read('FactoryOrientationPlugin.swift')).not.toContain('isiOSAppOnVision')
  })

  it('routes native Mac/Vision compatibility to the normal explicit no-motion action, never an automatic inverted pose', () => {
    const orientation = read('FactoryOrientationPlugin.swift')
    expect(orientation).toContain('if TensDevicePlatform.isNonHandheld {')
    expect(orientation).toContain('"strictDisplay": false, "displayUpsideDown": false,')
    expect(orientation).toContain('"motionAvailable": false, "deviceUpsideDown": false')
    expect(orientation).toContain('let strict = device.userInterfaceIdiom == .pad')
  })
})
