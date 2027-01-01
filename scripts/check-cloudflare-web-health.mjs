import { readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

// Stable metadata alias across the asynchronous /web/ → /play/ rollout.
export const PUBLIC_GAME_MANIFEST = 'https://tens.mohanpednekar.com/web/release-features.json'
const features = {
  DEV_MODE_ENABLED: 'devMode', ADS_ENABLED: 'ads', IAP_ENABLED: 'purchases',
  GAME_SERVICES_ENABLED: 'gameServices', CLOUD_SAVE_ENABLED: 'cloudSave', ICLOUD_ENABLED: 'iCloud',
  ERROR_REPORTING_ENABLED: 'errorReporting', SPRINTS_ENABLED: 'sprints', MIN_IT_ENABLED: 'minIt',
  DARK_WEB_ENABLED: 'darkWeb', SANDBOX_ENABLED: 'sandbox', SUPPORTER_REDEMPTION_ENABLED: 'supporterRedemption',
  NAV_ACCESSORY_ENABLED: 'navAccessory',
}
// Check the actual public host's self-reported boundary, not whether it has
// caught up to today's main SHA (Cloudflare publication can be asynchronous).
// The explicit release verifier still needs exact source SHA and real artifact.
export function assessPublicManifest(value, contract) {
  if (!value || value.profile !== 'production' || typeof value.sourceSha !== 'string' || !/^[a-f0-9]{40}$/.test(value.sourceSha)) return 'invalid-public-manifest'
  const flags = value.features
  if (!flags || flags.IS_NATIVE_BUILD !== false || flags.HIDE_PAID_THEMES !== true || flags.WEB_ADS_ENABLED !== false) return 'invalid-public-feature-boundary'
  for (const [flag, gate] of Object.entries(features)) {
    const permits = contract[gate]?.production
    if (typeof permits !== 'boolean' || typeof flags[flag] !== 'boolean' || (!permits && flags[flag])) return 'invalid-public-feature-boundary'
  }
  return 'healthy'
}

export async function probePublicGame({ contract, request = fetch, wait = ms => new Promise(resolve => setTimeout(resolve, ms)) }) {
  let status = 'unavailable'
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await request(PUBLIC_GAME_MANIFEST, { redirect: 'error', cache: 'no-store', signal: AbortSignal.timeout(10000) })
      status = res.ok ? assessPublicManifest(await res.json(), contract) : 'unavailable'
    } catch { status = 'unavailable' }
    if (status === 'healthy') return status
    if (attempt === 0) await wait(3000)
  }
  return status
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const contract = JSON.parse(readFileSync(new URL('../release-features.json', import.meta.url), 'utf8'))
  const status = await probePublicGame({ contract })
  console.log(`Cloudflare public game manifest: ${status}`)
  if (status !== 'healthy') process.exitCode = 1
}
