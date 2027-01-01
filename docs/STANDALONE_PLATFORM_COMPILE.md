# Standalone TV and Vision unsigned compile probe

The protected TENS repository contains the native standalone TensTV and TensVision Min It practice schemes. The signed internal App archive remains iOS with its existing Watch companion; dormant Catalyst stays disabled by default. This uncalled script does not change any workflow or Apple configuration. It is a source preparation only, not an actual native build.

An existing, separately reviewed, centrally admitted post-merge Mac job may eventually run one selected probe after primary work. A disposable exact-SHA checkout must have pinned Node/Yarn dependencies already installed by that caller and Xcode 27 plus the selected SDK. The script generates the shared Watch QuickJS rules from current sources using the existing pinned build-watch-engine script, then verifies the exact embedded rules bytes and the resulting platform executable, fresh result bundle and log. No install, archive, export, upload, credential or job dispatch is made.

| Platform | Scheme | SDK | Product |
|---|---|---|---|
| tvos | TensTV | appletvsimulator 27 | Release-appletvsimulator/TensTV.app/TensTV |
| visionos | TensVision | xrsimulator 27 | Release-xrsimulator/TensVision.app/TensVision |

```sh
# Example only after separate review in an existing centrally admitted job:
mkdir -p "$RUNNER_TEMP/tens-tv-compile"
bash scripts/validate-standalone-platform-pilot.sh tvos "$ADMITTED_SHA" "$RUNNER_TEMP/tens-tv-compile"
```

A missing SDK, engine artifact or compile failure must be a distinct pilot failure. It must never invalidate the successful primary iOS/Watch receipt. Linux mock tests verify the command and fail-closed evidence contract only. Native SDK compilation, remote/gaze focus, Apple platform record, signing, archive/export and internal group delivery all require actual evidence and separately authorized integration. Do not change the signed App path or activate dormant Catalyst as part of this probe.
