// Only used during a verified Internal Only TestFlight archive. The source project stays off.
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const unique = (matches, what) => {
  if (matches.length !== 1) throw new Error(`Could not uniquely find ${what}.`)
  return matches[0]
}

// Parse the OpenStep property-list grammar used by this PBX project, without
// rewriting it. Comments and quoted literals are lexical data, arrays and
// dictionaries are nested; neither a newline nor a comment separates keys
// from their values. Reject duplicate keys anywhere, escaped keys (ambiguous
// spellings of signing settings), malformed syntax and trailing objects.
function parseProject(source) {
  if (typeof source !== 'string') throw new Error('Malformed PBX project source.')
  let at = 0
  const malformed = () => { throw new Error(`Malformed PBX project at offset ${at}.`) }
  const skip = () => {
    for (;;) {
      while (/[\t\n\r ]/.test(source[at] ?? '')) at++
      if (source.startsWith('/*', at)) {
        const end = source.indexOf('*/', at + 2)
        if (end < 0) malformed()
        at = end + 2
      } else if (source.startsWith('//', at)) {
        const end = source.indexOf('\n', at + 2)
        at = end < 0 ? source.length : end + 1
      } else return
    }
  }
  const take = char => {
    skip()
    if (source[at] !== char) malformed()
    at++
  }
  const atom = () => {
    skip()
    const start = at
    if (source[at] === '"') {
      at++
      let closed = false
      while (at < source.length) {
        const c = source[at++]
        if (c === '\\') { if (at >= source.length) malformed(); at++ }
        else if (c === '"') { closed = true; break }
      }
      if (!closed) malformed()
    } else {
      while (at < source.length && !/[\x00-\x20\x7f{}()=;,"\\]/.test(source[at]) &&
             !source.startsWith('/*', at) && !source.startsWith('//', at)) at++
      if (at === start) malformed()
    }
    return { kind: 'atom', raw: source.slice(start, at), start, end: at }
  }
  const keyText = token => {
    const raw = token.raw
    const text = raw.startsWith('"') ? raw.slice(1, -1) : raw
    if (!text || /[\\\s\x00-\x1f\x7f]/.test(text)) malformed()
    return text
  }
  const value = depth => {
    if (depth > 64) malformed()
    skip()
    if (source[at] === '{') {
      const start = at++
      const fields = new Map()
      skip()
      while (source[at] !== '}') {
        const token = atom()
        const key = keyText(token)
        if (fields.has(key)) throw new Error(`Could not uniquely find PBX property ${key}.`)
        take('=')
        const item = value(depth + 1)
        take(';')
        fields.set(key, { item, start: token.start, end: at })
        skip()
      }
      at++
      return { kind: 'dict', fields, start, end: at }
    }
    if (source[at] === '(') {
      const start = at++
      const entries = []
      skip()
      while (source[at] !== ')') {
        entries.push(value(depth + 1))
        skip()
        if (source[at] === ')') break
        take(',')
        skip()
      }
      at++
      return { kind: 'array', entries, start, end: at }
    }
    return atom()
  }
  const root = value(0)
  skip()
  if (root.kind !== 'dict' || at !== source.length) throw new Error('Could not uniquely find a complete PBX project.')
  return root
}

// A conditional spelling of a protected setting is an override, not an
// unrelated key. Do not accept it in place of (or beside) the reviewed key.
const assignments = (dict, key) => [...dict.fields.keys()].filter(name =>
  name === key || name.startsWith(key + '['))
const field = (dict, key, required = true) => {
  if (dict.kind !== 'dict') throw new Error('Malformed PBX dictionary.')
  const rows = assignments(dict, key)
  if (!rows.length && !required) return undefined
  if (rows.length !== 1 || rows[0] !== key) throw new Error(`Could not uniquely find ${key}.`)
  return dict.fields.get(key)
}
const item = (dict, key, kind) => {
  const entry = field(dict, key).item
  if (entry.kind !== kind) throw new Error(`Malformed PBX ${key}.`)
  return entry
}
const property = (dict, key, required = true) => {
  const entry = field(dict, key, required)
  if (!entry) return undefined
  if (entry.item.kind !== 'atom') throw new Error(`Malformed PBX ${key} value.`)
  return entry.item.raw
}
const identityName = raw => {
  const text = raw.startsWith('"') ? raw.slice(1, -1) : raw
  if (!text || /[\\\x00-\x1f\x7f]/.test(text)) throw new Error('Malformed PBX identity.')
  return text
}
const ref = raw => {
  if (!/^[0-9A-F]{24}$/.test(raw)) throw new Error('Malformed PBX object reference.')
  return raw
}
const references = (dict, key) => {
  const ids = item(dict, key, 'array').entries.map(entry => {
    if (entry.kind !== 'atom') throw new Error(`Malformed ${key} reference.`)
    return ref(entry.raw)
  })
  if (!ids.length || new Set(ids).size !== ids.length) throw new Error(`Malformed or ambiguous ${key} references.`)
  return ids
}
const get = (map, id, what) => {
  const object = map.get(id)
  if (!object) throw new Error(`Missing ${what} object.`)
  return object
}

export function prepareInternalICloudProject(source, { gameCenter = false } = {}) {
  if (typeof gameCenter !== 'boolean') throw new Error('Expected explicit Game Center choice.')
  const root = parseProject(source)
  const all = item(root, 'objects', 'dict')
  const objects = new Map([...all.fields].map(([id, entry]) => {
    ref(id)
    if (entry.item.kind !== 'dict') throw new Error('Malformed PBX object.')
    const isa = identityName(property(entry.item, 'isa'))
    if (!/^[A-Za-z][A-Za-z0-9]*$/.test(isa)) throw new Error('Malformed PBX object type.')
    return [id, { isa, body: entry.item }]
  }))
  const ofType = type => new Map([...objects].filter(([, object]) =>
    object.isa === type).map(([id, object]) => [id, object.body]))
  const targets = ofType('PBXNativeTarget')
  const configurations = ofType('XCBuildConfiguration')
  const lists = ofType('XCConfigurationList')
  const projects = ofType('PBXProject')
  const [projectId, project] = unique([...projects], 'the PBX project')
  if (ref(property(root, 'rootObject')) !== projectId) throw new Error('Unexpected PBX project root.')
  const [appId, app] = unique([...targets].filter(([, target]) =>
    identityName(property(target, 'name')) === 'App'), 'the TENS App target')
  const projectTargets = references(project, 'targets')
  if (projectTargets.length !== targets.size || projectTargets.some(id => !targets.has(id)) ||
      !projectTargets.includes(appId) ||
      identityName(property(app, 'productName')) !== 'App' ||
      identityName(property(app, 'productType')) !== 'com.apple.product-type.application') {
    throw new Error('Expected the actual TENS App native application target.')
  }

  const appList = ref(property(app, 'buildConfigurationList'))
  const projectList = ref(property(project, 'buildConfigurationList'))
  // A list or configuration must not be shared with another native target.
  const ownerLists = [projectList, ...[...targets.values()].map(target =>
    ref(property(target, 'buildConfigurationList')))]
  if (new Set(ownerLists).size !== ownerLists.length || ownerLists.some(id => !lists.has(id))) {
    throw new Error('Missing or ambiguous target configuration list.')
  }
  const listedConfigurations = [...lists.values()].flatMap(list =>
    references(list, 'buildConfigurations'))
  if (new Set(listedConfigurations).size !== listedConfigurations.length ||
      listedConfigurations.some(id => !configurations.has(id))) {
    throw new Error('Ambiguous shared target build configuration.')
  }
  const release = (listId, what) => {
    const entries = references(get(lists, listId, what), 'buildConfigurations')
      .map(id => get(configurations, id, what))
    return unique(entries.filter(config => identityName(property(config, 'name')) === 'Release'), what)
  }
  const targetRelease = release(appList, 'the TENS App Release configuration')
  const projectRelease = release(projectList, 'the iOS project Release configuration')
  const settings = config => {
    if ([...config.fields.keys()].some(key => key.startsWith('baseConfigurationReference'))) {
      throw new Error('Unexpected inherited build configuration file.')
    }
    return item(config, 'buildSettings', 'dict')
  }
  const targetSettings = settings(targetRelease)
  const projectSettings = settings(projectRelease)
  // App inherits its SDKROOT from the project; TV explicitly overrides it.
  // Check both scopes, including conditional/duplicate overrides.
  const sdk = property(targetSettings, 'SDKROOT', false)
  const supported = body => {
    const platforms = property(body, 'SUPPORTED_PLATFORMS', false)
    return platforms === undefined || platforms === 'iphoneos' || platforms === '"iphoneos iphonesimulator"'
  }
  if (property(projectSettings, 'SDKROOT') !== 'iphoneos' ||
      !supported(projectSettings) || !supported(targetSettings) ||
      (sdk !== undefined && sdk !== 'iphoneos') ||
      property(targetSettings, 'PRODUCT_BUNDLE_IDENTIFIER') !== 'com.mohanpednekar.tens' ||
      property(targetSettings, 'TARGETED_DEVICE_FAMILY') !== '"1,2"' ||
      property(targetSettings, 'INFOPLIST_FILE') !== 'App/Info.plist' ||
      !/^\d+(?:\.\d+)*$/.test(property(targetSettings, 'IPHONEOS_DEPLOYMENT_TARGET')) ||
      assignments(targetSettings, 'TVOS_DEPLOYMENT_TARGET').length ||
      assignments(targetSettings, 'WATCHOS_DEPLOYMENT_TARGET').length) {
    throw new Error('Expected the canonical iOS App Release configuration.')
  }
  if (property(targetSettings, 'TENS_ICLOUD_BACKUP_ENABLED', false) !== 'NO' ||
      assignments(projectSettings, 'TENS_ICLOUD_BACKUP_ENABLED').length ||
      assignments(targetSettings, 'CODE_SIGN_ENTITLEMENTS').length ||
      assignments(projectSettings, 'CODE_SIGN_ENTITLEMENTS').length) {
    throw new Error('Expected an unmodified, default-off iCloud target.')
  }
  // Keep the mutation strictly on the one lexical assignment. Refuse a
  // differently formatted flag rather than guessing how to insert a setting.
  const flag = field(targetSettings, 'TENS_ICLOUD_BACKUP_ENABLED')
  const lineStart = source.lastIndexOf('\n', flag.start - 1) + 1
  const lineEnd = source.indexOf('\n', flag.end)
  const line = lineEnd >= 0 ? source.slice(lineStart, lineEnd) : ''
  const off = /^(\t{4})TENS_ICLOUD_BACKUP_ENABLED = NO;$/.exec(line)
  if (!off) throw new Error('Expected the canonical default-off iCloud setting.')
  const entitlements = gameCenter ? 'iCloudAndGameCenter' : 'iCloudBackup'
  return source.slice(0, lineStart) +
    `${off[1]}TENS_ICLOUD_BACKUP_ENABLED = YES;\n${off[1]}CODE_SIGN_ENTITLEMENTS = App/${entitlements}.entitlements;` +
    source.slice(lineEnd)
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
