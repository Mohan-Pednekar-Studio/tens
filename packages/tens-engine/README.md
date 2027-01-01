# TENS Engine (local extraction candidate)

Zero-runtime-dependency, platform-neutral ES modules. This package is private
and is staged from TENS commit 7721940a46d6cc5ba37efa9fc7602b66d9055a88.
It is not yet an external repository or published dependency.

The first slice preserves the Foundry fill-curve numerical kernel and Factory
Firmware tuning/economy rules **byte for byte**. Old app import locations are
compatibility re-exports; browser/Capacitor/Watch consumers keep the existing
engine import path and save shape. Public exports expose only the existing
functions and constants. Run `node --test test/mechanics.node-check.mjs` here without installing
anything. Golden vectors were generated from the approved pre-extraction source.

Future extraction is by one reviewed dependency group at a time. Do not add
browser storage, React, Capacitor, iCloud, payment, analytics, account or clock
adapters. Keep TENS-specific balance tables distinct from generic math; no
new public visibility or external dependency is implied by this local package.

## Compatibility and independent checks

Engine package versions and on-disk save schema versions are independent.
The current package exports the same functions and numeric operations used by
the old app imports. Preserve operation order, finite-number guards and result
semantics. Golden vectors allow only eight relative machine-epsilon units
for composed transcendental results, since JS runtimes can round the last
bits of pow/log/expm1/log1p differently; ordinary speed-1 arithmetic, zeros,
nulls, discrete tuning and actual app/package export identities stay exact.
Changes to formulas, state shapes or seed/rule versions require
explicit versioning and review. The package never reads a clock, storage or
network. Future state transitions take elapsed time/timestamps/seeds explicitly.

- Numeric or economy-only edits: from this directory run
  `node --test test/mechanics.node-check.mjs` (180 curve and 81 legacy tuning
  golden vectors, partition/edge guards; no dependencies or Mac).
- At application root, verify the compatibility facade and calculations:
  `yarn test src/game/enginePackage.test.js src/game/foundrySpeed.test.js src/game/factoryTuning.test.js src/game/engine.test.js`.
- Changes involving a save/state contract additionally run
  `yarn test src/game/storage.test.js src/save-migration/index.test.js`.
- Changes consumed by the Watch or competition engine additionally run
  `yarn test src/watch/bundle.test.js`; this executes the neutral QuickJS-targeted
  bundle in a VM and compares it to phone rules, without a Mac runner.
- The assembled app's existing mandatory full `test` check remains unchanged.
  Public/native JavaScript bundles and signed distribution remain app concerns.
  Consumer version/digest pins and path-aware CI dispatch should be introduced
  only after the package has a separately authorized release destination.

Keep numeric, TENS economy, deterministic simulation, pure save/state contract,
and seeded competition-mode rules as separate testable dependency groups.
UI and storage/provider adapters assemble them; only split another repository
when independent release ownership, permissions or a concrete second consumer
justifies it. Do not duplicate immutable package builds across app consumers.

## State/save boundary (second extraction slice)

The `./state/save-migration` API handles only already-parsed save shapes, and
still uses save schema 3. Storage, slot selection, cloud reconciliation, merge
and default application remain app adapters. Legacy source paths re-export the
same functions. Run `npm test` in this package for all independent checks,
including 104 pre-extraction save-shape vectors without browser/provider.

## Deterministic history contracts

`./state/history` owns prestige/reset history and comparison operations. These
modules are byte-identical to the original app modules. No clock is read:
callers provide context, with elapsed seconds and run IDs. Existing `era` and
legacy museum save shapes, bounded history, counts and damaged-record recovery
all retain their previous behavior. `npm test` replays source-derived reset
sequences plus 338 events of capped-history validation without UI or storage.

## Pure Purge Dividend contract

`./economy/purge-dividend` owns only payout terms, legacy record normalization,
whole-PP settlement and elapsed-time state transitions. The two exact literal
rules remain shared via `./economy/purge-dividend-rules` and legacy app
re-exports. The original kernel differs only by its internal import path;
caller-level unlocks, purchase admission, Challenge and reset gating remain
app logic. No independent clock, storage or provider is read. Every completed
interval settles whole PP without carrying a fractional remainder into later
intervals; pending accrual is solely the unfinished interval, including an
existing mid-interval rate change. Standalone tests replay 117 source-derived
record/rule and 176 tick cases, plus explicit whole-credit and finite guards.

## Tier definition and cost contracts

The shared tier definition array and both existing null-prototype indexes,
four purchase/spacing constants, core clamp/tick primitives and per-tier cost
kernel are now local package leaves. The tier and core source code is unchanged
apart from import paths; the app exports the **same mutable singletons**, not
copies. Symbol rendering, feature flags and the main simulation remain app
concerns. Golden tests replay all ten tier IDs, unknown/prototype-collision
IDs, exact discrete cost exponents, bulk and block-size boundaries and overflow.
The package's Node checks run independently; the assembled app's tests and
Watch bundle validate their legacy import locations and existing behavior.

## Eon/Kernel purchase contracts

The exact Eon pricing, award, upgrade and auto-Hyperscaler purchase kernel is
independent of the app's achievement gating, rate multipliers, formatting and
Flops simulation. Existing Eon definition and index references are shared,
including null-prototype behavior and per-level caps. The package tests use
source-derived cost and state-transition vectors covering valid/unknown IDs,
saturation, affordability, auto-purchase admission and no-op identity. Existing
engine export names remain exact aliases, with no save format or policy change.

## Pure PP Compute (Flops) purchase and autobuyer contracts

`./economy/flops-purchases` owns the reveal latch, tier costs, manual and bulk
purchases, cumulative-state queries, Reboot-linked autobuyer unlocks, and
explicit elapsed-second autobuyer budgets. The literal Flops registry and
null-prototype lookup objects live in `./economy/flops-rules`; legacy app
imports re-export the same mutable registry objects. Achievement-adjusted
production rates, actual Flops production ticks, Era eligibility and UI
formatting remain in the app. No provider, clock, storage or save-format
change is introduced. Node fixture tests replay ten tiers, reveal/affordability
boundaries, unknown ids, purchase and autobuyer transitions from pre-extraction
source `73211dcb124a51e1d5712a583f44f17656545463`; the existing app facade and
Watch checks remain independent.

## Factory Challenge rules and run transitions

The 25 Factory Challenge definitions, numeric rule constants and mutable live
rollout Set are single package-owned objects (`./challenges/definitions`). The
shared Bits/Bytes currency and Purge threshold literals are in
`./economy/currency-rules`. `./challenges/rules` evaluates the exact active-run
levers, tier price/rate overrides, available tiers, duty-cycle phase and
automation challenge gates. `./challenges/transitions` includes run
initialization, explicit elapsed-clock updates, post-purchase effects,
already-existing timing boundary transformations and Memory Leak decay with
carried remainder. The app still owns challenge admission/completion, Bit Rot
Foundry-dependent corruption/reset and ordinary production/tick orchestration.
No clock, provider, storage, competitive eligibility or save-shape behavior
changes. App import names and object/Set identities are unchanged. Source-derived
fixtures use exact pre-extraction `cf0182ac661a35ee6f333e428c20a7533c5d8aa7`
run-state selectors and transitions (private original functions were exposed
only in a temporary baseline test copy, not the app).

## Power merge and Charger transitions

The shared Cell-to-Fusion ladder and nine merge-boundary metadata objects
live in `./compute/merge-rules`. `./compute/merge-transitions` owns capacity,
reserve/Charger queries, legacy Charge settlement, manual Charger construction
and unlocks, and timed reserve starts/settlement. The timed boundary factory
accepts only the existing live-duration calculation; the app binds its own
Bandwidth and normal-disk/cache duration, retaining the exact named tick
wrappers and cascading tick order. No independent clock or provider is read.
All legacy state keys, registry identities, no-op identities and formulas
remain unchanged. Golden vectors from exact pre-extraction
`57f0ddb5f20f438609ae870a746329714742c643` exercise all nine boundaries, including
the real app duration as an explicit input for independent Node tests.

## Data Lake geometry, exact-payment and transfers

The shared Disk/Lake ladder and capacity/denomination registry live in
`./storage/data-lake-rules`; `./storage/data-lake-transitions` owns already-parsed
Lake default state, tier projection, exact denomination payment, Booster
purchase, paid-in-units accounting, buffer fill/overflow, and timed transfer
state. The transfer ticker factory takes the existing live rate calculation:
the app retains Storage pool Bandwidth/tap adjustment, manual fill precedence,
auto-convert/production orchestration and capacity-upgrade admission. No
independent clock, storage, provider, UI, payment or save-schema change.
Existing registry/export identities remain shared. Source-derived cases from
`23d7d463864ec79d25b7248fe65578ea9bd37613` exercise all ten lakes, smallest disks
through Tape Drive consolidation, buffer and transfer accounting, and
Booster cap/unlock/exact-payment rules.

## Power Boost lanes and mechanics

`./compute/boost-rules` owns the three exact preset definitions, default preset
and lane stack capacity; `./compute/boost-lanes` owns legacy save projections,
queue/reclaim/forfeit state and shared preferences. The
`./compute/boost-mechanics` factory accepts the existing achievement-effect
resolver, owning activation, lane multiplier/duration/capacity and elapsed
timer transitions. The app binds that resolver once, preserving the exact
legacy public symbols; its activation wrapper still updates achievement
counters, and stack/login calls still route through it. No achievement
registry, player state shape, formula, UI, provider or activation policy
changes. Golden cases from exact reviewed source
`474ac5b25320bbd254c0a1646bd288072798b621` include unearned, earned and
isolated-run effects, all three presets, old saves and concurrent lanes.

## Automation unlock, rate and interval-purchase contracts

`./automation/interval-rules` owns shared PP interval/bulk/milestone constants;
`./automation/interval-mechanics` owns automatic unlocks, purchased-rate and cost
calculations; `./numeric/si-clean-series` owns the exact shared 125-series math
used by the Foundry and the PP ladders. `./automation/interval-purchases` binds
explicit existing app callbacks for earned-rate adjustment, production freeze
and the fast-autobuyer achievement. Existing Challenge gating and Flops reveal
latching use the same package functions. Free Purge-milestone unlocks, all
three PP-funded upgrades and bulk-only no-achievement behavior are preserved.
No clock, provider, gameplay, UI, or save-shape change. Golden cases were
derived from the exact source of the preceding Power Boost overlay while
holding all existing app functions unchanged.

## Purge economy

`./economy/purge-economy-rules` owns the existing PP, Compression and purchased
Purge-speed constants. `./economy/purge-economy` owns deterministic award,
progress geometry, PP purchases and XP-watermark transitions. Its factory
accepts the unchanged app achievement-effect resolver once; reset admission,
achievement detection, reset orchestration and providers stay in the app.
The baseline vectors derive from protected source
`bd77ffbe1da34fb23eb4eb8ace2285364f3e76ad`.

## Sleep mode offline policy

`./state/offline-rules` owns the unchanged Sleep mode caps, cap-cost array
and base/earned speed thresholds. `./state/offline-policy` owns the
deterministic cap purchase, elapsed-time calculation and exact captured plan
and top-up receipt calculations. Its factory binds the existing app
achievement-effect resolver; actual per-second replay, absence achievement
recording, ad admission, persistence and UI remain in the app. The baseline
vectors derive from protected source
`0c328afbccb85af3b9ffb36dd378d57e75f907b0`.

## Factory tier tickspeed and cadence

`./economy/tier-tickspeed-rules` owns the existing tier base-cadence lookup
and exact tickspeed/last-tier XP constants; `./economy/tier-tickspeed` owns
the price, spend, requirement, delivery multipliers, finite effective-period
guard and accumulator progress. Its factory binds the existing app global
Accelerate and earned-delivery resolvers and reuses the existing neutral
Challenge rules. The app retains purchases, eligibility, replay, achievement
recording, reset semantics and UI. Source-derived vectors cover all live
Challenge rules, isolated runs, earned bonuses, every tier, threshold
boundaries and numeric overflow, from protected source
`2d24a737ae0b8f32b24e033904888f85b7e4b714`.

## Foundry Reclamation and base Bitrate progression

`./storage/foundry-bitrate-rules` owns the exact shared Reclamation reward
and Bitrate gain registries and the binary step/exponent constants.
`./storage/foundry-bitrate` owns the unlocked disk ladder, earned exponent
geometry, synced basis, legacy basis snapping, gain, base production and
SI upgrade-price calculations. It reuses the existing neutral Data Lake
and numeric SI primitives. App pacing, admission, buffer/drain, Boost/Ping,
achievement recording, resets, persistence and UI remain unchanged.
Golden vectors derive from exact reviewed source
`0400b38d9d71c8b845b9f98782aa8e4b888ac1a0`.

## Foundry Capacity and Storage pool geometry

`./storage/foundry-capacity-rules` owns the existing shared SI bounds,
Capacity constants and exact funding-pass divisor. `./storage/foundry-capacity`
owns denomination geometry, next/legacy Capacity snapping, structural pool
count and Disk mappings, thresholds and ungated raw-capacity clamping.
The app retains visible/live pool admission, legacy buffer migration,
Bandwidth, funding, drain, resets, persistence and UI. Golden vectors
derive from exact reviewed source
`b9e30f907ec4f29888e957321bb37317cd7be3b9`.

## Factory Scale Up and Overclock

`./economy/scale-overclock` contains the tuning multipliers, target/requirement
projections, legacy Overclock level interpretation and pure four-field ladder
advance shared by live Scale Up and the head start. The app supplies the
original achievement registry, earned-effect policy and isolated-run tuning
to the mechanics factory; admission, purchases, resets, achievements and save
ownership remain with the app. `./economy/scale-overclock-rules` owns the four
unchanged balance constants. The original-source vectors cover standard and
challenge ladders, earned tuning, isolated runs and legacy Overclock.

## Accelerate

`./economy/accelerate` contains the existing price, affordability and compounded
clock-rate projections, including challenge suppression and isolation detection.
The original app provides achievement and effective Factory tuning callbacks.
Reveal eligibility and latching, actual purchase/freeze checks, debit and
achievement recording remain app-owned. The three literal price/rate constants
live in `./economy/accelerate-rules`; compatibility exports are unchanged.
Original-source vectors cover ordinary and seeded runs, all Factory challenges,
legacy Overclock, earned discount and per-level step effects.

## Foundry speed selection

`./storage/foundry-speed-selection` provides the original capacity-based speed
limit, saved maximum and pool override projections, and earned cooldown/remaining
seconds. The caller provides the established achievement test and timestamp;
the module never reads a clock. Actual save admission, mutation, persistence
and practice reward recording remain in the app. Original-source vectors
include pool bounds, malformed legacy values, override clamping, all earned
cooldown precedence combinations and early/exact/late timestamp boundaries.

## Disk tier topology

`./storage/disk-tier-topology` contains the existing canonical next-disk
geometry, same-pool write-cache eligibility geometry, tier/level mapping and
its inverse, and the existing matching/advanced-tier projections. It uses
the original shared tier objects and ladder functions. Disk admission, real
pulls/grants, cache transfers, flushes, tick processing, achievement recording
and saves remain app-owned. Original-source fixtures cover all 30 canonical
tier/level endpoints, advanced/early tier states, beyond-ladder values and
malformed inputs. Canonical values are asserted against the captured original
ladder ordinal and the exact current-runtime size key, avoiding last-bit V8
differences without accepting any alternative key.

## Disk cache projections

`./storage/disk-cache-projections` owns the existing read/write cache state
views, legacy transfer projection, collected bits, transfer/segment/flush
progress, same-pool source geometry, read-cache structural eligibility, and
current tier-claim pause decisions. Current transfer arrays and existing
cache objects retain reference identity. Actual cache admission, starting,
bandwidth/duration calculations, mutation, ticking, achievements and
persistence remain app-owned. Source-derived fixtures cover legacy and
current forms, exact and malformed progress values, absent caches, expedited
state, redeemable versus advanced tiers, and all ladder pool boundaries.
