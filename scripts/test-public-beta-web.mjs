// Browser evidence for both real automatic deployment layouts. No provider credentials.
import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { mkdtemp, readFile, rm, stat } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium, expect } from '@playwright/test'
import { build } from 'vite'
import { createViteConfig } from '../viteConfigFactory.js'

const root = fileURLToPath(new URL('../', import.meta.url))
const scratch = await mkdtemp(path.join(tmpdir(), 'tens-public-production-'))
const srcSha = 'a'.repeat(40)
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2' }
const forbidden = ['DEV_MODE_ENABLED', 'ADS_ENABLED', 'WEB_ADS_ENABLED', 'IAP_ENABLED', 'GAME_SERVICES_ENABLED', 'CLOUD_SAVE_ENABLED', 'ICLOUD_ENABLED', 'MIN_IT_ENABLED', 'DARK_WEB_ENABLED', 'SANDBOX_ENABLED', 'SUPPORTER_REDEMPTION_ENABLED', 'NAV_ACCESSORY_ENABLED', 'ERROR_REPORTING_ENABLED', 'SPRINTS_ENABLED']
const lanes = [
  { name: 'cloudflare', prefix: '', page: '/web/', manifest: '/web/release-features.json', env: { CF_PAGES: '1', CF_PAGES_COMMIT_SHA: srcSha, TENS_RELEASE_PROFILE: 'alpha' } },
  { name: 'github', prefix: '/tens', page: '/tens/', manifest: '/tens/release-features.json', env: { TENS_RELEASE_PROFILE: 'production', GITHUB_SHA: srcSha } },
]
let browser
try {
  browser = await chromium.launch(process.env.PW_CHROMIUM_PATH ? { executablePath: process.env.PW_CHROMIUM_PATH } : {})
  for (const lane of lanes) {
    const outDir = path.join(scratch, lane.name)
    await build({ configFile: false, root, ...createViteConfig({ capacitor: false, env: {
      ...lane.env, VITE_TENS_WEB_ADS_TEST_ENABLED: 'true', VITE_TENS_WEB_ADS_PUBLISHER_ID: 'ca-pub-0000000000000000',
      VITE_TENS_IAP_ENABLED: 'true', VITE_TENS_ADS_ENABLED: 'true', VITE_TENS_GAME_SERVICES_ENABLED: 'true',
      VITE_FIREBASE_API_KEY: 'test', VITE_FIREBASE_PROJECT_ID: 'test', VITE_FIREBASE_APP_ID: 'test',
      VITE_SENTRY_DSN: 'https://test@o1.ingest.sentry.io/1',
    } }), build: { emptyOutDir: true, outDir }, logLevel: 'error' })
    const server = createServer(async (request, response) => {
      const pathname = new URL(request.url, 'http://127.0.0.1').pathname
      if (lane.prefix && !pathname.startsWith(lane.prefix + '/')) { response.writeHead(404).end(); return }
      let file = path.join(outDir, pathname.slice(lane.prefix.length))
      try {
        if ((await stat(file)).isDirectory()) file = path.join(file, 'index.html')
        response.writeHead(200, { 'Content-Type': mime[path.extname(file)] ?? 'application/octet-stream', 'Cache-Control': 'no-store' })
        response.end(await readFile(file))
      } catch { if (!response.headersSent) response.writeHead(404); response.end() }
    })
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
    const origin = `http://127.0.0.1:${server.address().port}`
    const context = await browser.newContext({ viewport: { width: 320, height: 820 } })
    try {
      const result = await context.request.get(origin + lane.manifest)
      assert.equal(result.status(), 200)
      const proof = await result.json()
      assert.equal(proof.profile, 'production')
      assert.equal(proof.sourceSha, srcSha)
      assert.equal(proof.features.IS_NATIVE_BUILD, false)
      assert.equal(proof.features.HIDE_PAID_THEMES, true)
      for (const key of forbidden) assert.equal(proof.features[key], false, `${lane.name}: ${key}`)
      const external = []
      await context.route('**/*', route => {
        if (new URL(route.request().url()).origin !== origin) {
          external.push(route.request().url()); return route.abort()
        }
        return route.continue()
      })
      const page = await context.newPage()
      // A previously selected style is illustrative of a real persisted preference,
      // and does not activate the style or bypass any visible control.
      await page.addInitScript(() => {
        if (localStorage.getItem('tens_public_beta_fixture')) return
        localStorage.setItem('tens_public_beta_fixture', '1')
        localStorage.setItem('tens_theme_style', 'tensneon')
        localStorage.setItem('tens_whats_new_seen', '999.0.0')
      })
      const notice = page.getByRole('dialog', { name: 'Web version', exact: true })
      const dismissNotice = async () => {
        await expect(notice).toBeVisible()
        await expect(notice).toHaveAccessibleDescription('This web version is for exploration and testing only. It may be discontinued after the official App Store and Google Play launch. Your progress may not transfer to the official apps.')
        const next = notice.getByRole('button', { name: 'Continue', exact: true })
        await expect(next).toBeFocused()
        await next.click()
        await expect(notice).toHaveCount(0)
      }
      await page.goto(origin + lane.page)
      await expect(page.getByRole('dialog', { name: 'One bit left' })).toHaveCount(0)
      await dismissNotice()
      const prologue = page.getByRole('dialog', { name: 'One bit left' })
      await expect(prologue).toBeVisible()
      await prologue.getByRole('button', { name: 'Start', exact: true }).click()
      const ping = page.getByRole('button', { name: 'ping to generate a bit' })
      await expect(ping).toBeVisible()
      await ping.click()
      const savedPings = () => page.evaluate(() => JSON.parse(localStorage.getItem('tens_game_state'))?.achievements?.counters?.pings)
      await expect.poll(savedPings, { timeout: 10000 }).toBe(1)
      await page.reload()
      await dismissNotice()
      await expect(prologue).toHaveCount(0)
      await expect(ping).toBeVisible()
      await expect.poll(savedPings).toBe(1)
      const settings = page.getByRole('button', { name: 'open settings', exact: true })
      await expect(settings).toBeVisible()
      await settings.click()
      const style = page.getByRole('button', { name: 'Style settings', exact: true })
      await expect(style).toBeVisible()
      await style.click()
      const styles = page.getByRole('group', { name: 'theme style', exact: true })
      await expect(styles.getByRole('button')).toHaveCount(3)
      await expect(styles.getByRole('button', { name: 'use Tens style', exact: true })).toHaveAttribute('aria-pressed', 'true')
      await expect(page.getByRole('button', { name: /(?:Tens Labs|Supporter|Dev Mode) settings/i })).toHaveCount(0)
      await expect(page.getByRole('button', { name: 'Restore purchases', exact: true })).toHaveCount(0)
      await expect(page.getByRole('button', { name: /^(?:Cloud backup|iCloud backup|Account) settings$/i })).toHaveCount(0)
      await expect(page.getByRole('button', { name: /^(?:Sign in|Create account)$/i })).toHaveCount(0)
      await expect(page.getByRole('button', { name: 'open dev mode', exact: true })).toHaveCount(0)
      assert.equal(await page.evaluate(() => localStorage.getItem('tens_theme_style')), 'tensneon')
      const contrast = styles.getByRole('button', { name: 'use High Contrast style', exact: true })
      await expect(contrast).toBeVisible()
      await contrast.click()
      await expect(notice).toHaveCount(0)
      await expect(contrast).toHaveAttribute('aria-pressed', 'true')
      await page.evaluate(() => navigator.serviceWorker.ready)
      await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller))
      await context.setOffline(true)
      await page.reload()
      await dismissNotice()
      await expect(settings).toBeVisible()
      await settings.click()
      if (!await styles.isVisible()) await style.click()
      await expect(contrast).toHaveAttribute('aria-pressed', 'true')
      await context.setOffline(false)
      assert.equal(await savedPings(), 1, 'real game progress survives offline reload')
      assert.deepEqual(external, [], 'production web game does not contact external services')
      console.log(`${lane.name}: actual built Production manifest, fresh visible Ping, local saves, launch notice on fresh/online/offline launches, Settings, no external requests and offline reload verified`)
    } finally {
      await context.close()
      await new Promise(resolve => server.close(resolve))
    }
  }
} finally {
  if (browser) await browser.close()
  await rm(scratch, { recursive: true, force: true })
}
