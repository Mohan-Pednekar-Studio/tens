import { existsSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it, vi } from 'vitest'
import capacitorConfig, { ADS_PLUGIN, IAP_PLUGIN, buildIncludePlugins } from '../../capacitor.config.js'
import { DEV_BUILD_PATH_PATTERN, STANDALONE_PAGE_PATH_PATTERN, addH5TestCsp, buildFeaturesModule, createViteConfig, resolveFeatureFlags, resolveReleaseProfile, productionWebBoundaryPlugin, webReleaseManifest } from '../../viteConfigFactory.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..')

function pluginNames(config) {
  return config.plugins.flat(Infinity).map((plugin) => plugin && plugin.name)
}

describe('native deployment targets', () => {
  it('requires iOS and iPadOS 26 consistently in the project and app-local Capacitor package', () => {
    const project = readFileSync(join(root, 'ios/App/App.xcodeproj/project.pbxproj'), 'utf8')
    const iosTargets = [...project.matchAll(/IPHONEOS_DEPLOYMENT_TARGET = ([^;]+);/g)].map(match => match[1])
    expect(iosTargets).toEqual(Array(6).fill('26.0'))
    const appPackage = readFileSync(join(root, 'ios/App/CapApp-SPM/Package.swift'), 'utf8')
    expect(capacitorConfig.experimental.ios.spm.swiftToolsVersion).toBe('6.2')
    expect(appPackage).toMatch(/^\/\/ swift-tools-version: 6\.2$/m)
    expect(appPackage).toMatch(/platforms: \[\.iOS\(\.v26\)\]/)
  })

  it('leaves the independent Watch and Android deployment floors unchanged', () => {
    const project = readFileSync(join(root, 'ios/App/App.xcodeproj/project.pbxproj'), 'utf8')
    const watchTargets = [...project.matchAll(/WATCHOS_DEPLOYMENT_TARGET = ([^;]+);/g)].map(match => match[1])
    expect(watchTargets).toEqual(['11.0', '11.0'])
    expect(readFileSync(join(root, 'android/variables.gradle'), 'utf8')).toMatch(/minSdkVersion = 34\b/)
  })
})

describe('versioned release profile', () => {
  it('keeps the production candidate core-only despite Alpha settings being present', () => {
    const env = {
      TENS_RELEASE_PROFILE: 'production', TENS_IOS_INTERNAL_DEV_MODE: '1',
      VITE_TENS_ADS_ENABLED: 'true', VITE_TENS_IAP_ENABLED: 'true', VITE_TENS_GAME_SERVICES_ENABLED: 'true',
      VITE_FIREBASE_API_KEY: 'key', VITE_FIREBASE_PROJECT_ID: 'project', VITE_FIREBASE_APP_ID: 'id',
      VITE_SENTRY_DSN: 'https://key@o1.ingest.sentry.io/1',
    }
    expect(resolveFeatureFlags({ capacitor: true, localDev: true, env })).toEqual({
      DEV_MODE_ENABLED: false, IS_NATIVE_BUILD: true, ADS_ENABLED: false, WEB_ADS_ENABLED: false, IAP_ENABLED: false, HIDE_PAID_THEMES: true,
      GAME_SERVICES_ENABLED: false, CLOUD_SAVE_ENABLED: false, ICLOUD_ENABLED: false,
      ERROR_REPORTING_ENABLED: false, SPRINTS_ENABLED: false, NAV_ACCESSORY_ENABLED: false, MIN_IT_ENABLED: false, DARK_WEB_ENABLED: false,
      SANDBOX_ENABLED: false, SUPPORTER_REDEMPTION_ENABLED: false,
    })
    expect(buildIncludePlugins(env)).toEqual(['@capacitor/splash-screen'])
    expect(resolveFeatureFlags({ env }).HIDE_PAID_THEMES).toBe(true)
    expect(resolveFeatureFlags({ capacitor: true, env: {} }).HIDE_PAID_THEMES).toBe(false)
  })

  it('scopes the dedicated Sentry variable to iOS TestFlight while the public contract disables it', () => {
    const workflow = readFileSync(join(root, '.github/workflows/store-release.yml'), 'utf8')
    const build = workflow.split('      - name: Build web assets and sync the iOS project\n')[1]?.split('      - name:')[0]
    expect(build).toContain("if: env.IOS_ACTION == 'testflight'")
    expect(build).toContain("VITE_SENTRY_DSN: ${{ env.TENS_RELEASE_PROFILE != 'production' && vars.VITE_SENTRY_DSN_IOS_TESTFLIGHT || '' }}")
    expect(build).not.toMatch(/vars\.VITE_SENTRY_DSN\b/)
    const android = workflow.split('      - name: Build the signed release AAB\n')[1]?.split('      - name:')[0]
    expect(android).toContain('VITE_SENTRY_DSN: ${{ vars.VITE_SENTRY_DSN }}')
    expect(android).not.toContain('VITE_SENTRY_DSN_IOS_TESTFLIGHT')
    expect(workflow.match(/VITE_SENTRY_DSN:/g)).toHaveLength(2)
    expect(workflow.match(/vars\.VITE_SENTRY_DSN_IOS_TESTFLIGHT\b/g)).toHaveLength(1)
    expect(existsSync(join(root, '.github/workflows/deploy.yml'))).toBe(false)
    const dsn = 'https://key@o1.ingest.sentry.io/1'
    expect(resolveFeatureFlags({ capacitor: true, env: { TENS_RELEASE_PROFILE: 'alpha', VITE_SENTRY_DSN: dsn } }).ERROR_REPORTING_ENABLED).toBe(true)
    expect(resolveFeatureFlags({ capacitor: true, env: { TENS_RELEASE_PROFILE: 'beta', VITE_SENTRY_DSN: dsn } }).ERROR_REPORTING_ENABLED).toBe(false)
    expect(resolveFeatureFlags({ capacitor: true, env: { TENS_RELEASE_PROFILE: 'production', VITE_SENTRY_DSN: dsn } }).ERROR_REPORTING_ENABLED).toBe(false)
  })

  it('uses the same core-only contract for Production web, Production native and external native Beta while retaining full Dev', () => {
    const staleAlpha = {
      TENS_IOS_INTERNAL_DEV_MODE: '1', VITE_TENS_ADS_ENABLED: 'true', VITE_TENS_IAP_ENABLED: 'true',
      VITE_TENS_GAME_SERVICES_ENABLED: 'true', VITE_TENS_WEB_ADS_TEST_ENABLED: 'true',
      VITE_TENS_WEB_ADS_PUBLISHER_ID: 'ca-pub-8461267645140497',
      VITE_FIREBASE_API_KEY: 'key', VITE_FIREBASE_PROJECT_ID: 'project', VITE_FIREBASE_APP_ID: 'id',
      VITE_SENTRY_DSN: 'https://key@o1.ingest.sentry.io/1',
    }
    const web = resolveFeatureFlags({ env: staleAlpha })
    const native = resolveFeatureFlags({ capacitor: true, env: { ...staleAlpha, TENS_RELEASE_PROFILE: 'production' } })
    expect(resolveFeatureFlags({ capacitor: true, env: { ...staleAlpha, TENS_RELEASE_PROFILE: 'beta' } })).toEqual(native)
    const internalDev = resolveFeatureFlags({ capacitor: true, env: staleAlpha })
    expect(internalDev).toMatchObject({ DEV_MODE_ENABLED: true, ADS_ENABLED: true, IAP_ENABLED: true, GAME_SERVICES_ENABLED: true, CLOUD_SAVE_ENABLED: true, ICLOUD_ENABLED: true, ERROR_REPORTING_ENABLED: true, SPRINTS_ENABLED: true, NAV_ACCESSORY_ENABLED: true, MIN_IT_ENABLED: true, DARK_WEB_ENABLED: true, SANDBOX_ENABLED: true, SUPPORTER_REDEMPTION_ENABLED: true, IS_NATIVE_BUILD: true, WEB_ADS_ENABLED: false, HIDE_PAID_THEMES: false })
    const contract = JSON.parse(readFileSync(join(root, 'release-features.json'), 'utf8'))
    for (const gate of Object.values(contract)) expect(gate.beta).toBe(gate.production)
    expect(web).toEqual({ ...native, IS_NATIVE_BUILD: false })
    expect(web).toMatchObject({
      DEV_MODE_ENABLED: false, ADS_ENABLED: false, WEB_ADS_ENABLED: false, IAP_ENABLED: false,
      HIDE_PAID_THEMES: true, GAME_SERVICES_ENABLED: false, CLOUD_SAVE_ENABLED: false,
      ICLOUD_ENABLED: false, SPRINTS_ENABLED: false, NAV_ACCESSORY_ENABLED: false, MIN_IT_ENABLED: false, DARK_WEB_ENABLED: false,
      SANDBOX_ENABLED: false, SUPPORTER_REDEMPTION_ENABLED: false, ERROR_REPORTING_ENABLED: false,
    })
    expect(resolveReleaseProfile({ env: {} })).toBe('production')
    expect(resolveReleaseProfile({ localDev: true })).toBe('')
    expect(resolveReleaseProfile({ capacitor: true })).toBe('')
    expect(resolveFeatureFlags({ localDev: true, env: {} })).toMatchObject({
      ICLOUD_ENABLED: true, SPRINTS_ENABLED: true, NAV_ACCESSORY_ENABLED: true, MIN_IT_ENABLED: true, DARK_WEB_ENABLED: true,
      SANDBOX_ENABLED: true, SUPPORTER_REDEMPTION_ENABLED: true,
    })
    for (const requested of ['', 'alpha', 'beta', 'production']) {
      const env = { ...staleAlpha, CF_PAGES: '1', TENS_RELEASE_PROFILE: requested }
      expect(resolveReleaseProfile({ env })).toBe('production')
      expect(resolveFeatureFlags({ env })).toEqual(web)
    }
    expect(() => resolveFeatureFlags({ env: { TENS_RELEASE_PROFILE: 'typo' } })).toThrow(/Unknown TENS_RELEASE_PROFILE/)
  })

  it('records only effective public profile, SHA and boolean features in a built web manifest', () => {
    const sha = 'a'.repeat(40)
    const env = { CF_PAGES: '1', CF_PAGES_COMMIT_SHA: sha, TENS_RELEASE_PROFILE: 'alpha', VITE_FIREBASE_API_KEY: 'private-test' }
    const proof = webReleaseManifest({ env })
    expect(proof).toEqual({ profile: 'production', sourceSha: sha, features: resolveFeatureFlags({ env }) })
    expect(JSON.stringify(proof)).not.toContain('private-test')
    const plugin = createViteConfig({ env }).plugins.find(p => p.name === 'tens-web-release-manifest')
    const emitFile = vi.fn()
    plugin.generateBundle.call({ emitFile })
    expect(emitFile).toHaveBeenCalledOnce()
    const artifact = emitFile.mock.calls[0][0]
    expect(artifact.fileName).toBe('release-features.json')
    expect(JSON.parse(artifact.source)).toEqual(proof)
    expect(webReleaseManifest({ env: { GITHUB_SHA: sha, TENS_RELEASE_PROFILE: 'beta' } }).sourceSha).toBe(sha)
    expect(webReleaseManifest({ env: {} }).sourceSha).toBeNull()
  })

  it('keeps Cloudflare as the only public publisher and native TestFlight separate', () => {
    expect(existsSync(join(root, '.github/workflows/deploy.yml'))).toBe(false)
    const web = readFileSync(join(root, '.github/workflows/public-beta-web.yml'), 'utf8')
    expect(web).not.toContain('actions-gh-pages')
    expect(web).toContain('node scripts/test-public-beta-web.mjs')
    const ios = readFileSync(join(root, '.github/workflows/store-release.yml'), 'utf8')
    expect(ios).toContain("inputs.ios_release_profile == 'production' && 'production' || (needs.testflight-preflight.outputs.lane != 'internal' && 'beta' || '')")
  })

  it('production web fails closed for third-party provider chunks and permits only self connections', () => {
    const boundary = productionWebBoundaryPlugin()
    const html = boundary.transformIndexHtml(readFileSync(join(root, 'index.html'), 'utf8'))
    expect(html).toMatch(/connect-src 'self';/)
    expect(html).not.toMatch(/googleapis\.com|ingest\.sentry/)
    expect(() => boundary.transformIndexHtml('<html/>')).toThrow(/connect-src/)
    const error = message => { throw Error(message) }
    const bundle = id => ({ chunk: { type: 'chunk', modules: { [id]: {} } } })
    expect(() => boundary.generateBundle.call({ error }, null, bundle('/src/game/engine.js'))).not.toThrow()
    for (const id of [
      '/node_modules/@firebase/auth/dist/index.js', '/node_modules/firebase/app.js',
      '/node_modules/@sentry/react/build/index.js', '/node_modules/@revenuecat/purchases-capacitor/dist/web.js',
      '/node_modules/@capacitor-community/admob/dist/index.js', '/src/services/gameServices/nativeAdapter.js',
    ]) expect(() => boundary.generateBundle.call({ error }, null, bundle(id))).toThrow(/provider module/)
    const name = 'tens-production-web-boundary'
    expect(pluginNames(createViteConfig({ env: {} }))).toContain(name)
    expect(pluginNames(createViteConfig({ capacitor: true, env: { TENS_RELEASE_PROFILE: 'production' } }))).not.toContain(name)
    expect(pluginNames(createViteConfig({ localDev: true, env: {} }))).not.toContain(name)
    expect(pluginNames(createViteConfig({ env: { TENS_RELEASE_PROFILE: 'beta' } }))).toContain(name)
    expect(pluginNames(createViteConfig({ env: { TENS_RELEASE_PROFILE: 'alpha' } }))).not.toContain(name)
  })

  it('keeps the Release Candidate workflow out of listing, submit and automatic group delivery', () => {
    const workflow = readFileSync(join(root, '.github/workflows/store-release.yml'), 'utf8')
    const guard = workflow.split('name: Guard the private Release Candidate upload')[1]?.split('      - name:')[0]
    expect(guard).toContain('[ "$RC_IOS_ACTION" != testflight ]')
    expect(guard).toContain('[ "$TESTFLIGHT_INTERNAL_ONLY" != false ]')
    expect(guard).toContain('[ "$UPLOAD_LISTING" != false ]')
    expect(guard).toContain('[ -n "$TESTFLIGHT_CADENCE_LANE" ]')
    expect(guard).toContain('--validate-app-store-date-version="$TENS_RC_APP_STORE_VERSION"')
    expect(guard).toContain('--testflight "$version" production')
    expect(workflow).toContain('node scripts/production-candidate-receipt.mjs')
    const receiptScript = readFileSync(join(root, 'scripts/production-candidate-receipt.mjs'), 'utf8')
    expect(receiptScript).toContain('build/ios/release-candidate.json')
  })
})

describe('Capacitor foundation (#70)', () => {
  it('ships a capacitor.config.js aimed at the Vite dist/ output', () => {
    expect(capacitorConfig.appId).toBe('com.mohanpednekar.tens')
    expect(capacitorConfig.appName).toBe('Tens')
    expect(capacitorConfig.webDir).toBe('dist')
    expect(capacitorConfig.plugins.SystemBars.insetsHandling).toBe('native')
  })

  it('runs full screen and identifies itself as a game on both platforms', () => {
    expect(capacitorConfig.plugins.SystemBars.hidden).toBe(true)
    const plist = readFileSync(join(root, 'ios/App/App/Info.plist'), 'utf8')
    expect(plist).toMatch(/<key>LSApplicationCategoryType<\/key>\s*<string>public\.app-category\.games<\/string>/)
    expect(plist).toMatch(/<key>GCSupportsGameMode<\/key>\s*<true\/>/)
    expect(plist).toMatch(/<key>UIStatusBarHidden<\/key>\s*<true\/>/)
    const manifest = readFileSync(join(root, 'android/app/src/main/AndroidManifest.xml'), 'utf8')
    expect(manifest).toMatch(/android:appCategory="game"/)
  })

  it('only syncs the AdMob / RevenueCat native SDKs when their flag is on', () => {
    expect(buildIncludePlugins({})).toEqual(['@capacitor/splash-screen'])
    expect(buildIncludePlugins({ VITE_TENS_ADS_ENABLED: 'true' })).toContain(ADS_PLUGIN)
    expect(buildIncludePlugins({ VITE_TENS_ADS_ENABLED: 'true' })).not.toContain(IAP_PLUGIN)
    expect(buildIncludePlugins({ VITE_TENS_IAP_ENABLED: 'true' })).toEqual(['@capacitor/splash-screen', IAP_PLUGIN])
  })

  it('uses a relative base and omits VitePWA when capacitor builds are requested', () => {
    const pages = createViteConfig({ capacitor: false })
    const native = createViteConfig({ capacitor: true })

    expect(pages.base).toBe('/tens/')
    expect(pluginNames(pages)).toContain('vite-plugin-pwa')

    expect(native.base).toBe('./')
    expect(pluginNames(native)).not.toContain('vite-plugin-pwa')
  })

  it('keeps the apple-touch-icon href base-relative so CAPACITOR builds resolve it', () => {
    const html = readFileSync(join(root, 'index.html'), 'utf8')
    expect(html).toMatch(/href="\.\/apple-touch-icon\.png"/)
    expect(html).not.toMatch(/href="\/tens\/apple-touch-icon\.png"/)
  })

  it('never enables ads or purchases outside a Capacitor build', () => {
    const env = { VITE_TENS_ADS_ENABLED: 'true', VITE_TENS_IAP_ENABLED: 'true' }
    expect(resolveFeatureFlags({ capacitor: false, env })).toMatchObject({ ADS_ENABLED: false, IAP_ENABLED: false })
    expect(resolveFeatureFlags({ capacitor: true, env })).toMatchObject({ ADS_ENABLED: true, IAP_ENABLED: true })
    expect(resolveFeatureFlags({ capacitor: true, env: {} })).toMatchObject({ ADS_ENABLED: false, IAP_ENABLED: false, CLOUD_SAVE_ENABLED: false })
  })

  it('ships H5 only in explicitly enabled non-native test builds', () => {
    const env = { VITE_TENS_WEB_ADS_TEST_ENABLED: 'true', VITE_TENS_WEB_ADS_PUBLISHER_ID: 'ca-pub-8461267645140497' }
    const on = resolveFeatureFlags({ localDev: true, env })
    expect(on).toMatchObject({ WEB_ADS_ENABLED: true, ADS_ENABLED: false, IAP_ENABLED: false })
    for (const options of [{ env }, { env: {} }, { localDev: true, env: { ...env, VITE_TENS_WEB_ADS_PUBLISHER_ID: 'invalid' } }, { capacitor: true, env }, { env: { ...env, TENS_RELEASE_PROFILE: 'production' } }, { env: { ...env, TENS_RELEASE_PROFILE: 'beta' } }]) {
      expect(resolveFeatureFlags(options).WEB_ADS_ENABLED).toBe(false)
    }
    expect(buildFeaturesModule(on, '/src')).toContain('webRewardedAdapter.js')
    expect(buildFeaturesModule(resolveFeatureFlags(), '/src')).not.toContain('webRewardedAdapter.js')
    expect(pluginNames(createViteConfig({ env, localDev: true }))).toContain('tens-h5-test-csp')
    expect(pluginNames(createViteConfig({ env }))).not.toContain('tens-h5-test-csp')
    expect(pluginNames(createViteConfig({ env: { ...env, CF_PAGES: '1', TENS_RELEASE_PROFILE: 'alpha' } }))).not.toContain('tens-h5-test-csp')
    expect(pluginNames(createViteConfig({ env: {} }))).not.toContain('tens-h5-test-csp')
    const html = addH5TestCsp(readFileSync(join(root, 'index.html'), 'utf8'))
    expect(html).toMatch(/script-src[^;]*pagead2\.googlesyndication\.com/)
    expect(html).toMatch(/frame-src[^;"]*tpc\.googlesyndication\.com/)
    expect(html).not.toContain("'unsafe-eval'")
  })

  it('enables game services only in a Capacitor build with their flag', () => {
    const env = { VITE_TENS_GAME_SERVICES_ENABLED: 'true' }
    for (const localDev of [false, true]) {
      const web = resolveFeatureFlags({ capacitor: false, localDev, env })
      expect(web).toMatchObject({ IS_NATIVE_BUILD: false, GAME_SERVICES_ENABLED: false })
      const compiled = buildFeaturesModule(web, '/src')
      expect(compiled).toContain('export const loadGameServicesModule = null')
      expect(compiled).not.toContain('gameServices')
    }
    expect(resolveFeatureFlags({ capacitor: true, env: {} }).GAME_SERVICES_ENABLED).toBe(false)
    expect(resolveFeatureFlags({ capacitor: true, env }).GAME_SERVICES_ENABLED).toBe(true)
    expect(buildFeaturesModule(resolveFeatureFlags({ capacitor: true, env }), '/src')).toContain('nativeAdapter.js')
    expect(buildFeaturesModule(resolveFeatureFlags({ capacitor: true }), '/src')).toContain('export const loadGameServicesModule = null')
  })

  it('emits no import of a disabled feature', () => {
    const off = buildFeaturesModule(resolveFeatureFlags({ capacitor: false }), '/src')
    expect(off).not.toMatch(/import\(/)
    expect(off).toContain('export const loadAdsModule = null')
    const on = buildFeaturesModule(resolveFeatureFlags({
      capacitor: true,
      env: { VITE_TENS_ADS_ENABLED: 'true', VITE_FIREBASE_API_KEY: 'k', VITE_FIREBASE_PROJECT_ID: 'p', VITE_FIREBASE_APP_ID: 'a' },
    }), '/src')
    expect(on).toContain('admobAdapter.js')
    expect(on).toContain('firebaseBackend.js')
    expect(on).toContain('export const loadIapModule = null')
  })
})

describe('Vitest timeout under Stryker', () => {
  it('raises the per-test timeout only inside Stryker test-runner workers', () => {
    expect(createViteConfig({ env: {} }).test.testTimeout).toBeUndefined()
    expect(createViteConfig({ env: { STRYKER_MUTATOR_WORKER: '0' } }).test.testTimeout).toBe(30000)
  })
})

describe('Android release configuration', () => {
  const read = file => readFileSync(join(root, file), 'utf8')

  it('targets and compiles against API 37', () => {
    const vars = read('android/variables.gradle')
    expect(vars).toMatch(/compileSdkVersion = 37/)
    expect(vars).toMatch(/targetSdkVersion = 37/)
  })

  it('minifies release builds and signs them only from externally supplied credentials', () => {
    const gradle = read('android/app/build.gradle')
    expect(gradle).toMatch(/release \{\s*minifyEnabled true\s*shrinkResources true/)
    for (const key of ['TENS_UPLOAD_STORE_FILE', 'TENS_UPLOAD_STORE_PASSWORD', 'TENS_UPLOAD_KEY_ALIAS', 'TENS_UPLOAD_KEY_PASSWORD']) {
      expect(gradle).toContain(`releaseSetting('${key}')`)
    }
    const ignored = read('.gitignore')
    for (const pattern of ['*.keystore', '*.jks', 'android/keystore.properties']) expect(ignored).toContain(pattern)
  })

  it('declares no permission beyond INTERNET', () => {
    const manifest = read('android/app/src/main/AndroidManifest.xml')
    expect([...manifest.matchAll(/<uses-permission android:name="([^"]+)"/g)].map(m => m[1])).toEqual(['android.permission.INTERNET'])
  })
})


describe('Dev Mode build isolation', () => {
  const env = { TENS_IOS_INTERNAL_DEV_MODE: '1' }
  it.each([
    ['local', { localDev: true }, true],
    ['web even with flag', { env }, false],
    ['legacy public dev flag', { env: { TENS_DEV_BUILD: '1' } }, false],
    ['normal Capacitor', { capacitor: true }, false],
    ['external iOS', { capacitor: true, env: { TENS_IOS_INTERNAL_DEV_MODE: '0' } }, false],
    ['internal iOS', { capacitor: true, env }, true],
  ])('%s resolves to the correct Dev Mode gate', (_label, options, enabled) => {
    expect(resolveFeatureFlags(options).DEV_MODE_ENABLED).toBe(enabled)
    const plugin = createViteConfig(options).plugins.find(p => p.name === 'tens-dev-page')
    const resolvedId = plugin.resolveId('virtual:tens-dev-page')
    if (enabled) {
      expect(plugin.load(resolvedId)).toMatch(/DevModePage\\u002Findex\.jsx|DevModePage\/index\.jsx/)
      expect(plugin.load(resolvedId)).toMatch(/DevModePage\\u002FDevDock\.jsx|DevModePage\/DevDock\.jsx/)
      expect(plugin.load(resolvedId)).toContain('as DevDock')
    } else expect(plugin.load(resolvedId)).toBe('export default null\nexport const DevDock = null')
  })

  it('keeps relative native URLs, public bases and public PWA behaviour', () => {
    const cf = { CF_PAGES: '1' }
    expect(createViteConfig({ capacitor: false, env: cf }).base).toBe('/play/')
    expect(createViteConfig({ capacitor: false, env: {} }).base).toBe('/tens/')
    expect(pluginNames(createViteConfig({ capacitor: false, env: cf }))).toContain('tens-assemble-web-site')
    expect(pluginNames(createViteConfig({ capacitor: true, env: cf }))).not.toContain('tens-assemble-web-site')
    expect(createViteConfig({ capacitor: true, env: { ...cf, ...env } }).base).toBe('./')
    expect(pluginNames(createViteConfig({ capacitor: false, env }))).toContain('vite-plugin-pwa')
    expect(pluginNames(createViteConfig({ capacitor: true, env }))).not.toContain('vite-plugin-pwa')
  })

  it('only opts in inside the iOS build step using the archive channel', () => {
    const workflow = readFileSync(join(root, '.github/workflows/store-release.yml'), 'utf8')
    expect(workflow.match(/TENS_IOS_INTERNAL_DEV_MODE=1/g)).toHaveLength(1)
    const buildStep = workflow.split('      - name: Build web assets and sync the iOS project\n')[1]
      ?.split('\n      - name: ')[0]
    expect(buildStep).toBeDefined()
    expect(buildStep).toMatch(/^\s*export TENS_IOS_INTERNAL_DEV_MODE=0\s*$/m)
    expect(buildStep).toMatch(/^\s*if \[ "\$TESTFLIGHT_INTERNAL_ONLY" = true \]; then\s+export TENS_IOS_INTERNAL_DEV_MODE=1\s+fi\s+yarn build:capacitor/m)
    expect(buildStep.indexOf('TENS_IOS_INTERNAL_DEV_MODE=0'))
      .toBeLessThan(buildStep.indexOf('if [ "$TESTFLIGHT_INTERNAL_ONLY" = true ]; then'))
    expect(workflow).toContain('internal_only:"$TESTFLIGHT_INTERNAL_ONLY"')
    expect(existsSync(join(root, '.github/workflows/deploy.yml'))).toBe(false)
  })
})

describe('production service worker vs the dev build', () => {
  it.each(['/dev', '/dev/', '/dev/index.html', '/tens/dev', '/tens/dev/', '/tens/dev/index.html', '/tens/dev?x=1'])('denylists %s', path => {
    expect(DEV_BUILD_PATH_PATTERN.test(path)).toBe(true)
  })
  it.each(['/tens/', '/tens/developer', '/tens/index.html'])('still serves %s from the production shell', path => {
    expect(DEV_BUILD_PATH_PATTERN.test(path)).toBe(false)
  })
})

describe('standalone web documents', () => {
  it.each(['/beta', '/privacy', '/terms', '/support', '/tens/support.html', '/tens/beta', '/tens/privacy.html', '/tens/privacy?test=1', '/tens/terms/', '/tens/terms.html?test=1'])(
    'keeps %s out of the app-shell fallback',
    (path) => expect(STANDALONE_PAGE_PATH_PATTERN.test(path)).toBe(true),
  )
  it.each(['/tens/', '/tens/privacy-tools', '/tens/terms.js'])(
    'does not match unrelated navigation %s',
    (path) => expect(STANDALONE_PAGE_PATH_PATTERN.test(path)).toBe(false),
  )
})
