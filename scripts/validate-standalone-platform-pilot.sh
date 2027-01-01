#!/usr/bin/env bash
# Source-only, unsigned compile probe for one explicitly selected platform.
# Invoke only inside an existing, separately reviewed and centrally admitted
# post-merge Mac job, never from PR CI or a new direct dispatch. The caller
# authenticates admission; the source check here does not grant queue authority.
# Use a disposable clean checkout: the Watch engine generator writes ignored files here.
set -euo pipefail
if [[ $# != 3 ]]; then
  echo 'Usage: validate-standalone-platform-pilot.sh <tvos|visionos> <admitted-sha> <empty-output-directory>' >&2
  exit 2
fi
platform="$1"
expected="$2"
output="$3"
case "$platform" in
  tvos) scheme=TensTV; sdk=appletvsimulator; destination='generic/platform=tvOS Simulator'; product_dir=Release-appletvsimulator; product=TensTV ;;
  visionos) scheme=TensVision; sdk=xrsimulator; destination='generic/platform=visionOS Simulator'; product_dir=Release-xrsimulator; product=TensVision ;;
  *) echo 'Unsupported platform' >&2; exit 2 ;;
esac
[[ "$expected" =~ ^[0-9a-f]{40}$ ]] || { echo 'Exact admitted SHA required' >&2; exit 2; }
root="$(cd "$(dirname "$0")/.." && pwd -P)"
[[ "$(git -C "$root" rev-parse HEAD)" == "$expected" ]] || { echo 'Checkout differs from admitted SHA' >&2; exit 1; }
[[ -z "$(git -C "$root" status --porcelain --untracked-files=normal)" ]] || { echo 'Clean admitted checkout required' >&2; exit 1; }
project="$root/ios/App/App.xcodeproj"
engine_dir="$root/ios/App/TensWatch/Generated"
engine="$engine_dir/minute-engine.js"
# The ignored generator output must be fresh, not an earlier archive's residue.
[[ -f "$project/project.pbxproj" && ! -L "$project" && ! -L "$project/project.pbxproj" ]] || {
  echo 'Tracked Xcode project missing' >&2; exit 1;
}
[[ ! -e "$engine_dir" && ! -L "$engine_dir" && ! -L "$root/ios" && ! -L "$root/ios/App" && ! -L "$root/ios/App/TensWatch" ]] || {
  echo 'Disposable checkout must not contain existing generated Watch engine or linked source path' >&2; exit 1;
}
[[ "$(uname -s)" == Darwin ]] || { echo 'Apple SDK compile requires existing admitted Mac job' >&2; exit 1; }
[[ "$output" == /* && -d "$output" ]] || {
  echo 'Existing absolute empty output directory required' >&2; exit 2;
}
output="$(cd "$output" && pwd -P)"
# Bash glob includes dotfiles, works on the stock macOS shell as well as Linux.
shopt -s nullglob dotglob
for entry in "$output"/*; do
  echo 'Output directory is not empty' >&2; exit 2
done
shopt -u nullglob dotglob
# Keep compiled output outside the disposable admitted source checkout.
# The pinned Watch-engine generator creates its ignored output inside it.
case "$output/" in "$root/"*) echo 'Output directory must be outside source' >&2; exit 2 ;; esac
command -v node >/dev/null
version="$(xcodebuild -version)"
printf '%s\n' "$version"
[[ "$(printf '%s\n' "$version" | head -n 1)" =~ ^Xcode\ 27([.][0-9]+)*$ ]] || { echo 'Xcode 27 is required' >&2; exit 1; }
sdk_version="$(xcrun --sdk "$sdk" --show-sdk-version)"
[[ "$sdk_version" =~ ^27([.][0-9]+)*$ ]] || { echo "SDK 27 unavailable for $platform" >&2; exit 1; }
(
  cd "$root"
  node scripts/build-watch-engine.mjs
)
[[ -d "$engine_dir" && ! -L "$engine_dir" && -f "$engine" && ! -L "$engine" && -s "$engine" ]] || {
  echo 'Fresh generated Watch engine required' >&2; exit 1;
}
# Deliberately build, do not archive, sign, export, install, upload or promote.
# One path per invocation, with a separately visible platform-specific result.
xcodebuild -project "$project" -scheme "$scheme" \
  -configuration Release -sdk "$sdk" -destination "$destination" \
  -derivedDataPath "$output/DerivedData" -resultBundlePath "$output/platform-compile.xcresult" \
  CODE_SIGNING_ALLOWED=NO CODE_SIGNING_REQUIRED=NO build | tee "$output/platform-compile.log"
# Product names follow the actual tracked schemes, never glob for apps.
# An apparently successful compiler exit alone is not build evidence.
# The output directory was empty at admission, and every expected output
# component must still be contained beneath its original physical path.
[[ -d "$output" && ! -L "$output" && "$(cd "$output" && pwd -P)" == "$output" ]] || {
  echo 'Compile output root changed' >&2; exit 1;
}
require_real_path() {
  local relative="$1" current="$output" component
  # All inputs to this helper are fixed, platform-mapped relative paths.
  local IFS='/'
  local -a segments
  read -r -a segments <<< "$relative"
  for component in "${segments[@]}"; do
    current="$current/$component"
    [[ ! -L "$current" ]] || { echo "Unexpected symlink in compile output: $relative" >&2; exit 1; }
  done
}
result=platform-compile.xcresult
log=platform-compile.log
app="DerivedData/Build/Products/$product_dir/$product.app"
binary="$app/$product"
bundled_engine="$app/minute-engine.js"
require_real_path "$result"
require_real_path "$log"
require_real_path "$binary"
require_real_path "$bundled_engine"
[[ -f "$output/$bundled_engine" && -s "$output/$bundled_engine" && -f "$engine" && ! -L "$engine" && ! -L "$engine_dir" ]] && cmp -s "$engine" "$output/$bundled_engine" || { echo 'Fresh bundled Watch engine missing or differs' >&2; exit 1; }
[[ -d "$output/$result" ]] || { echo 'Fresh result bundle required' >&2; exit 1; }
result_files="$(find -P "$output/$result" -type f -size +0c -print)" || { echo 'Could not inspect result bundle' >&2; exit 1; }
result_links="$(find -P "$output/$result" -type l -print)" || { echo 'Could not inspect result bundle links' >&2; exit 1; }
[[ -n "$result_files" && -z "$result_links" ]] || { echo 'Fresh nonempty non-symlink result bundle required' >&2; exit 1; }
[[ -f "$output/$log" && -s "$output/$log" ]] || { echo 'Fresh nonempty compile log required' >&2; exit 1; }
[[ -d "$output/$app" && -f "$output/$binary" && -s "$output/$binary" && -x "$output/$binary" ]] || {
  echo 'Expected nonempty app executable missing' >&2; exit 1;
}
case "$(file -b "$output/$binary")" in
  *Mach-O*executable*) ;;
  *) echo 'Expected Mach-O executable missing' >&2; exit 1 ;;
esac
printf 'Unsigned %s compile only: %s (%s SDK %s). No delivery or device claim.\n' "$platform" "$expected" "$sdk" "$sdk_version"
