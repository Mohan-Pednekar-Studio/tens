// Maximum permanent balance of ANY compute-ladder entity a player can hold at once — Core, Node,
// Cluster, Network, Grid, Fabric, Cloud, Datacenter, Supercomputer, Megacomputer alike. Once an
// entity is at this cap, further production into it pauses entirely (see every mergeCompute*Into*/
// the reserve-timer system below) rather than overflowing past it or silently discarding progress —
// the input entity itself (for every manual merge) simply stays put, waiting for the player to
// spend the capped entity down via a future spending mechanic, the same "waits, doesn't lose
// progress" posture Disks already have when nothing can consume them yet.
// Once a tier's own outbound merge boundary has auto-merge unlocked (see COMPUTE_ENTITY_AUTO_MERGE_CAP
// below), this is only the PRIMARY-slot cap — the entity can keep growing past it, into the reserve,
// up to COMPUTE_ENTITY_AUTO_MERGE_CAP.
export const COMPUTE_ENTITY_CAP = 10
// 8 of one compute-ladder entity merges into 1 of the next tier up — the full ten-tier progression
// is Core → Node → Cluster → Network → Grid → Fabric → Cloud → Datacenter → Supercomputer →
// Megacomputer, ALL nine boundaries (Core → Node included, as an ordinary boundary of its own —
// see issue #321) merged the same way: see mergeComputeCoresIntoNode/mergeComputeNodesIntoCluster/
// mergeComputeClustersIntoNetwork/mergeComputeNetworksIntoGrid/mergeComputeGridsIntoFabric/
// mergeComputeFabricsIntoCloud/mergeComputeCloudsIntoDatacenter/mergeComputeDatacentersIntoSupercomputer/
// mergeComputeSupercomputersIntoMegacomputer in engine.js — each player-triggered (a button click),
// never automatic on tick UNLESS that boundary's auto-merge has been unlocked (below). Nothing
// spends a Megacomputer yet — it's the top of the chain today (see issue #280's "Out of scope").
// Each of the 9 manual merges above can also be permanently automated (see issues #316/#321): a
// boundary's first COMPUTE_ENTITY_CAP (10) manual charges build its Charger (getChargerUnlockProgress in
// engine.js) and the 10th unlocks it; saves already holding 10 of the output may instead sacrifice exactly
// 10 of them (enableAutoMerge* — legacy route) — once
// unlocked, that boundary's merging (both manual and automatic) fully transitions to a timed
// RESERVE-POOL system instead of firing instantly (see COMPUTE_MERGE_RESERVE_CAP /
// getComputeMergeDurationSeconds below).
export const COMPUTE_MERGE_RATIO = 8

// --- Byte Foundry Compute reserve-merge timers --- see issue #321 / #377. Every one of the 9 tier
// boundaries (Core→Node through Supercomputer→Megacomputer) now merges through a timed RESERVE
// pool once that boundary's auto-merge is unlocked (see intro.autoMergeCoresIntoNode/
// autoMergeNodesIntoCluster/… below) — a same-sized second pool of COMPUTE_MERGE_RESERVE_CAP (8,
// same value as COMPUTE_MERGE_RATIO — a merge always consumes exactly one full group) slots
// alongside the entity's own COMPUTE_ENTITY_CAP (10) normal slots, "18 slots" total
// (COMPUTE_ENTITY_AUTO_MERGE_CAP below). Unlike before, the reserve now fills GRADUALLY: once
// auto-merge is unlocked for a boundary, the entity's own effective cap for further Booster
// purchases (buyBooster) or lower-tier merges rises from COMPUTE_ENTITY_CAP to
// COMPUTE_ENTITY_AUTO_MERGE_CAP — the "extra" 8 units held past the primary 10 slots ARE the
// reserve, derived straight from the live entity count rather than tracked in a separate field
// (see getComputeReserveHeld in engine.js). The moment the entity reaches
// COMPUTE_ENTITY_AUTO_MERGE_CAP (18), the auto-trigger fires (`tickComputeMergeBoundary`'s own
// threshold — moves COMPUTE_MERGE_RATIO, 8, back out, leaving the primary 10 intact) and starts the
// timer, exactly like a manual click always could (still COMPUTE_MERGE_RATIO, 8, as its own lower
// threshold — see startComputeCoresMerge/startComputeNodesMerge/… in engine.js) — this part is
// unchanged. At most one merge is ever in flight per boundary at a time (`timerField > 0` blocks a
// second auto-start); while one is in flight, further purchases can still accumulate the NEXT
// batch from 10 back up toward 18. Before a boundary's auto-merge is unlocked, merging that tier is
// still the old-style instant, untimed action (see mergeComputeCoresIntoNode/
// mergeComputeNodesIntoCluster/… — each becomes a same-reference no-op once its own auto-merge flag
// flips true, since merging then moves to the reserve system: the automatic merge is timed, a manual
// tap on the auto-merge slots stays instant). An earlier
// version filled the reserve in one atomic, all-8-at-once instant pull rather than gradually via
// continued purchases — reversed; see docs/DESIGN_HISTORY.md.
export const COMPUTE_MERGE_RESERVE_CAP = 8
// The effective per-entity cap once that tier's own outbound merge boundary has auto-merge
// unlocked — COMPUTE_ENTITY_CAP (10 primary slots) + COMPUTE_MERGE_RESERVE_CAP (8 reserve slots
// gradually filled by continued Booster purchases/lower-tier merges) = 18 "slots" total. Before
// auto-merge is unlocked for that boundary, COMPUTE_ENTITY_CAP alone is still the cap — see
// getComputeEntityFieldRoom in engine.js.
// Manual Charge (Power): seconds per unit moved from a tier's top row into its bottom (auto-charge) row before the instant 8→1 merge (#1033).
export const COMPUTE_CHARGE_TRANSFER_SECONDS = 1
export const COMPUTE_ENTITY_AUTO_MERGE_CAP = COMPUTE_ENTITY_CAP + COMPUTE_MERGE_RESERVE_CAP
// Timed reserve-merge durations are NOT a fixed table — each is COMPUTE_MERGE_RATIO (8) fills of the
// input tier's own pool's smallest disk at that pool's live Bandwidth (see
// getComputeMergeDurationSeconds in engine.js). No boundary-to-boundary multiplier.
// Metadata per merge boundary (lowest first) — boundary i's input tier maps to Storage pool i+1.
export const COMPUTE_MERGE_BOUNDARIES = [
  { inputField: 'computeCores', outputField: 'computeNodes', autoFlagField: 'autoMergeCoresIntoNode', timerField: 'computeCoresMergeRemainingSeconds', label: 'Cells→Batteries' },
  { inputField: 'computeNodes', outputField: 'computeClusters', autoFlagField: 'autoMergeNodesIntoCluster', timerField: 'computeNodesMergeRemainingSeconds', label: 'Batteries→Packs' },
  { inputField: 'computeClusters', outputField: 'computeNetworks', autoFlagField: 'autoMergeClustersIntoNetwork', timerField: 'computeClustersMergeRemainingSeconds', label: 'Packs→Banks' },
  { inputField: 'computeNetworks', outputField: 'computeGrids', autoFlagField: 'autoMergeNetworksIntoGrid', timerField: 'computeNetworksMergeRemainingSeconds', label: 'Banks→Generators' },
  { inputField: 'computeGrids', outputField: 'computeFabrics', autoFlagField: 'autoMergeGridsIntoFabric', timerField: 'computeGridsMergeRemainingSeconds', label: 'Generators→Turbines' },
  { inputField: 'computeFabrics', outputField: 'computeClouds', autoFlagField: 'autoMergeFabricsIntoCloud', timerField: 'computeFabricsMergeRemainingSeconds', label: 'Turbines→Plants' },
  { inputField: 'computeClouds', outputField: 'computeDatacenters', autoFlagField: 'autoMergeCloudsIntoDatacenter', timerField: 'computeCloudsMergeRemainingSeconds', label: 'Plants→Grids' },
  { inputField: 'computeDatacenters', outputField: 'computeSupercomputers', autoFlagField: 'autoMergeDatacentersIntoSupercomputer', timerField: 'computeDatacentersMergeRemainingSeconds', label: 'Grids→Reactors' },
  { inputField: 'computeSupercomputers', outputField: 'computeMegacomputers', autoFlagField: 'autoMergeSupercomputersIntoMegacomputer', timerField: 'computeSupercomputersMergeRemainingSeconds', label: 'Reactors→Fusions' },
]

// One entry per compute-ladder entity a Compute Boost can be funded from, lowest tier first (index
// 0 = Core / tier 1, … index 9 = Megacomputer / tier 10) — the intro state field a Boost
// activation/stack at that tier spends, and reclaimComputeBoost refunds into. The only place
// Megacomputers (otherwise the unspent top of the merge chain — see issue #280's "Out of scope")
// have any use at all.
export const COMPUTE_BOOST_TIER_FIELDS = [
  'computeCores', 'computeNodes', 'computeClusters', 'computeNetworks', 'computeGrids',
  'computeFabrics', 'computeClouds', 'computeDatacenters', 'computeSupercomputers', 'computeMegacomputers',
]
