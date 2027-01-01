// Only used during a verified Internal Only TestFlight archive. The source project stays off.
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

// The committed Xcode project uses the normal sectioned, tab-indented PBX
// serialization. Refuse unexpected structure rather than guessing at signing
// settings: different platforms may legitimately share the same bundle ID.
const unique = (matches, what) => {
  if (matches.length !== 1) throw new Error(`Could not uniquely find ${what}.`)
  return matches[0]
}
const objects = (source, section) => {
  const [, body] = unique([...source.matchAll(new RegExp(
    `^/\\* Begin ${section} section \\*/\\n([\\s\\S]*?)^/\\* End ${section} section \\*/$`, 'gm'
  ))], section)
  const pattern = /^\t\t([0-9A-F]{24})(?: \/\* [^\n]*? \*\/)? = \{\n([\s\S]*?)^\t\t\};/gm
  const entries = [...body.matchAll(pattern)]
  if (!entries.length || body.replace(pattern, '').trim()) throw new Error(`Malformed ${section} objects.`)
  if (entries.some(([, , body]) => /^\t\t[0-9A-F]{24}[^\n]* = \{/m.test(body))) {
    throw new Error(`Malformed nested ${section} object.`)
  }
  const result = new Map(entries.map(([full, id, body]) => [id, { full, body }]))
  if (result.size !== entries.length) throw new Error(`Could not uniquely find ${section} IDs.`)
  for (const object of result.values()) {
    if (property(object.body, 'isa') !== section) throw new Error(`Malformed ${section} identity.`)
  }
  return result
}
const assignments = (body, key) => [...body.matchAll(new RegExp(
  `^[\\t ]*"?${key}(?:\\[[^\\n]*?\\])*"?[\\t ]*=`, 'gm'
))]
const property = (body, key, depth = 3, required = true) => {
  const rows = assignments(body, key)
  if (!rows.length && !required) return undefined
  const [, value] = unique([...body.matchAll(new RegExp(
    `^\\t{${depth}}${key} = ([^;\\n]+);$`, 'gm'
  ))], key)
  if (rows.length !== 1) throw new Error(`Could not uniquely find ${key}.`)
  return value
}
const ref = value => {
  const match = /^([0-9A-F]{24})(?: \/\* [^\n]*? \*\/)?$/.exec(value)
  if (!match) throw new Error('Malformed PBX object reference.')
  return match[1]
}
const references = (body, key) => {
  const [, list] = unique([...body.matchAll(new RegExp(
    `^\\t{3}${key} = \\(([\\s\\S]*?)\\);$`, 'gm'
  ))], key)
  const pattern = /\s*([0-9A-F]{24})(?: \/\* [^\n]*? \*\/)?\s*,/g
  const ids = [...list.matchAll(pattern)].map(([, id]) => id)
  if (assignments(body, key).length !== 1 || !ids.length ||
      list.replace(pattern, '').trim() || new Set(ids).size !== ids.length) {
    throw new Error(`Malformed or ambiguous ${key} references.`)
  }
  return ids
}
const get = (map, id, what) => {
  const object = map.get(id)
  if (!object) throw new Error(`Missing ${what} object.`)
  return object
}

export function prepareInternalICloudProject(source, { gameCenter = false } = {}) {
  if (typeof gameCenter !== 'boolean') throw new Error('Expected explicit Game Center choice.')
  // Object IDs must be unique across the whole project, not merely within a
  // target type. A duplicate ID in another section is ambiguous to Xcode.
  const ids = [...source.matchAll(/^\t\t([0-9A-F]{24})(?: \/\* [^\n]*? \*\/)? = \{/gm)].map(([, id]) => id)
  if (new Set(ids).size !== ids.length) throw new Error('Could not uniquely find PBX object IDs.')
  const targets = objects(source, 'PBXNativeTarget')
  const configurations = objects(source, 'XCBuildConfiguration')
  const lists = objects(source, 'XCConfigurationList')
  const projects = objects(source, 'PBXProject')
  const [projectId, project] = unique([...projects], 'the PBX project')
  const [, root] = unique([...source.matchAll(/^\trootObject = ([^;\n]+);$/gm)], 'the project root')
  if (ref(root) !== projectId) throw new Error('Unexpected PBX project root.')
  const [appId, app] = unique([...targets].filter(([, target]) =>
    property(target.body, 'name') === 'App'), 'the TENS App target')
  const projectTargets = references(project.body, 'targets')
  if (projectTargets.length !== targets.size || projectTargets.some(id => !targets.has(id)) ||
      !projectTargets.includes(appId) ||
      property(app.body, 'productName') !== 'App' ||
      property(app.body, 'productType') !== '"com.apple.product-type.application"') {
    throw new Error('Expected the actual TENS App native application target.')
  }

  const appList = ref(property(app.body, 'buildConfigurationList'))
  const projectList = ref(property(project.body, 'buildConfigurationList'))
  // A build configuration list or item must not be shared with another
  // native target; otherwise changing signing settings could affect it too.
  const ownerLists = [projectList, ...[...targets.values()].map(target =>
    ref(property(target.body, 'buildConfigurationList')))]
  if (new Set(ownerLists).size !== ownerLists.length || ownerLists.some(id => !lists.has(id))) {
    throw new Error('Missing or ambiguous target configuration list.')
  }
  const listedConfigurations = [...lists.values()].flatMap(list =>
    references(list.body, 'buildConfigurations'))
  if (new Set(listedConfigurations).size !== listedConfigurations.length ||
      listedConfigurations.some(id => !configurations.has(id))) {
    throw new Error('Ambiguous shared target build configuration.')
  }
  const release = (listId, what) => {
    const entries = references(get(lists, listId, what).body, 'buildConfigurations')
      .map(id => get(configurations, id, what))
    return unique(entries.filter(config => property(config.body, 'name') === 'Release'), what)
  }
  const targetRelease = release(appList, 'the TENS App Release configuration')
  const projectRelease = release(projectList, 'the iOS project Release configuration')
  const settings = config => {
    if (assignments(config.body, 'baseConfigurationReference').length) {
      throw new Error('Unexpected inherited build configuration file.')
    }
    const [, body] = unique([...config.body.matchAll(/^\t{3}buildSettings = \{\n([\s\S]*?)^\t{3}\};$/gm)], 'build settings')
    if (assignments(config.body, 'buildSettings').length !== 1) throw new Error('Ambiguous build settings.')
    return body
  }
  const targetSettings = settings(targetRelease)
  const projectSettings = settings(projectRelease)
  const setting = (body, key, required = true) => property(body, key, 4, required)
  // App inherits its SDKROOT from the project; TV explicitly overrides it.
  // Check both scopes, including conditional/duplicate overrides.
  const sdk = setting(targetSettings, 'SDKROOT', false)
  const supported = body => {
    const platforms = setting(body, 'SUPPORTED_PLATFORMS', false)
    return platforms === undefined || platforms === 'iphoneos' || platforms === '"iphoneos iphonesimulator"'
  }
  if (setting(projectSettings, 'SDKROOT') !== 'iphoneos' ||
      !supported(projectSettings) || !supported(targetSettings) ||
      (sdk !== undefined && sdk !== 'iphoneos') ||
      setting(targetSettings, 'PRODUCT_BUNDLE_IDENTIFIER') !== 'com.mohanpednekar.tens' ||
      setting(targetSettings, 'TARGETED_DEVICE_FAMILY') !== '"1,2"' ||
      setting(targetSettings, 'INFOPLIST_FILE') !== 'App/Info.plist' ||
      !/^\d+(?:\.\d+)*$/.test(setting(targetSettings, 'IPHONEOS_DEPLOYMENT_TARGET')) ||
      assignments(targetSettings, 'TVOS_DEPLOYMENT_TARGET').length ||
      assignments(targetSettings, 'WATCHOS_DEPLOYMENT_TARGET').length) {
    throw new Error('Expected the canonical iOS App Release configuration.')
  }
  const off = /^([\t ]*)TENS_ICLOUD_BACKUP_ENABLED = NO;$/m
  if (setting(targetSettings, 'TENS_ICLOUD_BACKUP_ENABLED', false) !== 'NO' ||
      !off.test(targetSettings) || assignments(projectSettings, 'TENS_ICLOUD_BACKUP_ENABLED').length ||
      assignments(targetSettings, 'CODE_SIGN_ENTITLEMENTS').length ||
      assignments(projectSettings, 'CODE_SIGN_ENTITLEMENTS').length) {
    throw new Error('Expected an unmodified, default-off iCloud target.')
  }
  const entitlements = gameCenter ? 'iCloudAndGameCenter' : 'iCloudBackup'
  return source.replace(targetRelease.full, () => targetRelease.full.replace(off,
    `$1TENS_ICLOUD_BACKUP_ENABLED = YES;\n$1CODE_SIGN_ENTITLEMENTS = App/${entitlements}.entitlements;`))
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const path = process.argv[2]
  if (!path || process.env.TESTFLIGHT_CADENCE_LANE !== 'internal') {
    throw new Error('iCloud may only be enabled for the verified Internal TestFlight archive.')
  }
  if (process.argv.length > 4 || (process.argv.length === 4 && process.argv[3] !== 'game-center')) {
    throw new Error('Unknown iCloud preparation option.')
  }
  writeFileSync(path, prepareInternalICloudProject(readFileSync(path, 'utf8'), { gameCenter: process.argv[3] === 'game-center' }))
}
