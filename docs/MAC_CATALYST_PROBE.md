# Native Mac build probe (internal only)

The existing Capacitor/UIKit App target has the complete game. Investigate the Catalyst destination
on that target instead of replacing the game with a second desktop rules implementation. Keep
the original universal bundle identity, the iOS/iPadOS minimum 26, and the separate Watch11
target and iPhone archive behavior. The proposed Mac minimum is 26.0. Both checked-in App
configurations deliberately keep `SUPPORTS_MACCATALYST = NO`, so the ordinary signed iPhone
archive does not acquire a second destination. Existing Fastlane chooses the App scheme but
does not explicitly select an archive destination. Do not change its behavior or enable
Catalyst in the committed project merely to probe native support.

## What is currently source-only

The exact dependency manifests are iOS-only: App/CapApp-SPM declares iOS 26; Capacitor 9.2.0
and SplashScreen 9.0.2 declare iOS 16. These manifests do not prove Catalyst or native visionOS
availability. Resolve and build for the selected SDK before asserting support. Apple's
documented Catalyst path reuses an iPad target; it still needs a distinct signed Mac build.

Phone-only Watch relay, mobile tab-bar geometry, alternate icons and haptic bridge are not
compiled/registered in Catalyst. The existing accessible HTML navigation is retained when
the optional mobile navigation bridge is absent; this is a native Mac app with the original
game UI, not a new set of mechanics. Revisit Mac-appropriate native toolbar/sidebar and
keyboard controls after the game itself passes native verification. On compatible iPad apps
running on Mac or Vision Pro, a paired Watch relay must never activate, and the existing normal
visible Factory Flip control provides the same explicit desktop fallback, not a fake sensor
pose or an automatic unlock.

## Verification and release boundaries

Use the checked-in `scripts/validate-maccatalyst-probe.sh <admitted-sha> <empty-output-directory>`
from a clean disposable checkout **only** within an existing, separately reviewed centrally
admitted post-merge Mac job. It requires Xcode 27 / Mac SDK 27 and installed lockfile
dependencies; prepares the normal provider-free game (beta feature profile, no ads or IAP);
records default and explicitly enabled destination discovery; stops if Catalyst appears in the
default scheme or is unavailable under the command-line override. No alternate destination is
attempted. It builds the one exact unsigned Release Catalyst product with output outside the
checkout, rejects source drift or stale generated files, verifies bundle identity and fresh
game resources, checks that no Watch is embedded, and inspects Mach-O build-version records
for Catalyst platform, minimum 26, and SDK 27. It emits separate result bundles/logs without
installing, archiving, signing, uploading, dispatching a workflow or changing the queue.

The probe is source-only and not wired into any workflow. Linux fixture tests exercise its
checks with mock Xcode tools and a minimal Mach-O header; they are not evidence of actual
Catalyst SDK compilation or gameplay. An admitted native run remains necessary; a successful
provider-free probe is not a proof of all optional provider SDKs or a TestFlight build.

With Xcode 27 and a clean checkout: install exact lockfile dependencies, run the project's
usual `yarn build:capacitor` and `yarn cap:sync`, and inspect Xcode's available destinations
with no override first. Only the separately reviewed existing admitted compile-only Mac job
may opt in with `SUPPORTS_MACCATALYST=YES` in a disposable checkout; never use this override
in the signing/archive lane. Verify the native Catalyst destination is actually exposed by the
command-line override before attempting an unsigned build:

```sh
xcodebuild -project ios/App/App.xcodeproj -scheme App -showdestinations
# Separately admitted compile-only opt-in; no archive or upload.
xcodebuild -project ios/App/App.xcodeproj -scheme App -showdestinations \
  SUPPORTS_MACCATALYST=YES
xcodebuild -project ios/App/App.xcodeproj -scheme App \
  -configuration Release -destination 'generic/platform=macOS,variant=Mac Catalyst' \
  SUPPORTS_MACCATALYST=YES CODE_SIGNING_ALLOWED=NO CODE_SIGNING_REQUIRED=NO build
```

The ability of the override to expose a buildable destination and the Mac SDK build are both
**unverified**. If Xcode does not discover that destination, stop; review a separate, isolated
compile-only project/target rather than changing default App destination support, and do not
fall back to an unsigned iOS or signed Mac archive. Existing iOS Swift package
resolving, the AppDelegate orientation callback, FoundationModels, UIKit's scene/window APIs,
and remaining StoreKit/GameKit/CloudKit availability must be proven with the actual SDK.
The Mac app sandbox and the Mac distribution profiles must be configured with the appropriate
capabilities before signed archive. Do not copy iPhone-only entitlements or Watch embedding
into the Mac lane. No new signing profile, account mutation, provider build dispatch, public
release or production change is part of this source probe.

Exercise the actual Mac application: fresh opening Ping, navigate all unlocked groups, resize
to narrow/wide, use keyboard/pointer and tab focus, then close/relaunch and compare progress. Test
the explicit orientation control and verify no automatic achievement. Only then assess native
Mac toolbar/menu enhancements and an internal TestFlight build with the same App Store identity.

## Native visionOS

First verify compatible iPad app distribution and actual gaze/pinch gameplay. A native visionOS
build is a distinct SDK port: Capacitor's CAPBridgeViewController, CAPApplicationDelegateProxy
and SystemBars directly use UIInterfaceOrientation and UIStatusBarStyle/Animation; absence of
visionOS support in those package manifests and the platform-specific UIKit APIs require a
real link/build probe, not just setting a target name. Avoid claiming native support on the basis
of compatible mode. If the framework cannot build the native destination, evaluate a dedicated
native SwiftUI/WebKit app shell using the existing game bundle, with explicit offline storage
and capability handling; do not silently switch to a different/reduced game.

References:
- [Apple Catalyst setup](https://developer.apple.com/documentation/uikit/creating-a-mac-version-of-your-ipad-app)
- [Apple build settings](https://developer.apple.com/documentation/xcode/build-settings-reference)
- [Apple native platform selection](https://developer.apple.com/documentation/xcode/configuring-a-multiplatform-app-target)

- [Apple Developer Technical Support: verifying Catalyst Mach-O platform records](https://developer.apple.com/forums/thread/794724)
