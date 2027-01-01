// A naming-agnostic key, fully decoupled from the "Bits" display name/symbol — same rationale as
// each tier's own `id` above.
export const MONEY_ID = 'base'
export const MONEY_STARTING_AMOUNT = 1
export const GOOGOL = 1e100
// A Byte is 8 bits — the Byte Foundry intro's own currency-conversion rate (see the "Byte Foundry"
// constants below and convertIntroBitsToKilobytes/tickIntroAutoInvest in engine.js).
export const BITS_PER_BYTE = 8
// Money (Bits) balance required to Prestige — "1 Googol Bytes," expressed in Bits since
// resources[MONEY_ID] is Bits-denominated, not Bytes (Bytes aren't even a purchasable tier any
// more — see TIER_DEFINITIONS above). This is the threshold isProductionFrozen/purgeGame
// actually gate on. GOOGOL itself stays unchanged/exported — the exponent-based formulas
// (getPrestigePointsAwarded/getMoneyExponent/getPurgePercent in engine.js) deliberately
// keep keying off GOOGOL's own clean 10^100 rather than this messier ~10^100.9 value, since an 8x
// constant factor is negligible at that scale — see docs/DESIGN_HISTORY.md.
export const PURGE_THRESHOLD = GOOGOL * BITS_PER_BYTE
