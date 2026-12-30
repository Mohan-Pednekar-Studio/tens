import { describe, expect, it, vi } from 'vitest'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { assessPublicManifest, probePublicGame, PUBLIC_GAME_MANIFEST } from './check-cloudflare-web-health.mjs'
const contract = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), '..', 'release-features.json'), 'utf8'))
const healthy = profile => ({ profile, sourceSha: 'a'.repeat(40), features: { IS_NATIVE_BUILD: false, HIDE_PAID_THEMES: true, WEB_ADS_ENABLED: false, DEV_MODE_ENABLED: false, ADS_ENABLED: false, IAP_ENABLED: false, GAME_SERVICES_ENABLED: false, CLOUD_SAVE_ENABLED: false, ICLOUD_ENABLED: false, ERROR_REPORTING_ENABLED: false, SPRINTS_ENABLED: false, MIN_IT_ENABLED: false, DARK_WEB_ENABLED: false, SANDBOX_ENABLED: false, SUPPORTER_REDEMPTION_ENABLED: false, NAV_ACCESSORY_ENABLED: false } })
describe('Cloudflare-only public health', () => {
  it('accepts an available reviewed public manifest without pretending the source SHA is latest main', () => {
    for (const profile of ['beta', 'production']) expect(assessPublicManifest(healthy(profile), contract)).toBe('healthy')
    for (const profile of ['alpha', '', null]) expect(assessPublicManifest(healthy(profile), contract)).not.toBe('healthy')
    expect(assessPublicManifest({ ...healthy('production'), sourceSha: null }, contract)).not.toBe('healthy')
  })
  it('rejects any prohibited or missing capability and invalid public metadata', () => {
    const proof = healthy('production')
    for (const flag of Object.keys(proof.features)) expect(assessPublicManifest({ ...proof, features: { ...proof.features, [flag]: !proof.features[flag] } }, contract)).not.toBe('healthy')
    const { SPRINTS_ENABLED, ...incomplete } = proof.features
    expect(assessPublicManifest({ ...proof, features: incomplete }, contract)).not.toBe('healthy')
  })
  it('uses only the fixed credential-free HTTPS manifest, retries once, and never reflects an untrusted error body', async () => {
    const request = vi.fn().mockRejectedValueOnce(Error('offline')).mockResolvedValueOnce({ ok: true, json: async () => healthy('production') })
    expect(await probePublicGame({ contract, request, wait: async () => {} })).toBe('healthy')
    expect(request).toHaveBeenCalledTimes(2)
    for (const [url, options] of request.mock.calls) {
      expect(url).toBe(PUBLIC_GAME_MANIFEST)
      expect(options).toMatchObject({ redirect: 'error', cache: 'no-store' })
      expect(options.headers).toBeUndefined()
    }
    const bad = vi.fn().mockResolvedValue({ ok: false, json: async () => ({ arbitrary: 'secret-shaped content' }) })
    expect(await probePublicGame({ contract, request: bad, wait: async () => {} })).toBe('unavailable')
    expect(bad).toHaveBeenCalledTimes(2)
  })
})
