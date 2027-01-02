import assert from 'node:assert/strict'
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, copyFileSync, chmodSync, rmSync, symlinkSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { spawnSync } from 'node:child_process'
import { test } from 'vitest'

const script = join(process.cwd(), 'scripts', 'validate-maccatalyst-probe.sh')
function fixture() {
  const temp = mkdtempSync(join(tmpdir(), 'tens-catalyst-'))
  const repo = join(temp, 'source'), bin = join(temp, 'bin'), out = join(temp, 'out'), log = join(temp, 'commands')
  mkdirSync(repo); mkdirSync(bin); mkdirSync(out)
  mkdirSync(join(repo, 'ios/App/App.xcodeproj'), { recursive: true })
  mkdirSync(join(repo, 'ios/App/App')); mkdirSync(join(repo, 'ios/App/TensWatch')); mkdirSync(join(repo, 'scripts'))
  copyFileSync(script, join(repo, 'scripts/validate-maccatalyst-probe.sh'))
  const pbx = join(repo, 'ios/App/App.xcodeproj/project.pbxproj')
  writeFileSync(pbx, 'SUPPORTS_MACCATALYST = NO;\nDERIVE_MACCATALYST_PRODUCT_BUNDLE_IDENTIFIER = NO;\n'.repeat(2))
  writeFileSync(join(repo, '.gitignore'), 'dist/\nios/App/App/public/\nios/App/App/capacitor.config.json\nios/App/TensWatch/Generated/\nignored-output/\n')
  const git = (...args) => {
    const r = spawnSync('git', args, { cwd: repo, encoding: 'utf8' })
    assert.equal(r.status, 0, r.stderr); return r.stdout.trim()
  }
  git('init', '-q'); git('add', '.'); git('-c', 'user.name=Local Test', '-c', 'user.email=local@example.invalid', 'commit', '-qm', 'fixture')
  const sha = git('rev-parse', 'HEAD')
  function stub(name, body) {
    const file = join(bin, name)
    writeFileSync(file, '#!/bin/bash\nset -eu\n' + body + '\n'); chmodSync(file, 0o755)
  }
  stub('git', String.raw`case "$*" in
  *'status --porcelain --untracked-files=normal')
    countfile="$FAKE_LOG.status-count"; count=0
    [[ ! -f "$countfile" ]] || read -r count < "$countfile"
    count=$((count + 1)); echo "$count" > "$countfile"
    if [[ "$FAKE_MODE" == status-fail-$count ]]; then echo 'git status unavailable' >&2; exit 128; fi ;;
  *'rev-parse HEAD')
    countfile="$FAKE_LOG.head-count"; count=0
    [[ ! -f "$countfile" ]] || read -r count < "$countfile"
    count=$((count + 1)); echo "$count" > "$countfile"
    if [[ "$FAKE_MODE" == head-drift-$count ]]; then printf '%040d\n' 1; exit 0; fi ;;
esac
PATH="$FAKE_TOOL_PATH" exec git "$@"`)
  stub('find', String.raw`if [[ "$FAKE_MODE" == watch-scan-fail && "$*" == *'-iname TensWatch.app -print'* ]]; then echo 'find: App scan failed' >&2; exit 1; fi
PATH="$FAKE_TOOL_PATH" exec find "$@"`)
  stub('grep', String.raw`if [[ "$FAKE_MODE" == project-scan-fail && "$1" == '-Eq' ]]; then echo 'grep: project scan failed' >&2; exit 2; fi
PATH="$FAKE_TOOL_PATH" exec grep "$@"`)
  stub('awk', String.raw`case "$FAKE_MODE:$*" in
  awk-default-fail:*default-destinations.log) echo absent; exit 2 ;;
  awk-override-fail:*catalyst-destinations.log) echo present; exit 2 ;;
esac
PATH="$FAKE_TOOL_PATH" exec awk "$@"`)
  stub('file', String.raw`if [[ "$FAKE_MODE" == binary-probe-fail ]]; then echo 'Mach-O 64-bit arm64 executable'; exit 1; fi
PATH="$FAKE_TOOL_PATH" exec file "$@"`)
  stub('uname', 'printf "%s\\n" "${FAKE_OS:-Darwin}"; [[ "$FAKE_MODE" != host-probe-fail ]]')
  stub('yarn', String.raw`printf "yarn %s profile=%s ads=%s iap=%s\n" "$*" "$TENS_RELEASE_PROFILE" "$VITE_TENS_ADS_ENABLED" "$VITE_TENS_IAP_ENABLED" >> "$FAKE_LOG"
case "$1" in
  build:capacitor) [[ "$FAKE_MODE" != generator-fail ]] || exit 42; mkdir -p dist; echo 'fresh game' > dist/index.html; echo 'fresh JS' > dist/main.js ;;
  cap:sync) [[ "$*" == 'cap:sync ios' ]] || exit 80; [[ "$FAKE_MODE" != missing-game ]] || exit 0; mkdir -p ios/App/App/public; cp dist/* ios/App/App/public/; if [[ "$FAKE_MODE" == source-drift ]]; then echo drift >> ios/App/App.xcodeproj/project.pbxproj; fi ;;
  *) exit 81 ;;
esac`)
  stub('plutil', 'printf "%s\\n" "${FAKE_ID:-com.mohanpednekar.tens}"; [[ "$FAKE_MODE" != identity-probe-fail ]]')
  stub('xcrun', String.raw`printf "xcrun %s\n" "$*" >> "$FAKE_LOG"
if [[ "$1" == --sdk ]]; then echo "$FAKE_SDK"; exit; fi
[[ "$*" == vtool\ -show-build\ * ]] || exit 80
echo 'Load command 9'; echo ' cmd LC_BUILD_VERSION'
echo " platform $FAKE_PLATFORM"; echo " minos $FAKE_MIN"; echo " sdk $FAKE_LINK_SDK"
if [[ "$FAKE_MODE" == mixed-platform ]]; then echo ' platform MACOS'; echo ' minos 26.0'; echo ' sdk 27.0'; fi`)
  stub('xcodebuild', String.raw`printf "xcodebuild %s\n" "$*" >> "$FAKE_LOG"
if [[ "$1" == -version ]]; then echo "Xcode $FAKE_XCODE"; exit; fi
if [[ "$*" == *-showdestinations* ]]; then
  phase=default
  [[ "$*" != *SUPPORTS_MACCATALYST=YES* ]] || phase=override
  if [[ "$FAKE_MODE" == missing-section-$phase ]]; then echo 'unexpected output'; exit 0; fi
  echo 'Available destinations for the "App" scheme:'
  if [[ "$FAKE_MODE" != missing-ios-$phase ]]; then echo ' { platform:iOS, name:Any iOS Device }'; fi
  if [[ "$FAKE_MODE" == malformed-$phase ]]; then echo 'truncated destination'; fi
  if [[ "$FAKE_MODE" == duplicate-section-$phase ]]; then echo 'Available destinations for the "App" scheme:'; fi
  if [[ "$phase" == override && "$FAKE_MODE" != ineligible && "$FAKE_MODE" != no-destination ]] || [[ "$FAKE_MODE" == default-catalyst ]]; then
    echo ' { platform:macOS, variant:Mac Catalyst, name:Any Mac }'
  fi
  echo 'Ineligible destinations for the "App" scheme:'
  if [[ "$FAKE_MODE" == ineligible || ( "$FAKE_MODE" == default-ineligible-catalyst && "$phase" == default ) ]]; then echo ' { platform:macOS, variant:Mac Catalyst, error:Not eligible }'; fi
  exit
fi
[[ "$FAKE_MODE" != build-fail ]] || exit 42
[[ "$FAKE_MODE" != no-artifacts ]] || { echo 'success without product'; exit 0; }
dd= result= project=
while [[ $# -gt 0 ]]; do
  case "$1" in
    -project) project="$2"; shift ;;
    -derivedDataPath) dd="$2"; shift ;;
    -resultBundlePath) result="$2"; shift ;;
  esac
  shift
done
app="$dd/Build/Products/Release-maccatalyst/App.app"
[[ "$FAKE_MODE" != wrong-product ]] || app="$dd/Build/Products/Release-macosx/App.app"
mkdir -p "$app/Contents/MacOS" "$app/Contents/Resources/public" "$result"
printf 'result' > "$result/Info.plist"
binary="$app/Contents/MacOS/App"
# Minimal Mach-O executable header, not a runnable application.
printf '\317\372\355\376\014\000\000\001\000\000\000\000\002\000\000\000\000\000\000\000\000\000\000\000\000\000\000\000\000\000\000\000' > "$binary"
chmod +x "$binary"
echo 'mock plist' > "$app/Contents/Info.plist"
cp "$(dirname "$project")/App/public/"* "$app/Contents/Resources/public/"
case "$FAKE_MODE" in
  wrong-bundle) echo stale > "$app/Contents/Resources/public/main.js" ;;
  watch-embedded) mkdir "$app/Contents/TensWatch.app" ;;
  linked-binary) rm "$binary"; ln -s "$app/Contents/Info.plist" "$binary" ;;
  linked-asset) ln -s "$app/Contents/Info.plist" "$app/Contents/Resources/public/link" ;;
  linked-result) ln -s "$result/Info.plist" "$result/link" ;;
esac
echo 'Mock compile log'`)
  const env = { ...process.env, FAKE_TOOL_PATH: process.env.PATH, PATH: bin + ':' + process.env.PATH, FAKE_LOG: log, FAKE_MODE: 'ok', FAKE_XCODE: '27.0', FAKE_SDK: '27.0', FAKE_PLATFORM: 'MACCATALYST', FAKE_MIN: '26.0', FAKE_LINK_SDK: '27.0', VITE_TENS_ADS_ENABLED:'true', VITE_TENS_IAP_ENABLED:'true' }
  const run = (settings = {}, revision = sha, output = out) => spawnSync('bash', [join(repo, 'scripts/validate-maccatalyst-probe.sh'), revision, output], { cwd: repo, encoding: 'utf8', env: { ...env, ...settings } })
  const commands = () => { try { return readFileSync(log, 'utf8') } catch { return '' } }
  return { repo, out, sha, run, commands, cleanup: () => rmSync(temp, { recursive: true, force: true }) }
}

test('exact source-only Catalyst compiles with explicit supported destination and the ordinary provider-free game', () => {
  const f = fixture()
  try {
    const r = f.run(), commands = f.commands()
    assert.equal(r.status, 0, r.stderr)
    assert.match(r.stdout, /Unsigned Mac Catalyst compile only:/)
    assert.match(r.stdout, /No delivery or device claim/)
    assert.match(commands, /yarn build:capacitor profile=beta ads=false iap=false/)
    assert.match(commands, /yarn cap:sync ios profile=beta ads=false iap=false/)
    assert.match(commands, /-scheme App -showdestinations\nxcodebuild.*-showdestinations SUPPORTS_MACCATALYST=YES/)
    const builds = commands.split('\n').filter(line => line.includes('CODE_SIGNING_ALLOWED'))
    assert.equal(builds.length, 1)
    assert.match(builds[0], /-sdk macosx -destination generic\/platform=macOS,variant=Mac Catalyst/)
    assert.match(builds[0], /SUPPORTS_MACCATALYST=YES CODE_SIGNING_ALLOWED=NO CODE_SIGNING_REQUIRED=NO build$/)
    assert.doesNotMatch(commands, /archive|exportArchive|upload|simctl|allowProvisioningUpdates/)
  } finally { f.cleanup() }
})
test('wrong source, dirty checkout, stale assets or non-Mac host stop before tool invocation', () => {
  for (const mode of ['sha', 'dirty', 'stale', 'link', 'linux']) {
    const f = fixture()
    try {
      if (mode === 'dirty') writeFileSync(join(f.repo, 'unexpected'), 'dirty')
      if (mode === 'stale') mkdirSync(join(f.repo, 'dist'))
      if (mode === 'link') symlinkSync('/missing', join(f.repo, 'dist'))
      const r = f.run(mode === 'linux' ? {FAKE_OS:'Linux'} : {}, mode === 'sha' ? 'a'.repeat(40) : f.sha)
      assert.notEqual(r.status, 0, mode); assert.equal(f.commands(), '', mode)
    } finally { f.cleanup() }
  }
})
test('wrong toolchain or staging and destination failures cannot build', () => {
  for (const settings of [{FAKE_XCODE:'26.5'}, {FAKE_SDK:'26.5'}, ...['generator-fail','missing-game','source-drift','ineligible','no-destination','default-catalyst'].map(FAKE_MODE => ({FAKE_MODE}))]) {
    const f = fixture()
    try {
      const r = f.run(settings); assert.notEqual(r.status, 0, JSON.stringify(settings))
      assert.doesNotMatch(f.commands(), /CODE_SIGNING_ALLOWED/, JSON.stringify(settings))
      assert.doesNotMatch(r.stdout, /compile only:/)
    } finally { f.cleanup() }
  }
}, 30000)
test('no artifacts, wrong package or linked paths fail closed; wrong Mach-O platform, min and SDK are rejected', () => {
  for (const settings of [
    ...['build-fail','no-artifacts','wrong-product','wrong-bundle','watch-embedded','linked-binary','linked-asset','linked-result','mixed-platform'].map(FAKE_MODE=>({FAKE_MODE})),
    {FAKE_ID:'maccatalyst.com.mohanpednekar.tens'}, {FAKE_PLATFORM:'MACOS'}, {FAKE_PLATFORM:'IOS'}, {FAKE_MIN:'15.0'}, {FAKE_LINK_SDK:'26.5'}
  ]) {
    const f = fixture()
    try {
      const r = f.run(settings); assert.notEqual(r.status, 0, JSON.stringify(settings)); assert.doesNotMatch(r.stdout, /compile only:/)
    } finally { f.cleanup() }
  }
}, 30000)

test('nonempty output or output nested in admitted source fails before native tools', () => {
  for (const mode of ['nonempty', 'nested', 'linked']) {
    const f = fixture()
    try {
      let output = f.out
      if (mode === 'nonempty') writeFileSync(join(f.out, '.previous'), 'old')
      if (mode === 'nested') { output = join(f.repo, 'ignored-output'); mkdirSync(output) }
      if (mode === 'linked') { output = join(f.out, 'link'); symlinkSync(f.out, output) }
      const r = f.run({}, f.sha, output)
      assert.notEqual(r.status, 0, mode); assert.equal(f.commands(), '', mode)
    } finally { f.cleanup() }
  }
})

// An error from a proof command is not affirmative evidence, even if output
// is empty (expected for a clean checkout/absent Watch) or otherwise plausible.
test('clean admitted SHA/status proof fails closed before and after preparation and compile', () => {
  for (const mode of ['status-fail-1', 'status-fail-2', 'status-fail-3', 'head-drift-2', 'head-drift-3']) {
    const f = fixture()
    try {
      const r = f.run({FAKE_MODE: mode}), commands = f.commands()
      assert.notEqual(r.status, 0, mode)
      assert.doesNotMatch(r.stdout, /compile only:/, mode)
      if (mode.endsWith('-1')) assert.equal(commands, '', mode)
      if (mode.endsWith('-2')) assert.doesNotMatch(commands, /CODE_SIGNING_ALLOWED/, mode)
      if (mode.endsWith('-3')) assert.match(commands, /CODE_SIGNING_ALLOWED=NO/, mode)
    } finally { f.cleanup() }
  }
}, 30000)

test('failed project, host, Watch, identity or file proof cannot masquerade as success', () => {
  for (const mode of ['project-scan-fail', 'host-probe-fail', 'watch-scan-fail', 'identity-probe-fail', 'binary-probe-fail']) {
    const f = fixture()
    try {
      const r = f.run({FAKE_MODE: mode}), commands = f.commands()
      assert.notEqual(r.status, 0, mode)
      assert.doesNotMatch(r.stdout, /compile only:/, mode)
      assert.match(r.stderr, /Unable to verify/, mode)
      if (['project-scan-fail', 'host-probe-fail'].includes(mode)) assert.equal(commands, '', mode)
      else assert.match(commands, /CODE_SIGNING_ALLOWED=NO/, mode)
    } finally { f.cleanup() }
  }
}, 30000)

test('destination parse failures never count as proven Catalyst absence or availability', () => {
  for (const mode of ['missing-section-default', 'missing-section-override',
    'missing-ios-default', 'missing-ios-override', 'malformed-default', 'malformed-override',
    'duplicate-section-default', 'duplicate-section-override', 'awk-default-fail', 'awk-override-fail']) {
    const f = fixture()
    try {
      const r = f.run({FAKE_MODE: mode})
      assert.notEqual(r.status, 0, mode)
      assert.match(r.stderr, /Unable to verify (default App|explicit Catalyst) destinations/, mode)
      assert.doesNotMatch(f.commands(), /CODE_SIGNING_ALLOWED/, mode)
      assert.doesNotMatch(r.stdout, /compile only:/, mode)
    } finally { f.cleanup() }
  }
}, 30000)

test('a genuinely ineligible default Catalyst entry does not count as available', () => {
  const f = fixture()
  try {
    const r = f.run({FAKE_MODE: 'default-ineligible-catalyst'})
    assert.equal(r.status, 0, r.stderr)
    assert.match(r.stdout, /Unsigned Mac Catalyst compile only:/)
  } finally { f.cleanup() }
})
