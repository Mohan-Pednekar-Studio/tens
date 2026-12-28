#!/usr/bin/env bash
set -euo pipefail
if [[ "${CI_XCODE_CLOUD:-}" != "TRUE" ]]; then exit 0; fi
root="${CI_PRIMARY_REPOSITORY_PATH:?Missing Xcode Cloud checkout path}"
[[ "${CI_COMMIT:-}" =~ ^[a-f0-9]{40}$ ]] || { echo "Missing exact source commit"; exit 1; }
test "$(git -C "$root" rev-parse HEAD)" = "$CI_COMMIT"
test "${CI_BUNDLE_ID:-}" = com.mohanpednekar.tens
cd "$root"
test -f ios/App/App.xcodeproj/project.pbxproj
test -f ios/App/App.xcodeproj/xcshareddata/xcschemes/App.xcscheme
test -f ios/App/App.xcodeproj/xcshareddata/xcschemes/TensWatch.xcscheme
# Same Node major and repository-pinned Yarn as GitHub. Do not use npm install.
if ! command -v node >/dev/null || [[ "$(node -p 'process.versions.node.split(".")[0]')" != 24 ]]; then
  brew install node@24
  export PATH="$(brew --prefix node@24)/bin:$PATH"
fi
test "$(node -p 'process.versions.node.split(".")[0]')" = 24
command -v corepack >/dev/null
test "$(corepack yarn --version)" = 1.22.22
# Test-only pilot, external beta feature profile; live commercial/service flags
# and internal Dev Mode are never enabled by this bootstrap.
export TENS_RELEASE_PROFILE=beta TENS_IOS_INTERNAL_DEV_MODE=0
export VITE_TENS_ADS_ENABLED=false VITE_TENS_DEMO_ADS_ONLY=false
export VITE_TENS_IAP_ENABLED=false VITE_TENS_GAME_SERVICES_ENABLED=false
unset VITE_GAME_CENTER_MINUTE_DUEL_V1_QUEUE VITE_GAME_CENTER_MINUTE_GROUP_V1_QUEUE
unset VITE_FIREBASE_API_KEY VITE_FIREBASE_PROJECT_ID VITE_FIREBASE_APP_ID
unset VITE_REVENUECAT_API_KEY_IOS VITE_SENTRY_DSN SENTRY_AUTH_TOKEN TENS_ADMOB_APP_ID_IOS
corepack yarn install --frozen-lockfile
corepack yarn build:capacitor
./node_modules/.bin/cap sync ios
corepack yarn ios:configure
echo "Prepared exact checkout for Xcode Cloud test-only pilot: $CI_COMMIT"
