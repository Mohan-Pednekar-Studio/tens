# Internal platform testing

This is an internal test plan; it does not change production distribution, account features,
or the current iOS release candidate. All Apple native validation uses Xcode 27. The iOS
and iPadOS minimum remains 26, and the independent Watch minimum remains 11.

| Platform | Tested / proposed entry point | Required evidence before saying shipped |
| --- | --- | --- |
| iPhone / iPad | Existing App scheme and Dev TestFlight | Exact signed build assigned to Dev; launch and playable interaction |
| Apple Watch | Existing embedded Min It scheme in the same internal archive | Verify embedded signed companion identity and install on a paired device |
| Apple silicon Mac | Existing iPad binary in compatible mode first | TestFlight group Mac compatibility actually enabled; install, resize, keyboard/mouse, save/relaunch |
| Apple Vision Pro | New standalone TensVision scheme, native local Min It practice; compatible iPad full game is a separate path | Native Xcode 27 compile, gaze/pinch/window accessibility, signed visionOS build assigned to Dev; independently verify compatible full game |
| Apple TV | New standalone TensTV scheme, local Min It practice | Native Xcode 27 compile and remote-focus simulator smoke; correct icon; signed tvOS build associated with the same app Dev group |
| Android | Existing Capacitor debug build | Exact installable test APK plus visible launch/action smoke; minified-release smoke remains independent |
| Web | Existing /play browser build | Exact deployed version and visible playable interaction |

## Apple TV pilot

The TV uses the existing Watch frame contract and vendored QuickJS runtime, not a rewrite
of TENS game mechanics. Build its bundled rules first:

```sh
yarn install --frozen-lockfile
node scripts/build-watch-engine.mjs
xcodebuild -project ios/App/App.xcodeproj -scheme TensTV -sdk appletvsimulator \
  -destination 'generic/platform=tvOS Simulator' CODE_SIGNING_ALLOWED=NO build
```

The practice session is explicitly local and disposable. The result gives no attempt, progression,
achievement, payment, matchmaking, ranking or cloud-sync benefit. If the existing online-only
rollout is enabled, the practice wrapper fails closed rather than bypassing the existing Watch
admission gate. In a simulator, exercise the real onscreen Play practice, a visible affordable
choice, completion and Done using the remote. Verify disabled unaffordable controls and no loss
of focus through timer updates. Verify asset catalog compilation and the TV home icon.

The TV scheme uses the original universal app bundle identity. Its target is not embedded in the
iPhone archive and does not enable a new distribution workflow. The signing profile, provider
availability and internal-only platform build assignment remain separately verified gates.

Linux/host checks (no Mac runner): focused Vitest platform/Watch engine tests and
`scripts/tvos-practice-host.sh` with Swift 6, a C compiler and installed JS dependencies. These are
not evidence of tvOS SDK compilation, native remote focus, Apple signing or device availability.

The TV pilot is not the full idle campaign. A subsequent native campaign slice must expose the
shared engine state and legal actions, use native focusable controls, and prove save/restore and
offline-time behavior before any parity claim.

## Mac and Vision Pro compatibility

Apple supports opt-in TestFlight testing of compatible iPhone/iPad apps on Apple silicon Mac
and Vision Pro. Use the existing app and Dev group; do not make another app listing. Inspect the
group's settings and actual installation availability. Verify fresh opening Ping, game navigation,
purchase-disabled state, keyboard/pointer or gaze/pinch input, and local save continuity in
the device's real window. Do not promise iPad compatibility as native macOS or native visionOS.

A first-class Mac build can use the existing iPad codebase via Mac Catalyst, preserving
`com.mohanpednekar.tens` (derived Catalyst ID disabled). First validate the exact Capacitor 9
package and splash plugin for the Catalyst SDK. Review WatchConnectivity, device orientation,
alternate icons, haptics, tab accessory APIs and FoundationModels on Catalyst; unsupported
device-only features must fail closed and retain accessible navigation. Configure a separate
Mac App Store/TestFlight signing profile and app sandbox only after an unsigned native build
and visible gameplay proof. Do not embed the Watch or inherit phone-only signing flags.
The dormant [Catalyst compile probe](MAC_CATALYST_PROBE.md) has a separately invocable
`scripts/validate-maccatalyst-probe.sh` helper for an already-admitted, disposable
Xcode 27 compile-only checkout. It never changes the ordinary iPhone archive or
asserts a playable or signed Mac build.

## Native visionOS practice pilot

The native `TensVision` scheme uses the very same SwiftUI view, ephemeral practice
session, frame contract and QuickJS rules as the Apple TV pilot. It has a visionOS26
window with adaptive choice grid and scrollable tier row, standard gaze-and-pinch
buttons, and separately sized layered app icon. Each round stays in its own process
memory, with **no persistence at all**, no shared account data, transfers or rankings.
The app uses the canonical bundle identifier on a separate SDK, not a new listing.

```sh
node scripts/build-watch-engine.mjs
xcodebuild -project ios/App/App.xcodeproj -scheme TensVision -sdk xrsimulator \
  -destination 'generic/platform=visionOS Simulator' CODE_SIGNING_ALLOWED=NO build
```

Compile/typecheck the actual SwiftUI target and icon using Xcode 27, then exercise
visible Play practice, affordable choice, disabled unaffordable choice, Done and
leaving mid-round using the real gaze/pinch input, window resizing and accessibility.
No signing, platform registration, distribution workflow or current app archive is
changed by this target. Host verification is shared with tvOS, not native SDK proof.

The first-class native **full idle campaign** still requires a separate SDK build audit: the Capacitor wrapper
package declares iOS 26 only, and the underlying Capacitor/Splash packages declare iOS-only
platforms. Do not force an unsupported destination or claim native coverage from an iPad
compatibility build. Verify the compatible iPad full game separately; a native WKWebView wrapper requires real gameplay, platform service adaptations, isolated persistence and save/restore proof before parity.

Official platform references:
- [Test compatible iPad apps on Mac](https://developer.apple.com/help/app-store-connect/test-a-beta-version/test-iphone-and-ipad-apps-on-macs-with-apple-silicon/)
- [Test compatible iPad apps on Apple Vision Pro](https://developer.apple.com/help/app-store-connect/test-a-beta-version/test-iphone-and-ipad-apps-on-apple-vision-pro)
- [Create a Mac version of an iPad app](https://developer.apple.com/documentation/uikit/creating-a-mac-version-of-your-ipad-app)
- [Determine whether to bring an app to visionOS](https://developer.apple.com/documentation/visionos/determining-whether-to-bring-your-app-to-visionos)
