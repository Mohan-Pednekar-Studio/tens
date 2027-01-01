// Golden fixtures originate from the identical pre-extraction kernel. Across
// JS runtimes the native pow/log/expm1/log1p approximations can differ by a
// few last bits. Allow eight relative machine-epsilon units (about 8–16 ULPs)
// for the composed transcendental formulas, not an absolute epsilon. Exact
// values (including speed-1 arithmetic, zero, and null) remain strict.
export function matchesGoldenCurve(actual, expected, speed) {
  if (Object.is(actual, expected)) return true
  if (speed === 1 || !Number.isFinite(actual) || !Number.isFinite(expected) || actual === 0 || expected === 0) return false
  return Math.abs(actual - expected) <= 8 * Number.EPSILON * Math.abs(expected)
}
