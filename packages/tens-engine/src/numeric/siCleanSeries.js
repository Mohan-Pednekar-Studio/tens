import { BITS_PER_BYTE } from '../economy/currencyRules.js'

// The 125 series (1, 2, 4 … 64, 125, 250, 500, 1000 …) is what Bitrate upgrades cost: the SI-clean
// counterpart of the binary Bitrate basis (getSiCleanEquivalentBits). Capacity itself is a ×10 ladder.
//
// getNextSiDoubledValue(bits) — the next term in the sequence 1,2,4,8,...,64,125,250,...: doubles
// normally except once per decade of ten doublings, where a value's mantissa (after stripping
// factors of 1000) lands on exactly 64 — there it goes to 125 instead of 128, landing back on a
// round SI figure a step earlier than a raw ×2 would.
export const getNextSiDoubledValue = bits => {
  const bytes = bits / BITS_PER_BYTE
  let mantissa = bytes
  let power = 1
  while (mantissa >= 1000 && mantissa % 1000 === 0) {
    mantissa /= 1000
    power *= 1000
  }
  const nextBytes = mantissa === 64 ? 125 * power : bytes * 2
  return nextBytes * BITS_PER_BYTE
}

// Finds N = round(log2(rawBits / BITS_PER_BYTE)) — how many doublings-from-1-Byte rawBits sits at —
// then returns the SI-clean switchover sequence's own value at that same step, in CLOSED FORM
// rather than by iterating getNextSiDoubledValue N times: the sequence factors exactly into
// `SI_CLEAN_LOCAL_SEQUENCE[N % 10] * 1000 ** floor(N / 10)`, since every 10 doublings compounds to
// exactly ×1000 and the 64→125 deviation always lands at local position 7 within each decade
// (verify: N=10 → 1000, N=20 → 1,000,000, matching getStoragePoolMemoryBounds' own pool-boundary
// values). Iterating getNextSiDoubledValue instead would compound floating-point imprecision at
// very large N — its own mantissa-stripping `% 1000 === 0` check becomes unreliable well past
// Number.MAX_SAFE_INTEGER (reachable within a single Era: pool 8's own boundary sits at N=90),
// silently picking the wrong decade multiplier and breaking the "no drift at a pool boundary"
// property this whole mechanic depends on. A ROUNDED log2 (not a discrete doubling search) is used
// to find N so that a raw value carrying tiny floating-point drift (from many chained
// multiplications/divisions across purchases, Compute Boosts, prestige bonuses, etc.) still lands
// on the doubling step it was mathematically meant to be. Non-finite input (should never occur via
// any live code path, but cheap to guard) returns 0 rather than propagating NaN/Infinity; values
// below 1 Byte pass through unchanged — Bytes-vs-bits doesn't meaningfully distinguish "SI-clean"
// from "binary" below that scale, and the game's own bit-scale displays never do either.
export const SI_CLEAN_LOCAL_SEQUENCE = [1, 2, 4, 8, 16, 32, 64, 125, 250, 500]
export const getSiCleanEquivalentBits = rawBits => {
  if (!Number.isFinite(rawBits)) return 0
  if (rawBits < BITS_PER_BYTE) return Math.max(0, rawBits)
  const steps = Math.max(0, Math.round(Math.log2(rawBits / BITS_PER_BYTE)))
  const cleanBytes = SI_CLEAN_LOCAL_SEQUENCE[steps % 10] * (1000 ** Math.floor(steps / 10))
  return cleanBytes * BITS_PER_BYTE
}

// The nearest power-of-two Bytes: the series data rates follow (…, 64, 128, 256, 512 B/s, 1 KiB/s …).
export const getBinaryCleanEquivalentBits = rawBits => {
  if (!Number.isFinite(rawBits)) return 0
  if (rawBits < BITS_PER_BYTE) return Math.max(0, rawBits)
  return BITS_PER_BYTE * 2 ** Math.round(Math.log2(rawBits / BITS_PER_BYTE))
}

// Shared PP-chain multiplier: 1, doubling per level on the SI-clean ladder (…64 → 125 instead of
// 128, ×1000 per ten levels). Each chain scales it by its own base cost.
export const getSiCleanDoublingFactor = level =>
  SI_CLEAN_LOCAL_SEQUENCE[level % 10] * (1000 ** Math.floor(level / 10))

// Cost on the clean 1,2,4,8,16,32,64,125,250,500 series (×1000 per ten). `base` is a series rung times a
// power of ten (8, 16 … 64; 10 → 10,20,…,640,1250; 100 → 100,200,…,6400,12500), so the changeover to
// 125 happens at 1250 / 12500 for the 10× / 100× variants and every cost stays clean.
export const siCleanSeriesCost = (base, level) => {
  let scale = 1
  let start = SI_CLEAN_LOCAL_SEQUENCE.indexOf(base)
  while (start === -1 && scale < base) {
    scale *= 10
    start = SI_CLEAN_LOCAL_SEQUENCE.indexOf(base / scale)
  }
  if (start === -1) throw new Error(`siCleanSeriesCost: base ${base} is not a series rung × 10^k`)
  return scale * getSiCleanDoublingFactor(start + level)
}
