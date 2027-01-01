#!/usr/bin/env bash
# Host proof: real shared engine, same rules bundle, same TV session reducer.
# This is intentionally not an Apple SDK/device/signing check.
set -euo pipefail
cd "$(dirname "$0")/.."
root=$PWD
proof=$(mktemp -d)
trap 'rm -rf "$proof"' EXIT
watch=ios/App/TensWatch
node scripts/build-watch-engine.mjs "$proof/minute-engine.js"
for file in TensQuickJS.c QuickJS/quickjs.c QuickJS/libregexp.c QuickJS/libunicode.c QuickJS/dtoa.c; do
  cc -std=gnu11 -O2 -w -c "$watch/$file" -o "$proof/$(basename "$file" .c).o"
done
"${SWIFTC:-swiftc}" -import-objc-header "$watch/TensWatch-Bridging-Header.h" \
  -module-cache-path "$proof/cache" "$watch/MinuteFrame.swift" "$watch/JSMinuteEngine.swift" \
  ios/App/TensTV/TVPracticeSession.swift scripts/tvos-practice-host.swift \
  "$proof"/*.o -o "$proof/practice-host"
"$proof/practice-host"
