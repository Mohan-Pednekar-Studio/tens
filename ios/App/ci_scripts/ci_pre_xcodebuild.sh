#!/usr/bin/env bash
set -euo pipefail
if [[ "${CI_XCODE_CLOUD:-}" != "TRUE" ]]; then exit 0; fi
# TENS currently embeds Watch only for Internal Only. Preserve existing
# production profile and never archive or distribute in this test-only pilot.
case "${CI_XCODEBUILD_ACTION:-}" in
  build|build-for-testing|test-without-building|analyze) ;;
  *) echo "Only test/build actions are allowed during Xcode Cloud pilot."; exit 1 ;;
esac
