// Every tier is bought directly with the base currency (Bits); production cascades down
// through `producesResourceId` into the tier below's owned/resource count.
// `id` is a naming-agnostic key (tier01…tier10), decoupled from `name`/`symbol`
// so a future re-theme never has to touch state keys, tests, or save data.
// 'tier01' is bought with Bits but produces Bytes (see BYTES_ID below) — the Factory's
// byte-scale output currency for Speed Up. `tickGame` also mirrors each Byte into Bits at
// `BITS_PER_BYTE` so MoneyHero / Prestige / Buys (still Bits-denominated) keep moving. Bytes
// themselves are still not a purchasable tier here; the Byte Foundry pre-game screen (see the
// "Byte Foundry" constants section and `intro` state below) hands the player their first
// Kilobytes directly once its own bit economy crosses a threshold, replacing the old cheap
// self-producing tier01 as the game's actual bootstrap. See docs/DESIGN_HISTORY.md for why
// Bytes was pulled out of this ladder.
// `baseTickSpeedSeconds` is each tier's own independent base production cadence, in seconds (see
// getTierBaseTickSpeedSeconds/tickGame in engine.js) — a plain per-tier field, not derived from
// tier order, so any single tier's cadence can be tuned or upgraded directly without touching a
// shared formula or any other tier. Each tier's cadence increases by 1s down the list — tier01=1s
// up through tier10=10s — since a slower cadence divides that tier's real throughput (see
// getTierBaseTickSpeedSeconds below) by up to 10x for the last tier, on top of the already-steep
// cost curve (see getTierCost/getTierCostExponent in engine.js). This ladder was tried once before
// the tickspeed-multiplier system existed and reverted to a uniform 1s because nothing could offset
// the slowdown; now that both the per-tier (tickspeedLevels) and global (globalTickspeedMultiplier)
// tickspeed multipliers exist to shrink getEffectiveTierTickSpeedSeconds back down, later tiers are
// meant to be sped back up by investing in those rather than being structurally unable to keep pace
// — see docs/DESIGN_HISTORY.md for both the original revert and this reintroduction.
export const TIER_DEFINITIONS = [
  { id: 'tier01', name: 'Kilobytes',   symbol: 'KB', baseCost: 1E3,  costResourceId: 'base', producesResourceId: 'bytes', baseTickSpeedSeconds: 1  },
  { id: 'tier02', name: 'Megabytes',   symbol: 'MB', baseCost: 1E6,  costResourceId: 'base', producesResourceId: 'tier01', baseTickSpeedSeconds: 2  },
  { id: 'tier03', name: 'Gigabytes',   symbol: 'GB', baseCost: 1E9,  costResourceId: 'base', producesResourceId: 'tier02', baseTickSpeedSeconds: 3  },
  { id: 'tier04', name: 'Terabytes',   symbol: 'TB', baseCost: 1E12, costResourceId: 'base', producesResourceId: 'tier03', baseTickSpeedSeconds: 4  },
  { id: 'tier05', name: 'Petabytes',   symbol: 'PB', baseCost: 1E15, costResourceId: 'base', producesResourceId: 'tier04', baseTickSpeedSeconds: 5  },
  { id: 'tier06', name: 'Exabytes',    symbol: 'EB', baseCost: 1E18, costResourceId: 'base', producesResourceId: 'tier05', baseTickSpeedSeconds: 6  },
  { id: 'tier07', name: 'Zettabytes',  symbol: 'ZB', baseCost: 1E21, costResourceId: 'base', producesResourceId: 'tier06', baseTickSpeedSeconds: 7  },
  { id: 'tier08', name: 'Yottabytes',  symbol: 'YB', baseCost: 1E24, costResourceId: 'base', producesResourceId: 'tier07', baseTickSpeedSeconds: 8  },
  { id: 'tier09', name: 'Ronnabytes',  symbol: 'RB', baseCost: 1E27, costResourceId: 'base', producesResourceId: 'tier08', baseTickSpeedSeconds: 9  },
  { id: 'tier10', name: 'Quettabytes', symbol: 'QB', baseCost: 1E30, costResourceId: 'base', producesResourceId: 'tier09', baseTickSpeedSeconds: 10 },
]


// Precompute dictionaries for O(1) lookups rather than O(N) Array.find calls.
// Keys are tier ids ('tier01', etc).
// Null-prototype so ids that collide with Object.prototype members ('toString', 'constructor')
// miss instead of resolving to an inherited value.
export const TIER_BY_ID = Object.assign(Object.create(null), Object.fromEntries(
  TIER_DEFINITIONS.map(t => [t.id, t])
))
export const TIER_INDEX_BY_ID = Object.assign(Object.create(null), Object.fromEntries(
  TIER_DEFINITIONS.map((t, index) => [t.id, index])
))
