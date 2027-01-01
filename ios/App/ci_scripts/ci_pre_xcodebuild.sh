#!/usr/bin/env bash
set -euo pipefail
if [[ "${CI_XCODE_CLOUD:-}" != "TRUE" ]]; then exit 0; fi
# TENS currently embeds Watch only for Internal Only. Preserve existing
# production profile and never archive or distribute in this test-only pilot.
case "${CI_XCODEBUILD_ACTION:-}" in
  build|build-for-testing|test-without-building|analyze) ;;
  *) echo "Only test/build actions are allowed during Xcode Cloud pilot."; exit 1 ;;
esac
# Xcode Cloud's selected toolchain is a provider setting; the source guard
# rejects drift before any Apple compilation without changing deployment targets.
version="$(xcodebuild -version)"
first_line="${version%%$'\n'*}"
if [[ ! "$first_line" =~ ^Xcode[[:space:]]27(\.[0-9]+)*$ ]]; then
  echo "Xcode major version 27 is required for the Xcode Cloud pilot." >&2
  exit 1
fi
sdk_version="$(xcrun --sdk iphonesimulator --show-sdk-version)"
if [[ ! "$sdk_version" =~ ^27(\.[0-9]+)*$ ]]; then
  echo "iOS simulator SDK major version 27 is required for the Xcode Cloud pilot." >&2
  exit 1
fi
echo "Verified Xcode 27 and iOS 27 simulator SDK for the test-only pilot."
