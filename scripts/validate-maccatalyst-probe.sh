#!/usr/bin/env bash
# Explicit unsigned Mac Catalyst compile-only probe, never a PR job or direct dispatch.
# Caller authenticates the already admitted post-merge SHA/runner; this verifies source.
# The checked-in App and existing phone signing/archive destination remain unchanged.
set -euo pipefail
[[ $# == 2 ]] || { echo 'Usage: validate-maccatalyst-probe.sh <admitted-sha> <empty-output-directory>' >&2; exit 2; }
expected="$1"
output="$2"
[[ "$expected" =~ ^[0-9a-f]{40}$ ]] || { echo 'Exact admitted SHA required' >&2; exit 2; }
root="$(cd "$(dirname "$0")/.." && pwd -P)"
# Capture command results separately so a failed lookup cannot masquerade as
# an empty (clean) status. Recheck both the SHA and cleanliness after each phase.
require_clean_checkout() {
  local revision status
  revision="$(git -C "$root" rev-parse HEAD)" || { echo 'Unable to verify admitted SHA' >&2; exit 1; }
  [[ "$revision" == "$expected" ]] || { echo 'Checkout differs from admitted SHA' >&2; exit 1; }
  status="$(git -C "$root" status --porcelain --untracked-files=normal)" || { echo 'Unable to verify clean admitted checkout' >&2; exit 1; }
  [[ -z "$status" ]] || { echo "$1" >&2; exit 1; }
}
require_clean_checkout 'Clean admitted checkout required'
project="$root/ios/App/App.xcodeproj"
pbx="$project/project.pbxproj"
[[ -f "$pbx" && ! -L "$pbx" && ! -L "$project" && ! -L "$root/ios" && ! -L "$root/ios/App" && ! -L "$root/ios/App/App" ]] || { echo 'Tracked real project required' >&2; exit 1; }
support_defaults="$(grep -c 'SUPPORTS_MACCATALYST = NO;' "$pbx")" || { echo 'Unable to verify default Catalyst settings' >&2; exit 1; }
identity_defaults="$(grep -c 'DERIVE_MACCATALYST_PRODUCT_BUNDLE_IDENTIFIER = NO;' "$pbx")" || { echo 'Unable to verify default identity settings' >&2; exit 1; }
[[ "$support_defaults" == 2 && "$identity_defaults" == 2 ]] || { echo 'Default App Catalyst/identity settings changed' >&2; exit 1; }
if grep -Eq 'SUPPORTS_MACCATALYST = YES;|Embed Watch Content' "$pbx"; then
  echo 'Default Catalyst override or Watch embedding forbidden' >&2; exit 1
else
  [[ $? == 1 ]] || { echo 'Unable to verify default Catalyst/Watch settings' >&2; exit 1; }
fi
# The ordinary generated web bundle and Capacitor config must be new for this probe.
for path in dist ios/App/App/public ios/App/App/capacitor.config.json ios/App/TensWatch/Generated; do
  [[ ! -e "$root/$path" && ! -L "$root/$path" ]] || { echo "Disposable checkout contains prior generated path: $path" >&2; exit 1; }
done
host_os="$(uname -s)" || { echo 'Unable to verify Mac host' >&2; exit 1; }
[[ "$host_os" == Darwin ]] || { echo 'Apple SDK compile requires existing admitted Mac job' >&2; exit 1; }
[[ "$output" == /* && -d "$output" && ! -L "$output" ]] || { echo 'Existing absolute real empty output directory required' >&2; exit 2; }
output="$(cd "$output" && pwd -P)"
shopt -s nullglob dotglob
for entry in "$output"/*; do
  echo 'Output directory is not empty' >&2; exit 2
done
shopt -u nullglob dotglob
case "$output/" in "$root/"*) echo 'Output directory must be outside source' >&2; exit 2 ;; esac
version="$(xcodebuild -version)"
printf '%s\n' "$version"
[[ "$(printf '%s\n' "$version" | head -n 1)" =~ ^Xcode\ 27([.][0-9]+)*$ ]] || { echo 'Xcode 27 is required' >&2; exit 1; }
sdk_version="$(xcrun --sdk macosx --show-sdk-version)"
[[ "$sdk_version" =~ ^27([.][0-9]+)*$ ]] || { echo 'Mac SDK 27 required' >&2; exit 1; }

# Existing lockfile dependencies must have been installed in the disposable checkout.
# Use the ordinary provider-free product build, not another rules implementation;
# the probe never reads release credentials or adds provider SDKs.
(
  cd "$root"
  export TENS_RELEASE_PROFILE=beta VITE_TENS_ADS_ENABLED=false VITE_TENS_IAP_ENABLED=false
  yarn build:capacitor
  yarn cap:sync ios
)
require_clean_checkout 'Preparation changed tracked or untracked source; review drift'
[[ -f "$root/ios/App/App/public/index.html" && -s "$root/ios/App/App/public/index.html" && ! -L "$root/ios/App/App/public" && ! -L "$root/ios/App/App/public/index.html" ]] || { echo 'Fresh Capacitor game bundle required' >&2; exit 1; }

# Never infer availability from an ineligible destination or an iPhone destination.
# First record ordinary App destinations, then separately opt in to Catalyst only.
xcodebuild -project "$project" -scheme App -showdestinations | tee "$output/default-destinations.log"
xcodebuild -project "$project" -scheme App -showdestinations SUPPORTS_MACCATALYST=YES | tee "$output/catalyst-destinations.log"
catalyst_availability() {
  # A successful parse reports exactly one state. Malformed/missing sections,
  # a missing ordinary iOS destination, and AWK failures are errors, not absence.
  awk '
    /^[[:space:]]*Available destinations for the "App" scheme:[[:space:]]*$/ {sections++; available=1; next}
    /^[[:space:]]*(Ineligible|Unavailable) destinations for the "App" scheme:[[:space:]]*$/ {available=0; next}
    available && /^[[:space:]]*$/ {next}
    available {
      if ($0 !~ /^[[:space:]]*[{].*[}][[:space:]]*$/) {bad=1; next}
      if ($0 ~ /[{,][[:space:]]*platform:[[:space:]]*iOS[[:space:]]*[,}]/) ios=1
      if ($0 ~ /[{,][[:space:]]*platform:[[:space:]]*macOS[[:space:]]*[,}]/ &&
          $0 ~ /[{,][[:space:]]*variant:[[:space:]]*Mac Catalyst[[:space:]]*[,}]/) catalyst=1
    }
    END {
      if (sections!=1 || !ios || bad) exit 1
      print (catalyst ? "present" : "absent")
    }
  ' "$1"
}
default_catalyst="$(catalyst_availability "$output/default-destinations.log")" || { echo 'Unable to verify default App destinations' >&2; exit 1; }
[[ "$default_catalyst" == absent ]] || { echo 'Default App scheme unexpectedly exposes Catalyst or has invalid availability; stop' >&2; exit 1; }
override_catalyst="$(catalyst_availability "$output/catalyst-destinations.log")" || { echo 'Unable to verify explicit Catalyst destinations' >&2; exit 1; }
[[ "$override_catalyst" == present ]] || { echo 'No eligible Mac Catalyst destination from explicit override; stop' >&2; exit 1; }

# One explicit destination, one unsigned build; no archive, simulator, install, upload,
# portal, provisioning profile or signing credentials. No fallback to iPhone or native macOS.
xcodebuild -project "$project" -scheme App -configuration Release -sdk macosx \
  -destination 'generic/platform=macOS,variant=Mac Catalyst' \
  -derivedDataPath "$output/DerivedData" -resultBundlePath "$output/catalyst-compile.xcresult" \
  SUPPORTS_MACCATALYST=YES CODE_SIGNING_ALLOWED=NO CODE_SIGNING_REQUIRED=NO build | tee "$output/catalyst-compile.log"
require_clean_checkout 'Build changed admitted source'
[[ -d "$output" && ! -L "$output" && "$(cd "$output" && pwd -P)" == "$output" ]] || { echo 'Compile output root changed' >&2; exit 1; }
require_real_path() {
  local relative="$1" current="$output" component
  local IFS='/'
  local -a segments
  read -r -a segments <<< "$relative"
  for component in "${segments[@]}"; do
    current="$current/$component"
    [[ ! -L "$current" ]] || { echo "Unexpected symlink: $relative" >&2; exit 1; }
  done
}
app=DerivedData/Build/Products/Release-maccatalyst/App.app
binary="$app/Contents/MacOS/App"
plist="$app/Contents/Info.plist"
entry="$app/Contents/Resources/public/index.html"
result=catalyst-compile.xcresult
log=catalyst-compile.log
for path in "$binary" "$plist" "$entry" "$result" "$log" default-destinations.log catalyst-destinations.log; do require_real_path "$path"; done
[[ -f "$output/$binary" && -s "$output/$binary" && -x "$output/$binary" && -f "$output/$plist" && -s "$output/$plist" && -f "$output/$entry" && -s "$output/$entry" && -f "$output/$log" && -s "$output/$log" ]] || { echo 'Expected nonempty Catalyst product, game, Info.plist or log missing' >&2; exit 1; }
source_links="$(find -P "$root/ios/App/App/public" -type l -print)"
package_links="$(find -P "$output/$app/Contents/Resources/public" -type l -print)"
[[ -z "$source_links" && -z "$package_links" ]] || { echo 'Unexpected linked game assets' >&2; exit 1; }
diff -qr "$root/ios/App/App/public" "$output/$app/Contents/Resources/public" || { echo 'Packaged game differs from fresh source bundle' >&2; exit 1; }
[[ -d "$output/$result" ]] || { echo 'Fresh result bundle missing' >&2; exit 1; }
result_files="$(find -P "$output/$result" -type f -size +0c -print)"
result_links="$(find -P "$output/$result" -type l -print)"
[[ -n "$result_files" && -z "$result_links" ]] || { echo 'Fresh nonempty non-symlink result bundle required' >&2; exit 1; }
bundle_identity="$(plutil -extract CFBundleIdentifier raw -o - "$output/$plist")" || { echo 'Unable to verify bundle identity' >&2; exit 1; }
[[ "$bundle_identity" == com.mohanpednekar.tens ]] || { echo 'Canonical bundle identity missing' >&2; exit 1; }
watch_paths="$(find -P "$output/$app" -iname TensWatch.app -print)" || { echo 'Unable to verify absence of Watch embedding' >&2; exit 1; }
[[ -z "$watch_paths" ]] || { echo 'Watch must not be embedded' >&2; exit 1; }
binary_type="$(file -b "$output/$binary")" || { echo 'Unable to verify Mach-O executable' >&2; exit 1; }
case "$binary_type" in *Mach-O*executable*) ;; *) echo 'Expected Mach-O executable missing' >&2; exit 1 ;; esac
# A Mach-O alone could actually be an iOS or native Mac executable. Inspect every
# reported build-version record: Catalyst platform, minimum 26 and SDK 27.
require_real_path catalyst-build-version.log
[[ ! -e "$output/catalyst-build-version.log" ]] || { echo 'Build-version log must be fresh' >&2; exit 1; }
xcrun vtool -show-build "$output/$binary" | tee "$output/catalyst-build-version.log"
awk '
  $1=="platform" {platforms++; if ($2!="MACCATALYST") bad=1}
  $1=="minos" {minimums++; if ($2!="26.0" && $2!="26.0.0") bad=1}
  $1=="sdk" {sdks++; if ($2 !~ /^27([.][0-9]+)*$/) bad=1}
  END {exit !(platforms>0 && platforms==minimums && platforms==sdks && !bad)}
' "$output/catalyst-build-version.log" || { echo 'Expected Catalyst build version, minimum 26 and SDK 27' >&2; exit 1; }
printf 'Unsigned Mac Catalyst compile only: %s (Mac SDK %s). No delivery or device claim.\n' "$expected" "$sdk_version"
