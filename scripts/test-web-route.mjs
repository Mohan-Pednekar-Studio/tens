// Three real production builds at the same origin. Run with node scripts/test-web-route.mjs.
// PW_CHROMIUM_PATH can point at an existing Chromium instead of Playwright's installed browser.
import assert from 'node:assert/strict'
import { runInNewContext } from 'node:vm'
import { createServer } from 'node:http'
import { mkdtemp, readFile, readdir, rm, stat } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium, expect } from '@playwright/test'
import { build } from 'vite'
import { SEEDS } from './large-screen-mockups/manifest.mjs'
import { createViteConfig } from '../viteConfigFactory.js'

const root = fileURLToPath(new URL('../', import.meta.url))
const scratch = await mkdtemp(path.join(tmpdir(), 'tens-web-route-'))
const legacy = path.join(scratch, 'legacy')
const oldWeb = path.join(scratch, 'old-web')
const current = path.join(scratch, 'current')
const runBuild = (outDir, legacyRootFixture = false, legacyWebFixture = false) => build({
  configFile: false,
  root,
  ...createViteConfig({ capacitor: false, env: { CF_PAGES: '1' }, legacyRootFixture, legacyWebFixture }),
  build: { emptyOutDir: true, outDir },
  logLevel: 'error',
})

const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.webmanifest': 'application/manifest+json' }
const isFile = async file => { try { return (await stat(file)).isFile() } catch { return false } }
let live = legacy
let redirects = new Map()
let browser
const artifactOnly = process.argv.includes('--artifact-only')
const server = createServer(async (request, response) => {
  try {
    const { pathname, search } = new URL(request.url, 'http://127.0.0.1')
    const redirect = redirects.get(pathname)
    if (live === current && redirect && redirect.status !== 200) {
      response.writeHead(redirect.status, { Location: redirect.target + search }).end()
      return
    }
    const base = path.join(live, live === current && redirect?.status === 200 ? redirect.target : pathname)
    for (const file of [base, path.join(base, 'index.html'), `${base}.html`]) {
      if (!await isFile(file)) continue
      response.writeHead(200, { 'Content-Type': mime[path.extname(file)] ?? 'application/octet-stream', 'Cache-Control': 'no-store' })
      response.end(request.method === 'HEAD' ? undefined : await readFile(file))
      return
    }
    response.writeHead(404).end('Not found')
  } catch {
    response.writeHead(500).end()
  }
})

try {
  if (!artifactOnly) {
    await runBuild(legacy, true)
    await runBuild(oldWeb, false, true)
  }
  await runBuild(current)
  redirects = new Map((await readFile(path.join(current, '_redirects'), 'utf8')).split('\n')
    .filter(line => line.startsWith('/')).map(line => {
      const [source, target, status] = line.trim().split(/\s+/)
      return [source, { target, status: Number(status) }]
    }))
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  const origin = `http://127.0.0.1:${server.address().port}`
  live = current
  const manifest = JSON.parse(await readFile(path.join(current, 'manifest.webmanifest'), 'utf8'))
  assert.equal(manifest.id, '/')
  assert.equal(manifest.start_url, '/play/')
  assert.equal(manifest.scope, '/play/')
  assert.deepEqual(manifest, JSON.parse(await readFile(path.join(current, 'play/manifest.webmanifest'), 'utf8')))
  assert.deepEqual(manifest, JSON.parse(await readFile(path.join(current, 'web/manifest.webmanifest'), 'utf8')))
  assert.deepEqual(await readFile(path.join(current, 'web/release-features.json')), await readFile(path.join(current, 'play/release-features.json')))
  assert.equal(await isFile(path.join(current, 'web/registerSW.js')), false)
  assert.deepEqual((await readdir(path.join(current, 'web'))).sort(), ['index.html', 'manifest.webmanifest', 'release-features.json', 'sw.js'])
  for (const { src } of manifest.icons) assert.equal(await isFile(path.join(current, src)), true)

  const landing = await readFile(path.join(current, 'index.html'), 'utf8')
  const info = await readFile(path.join(current, 'web/index.html'), 'utf8')
  const game = await readFile(path.join(current, 'play/index.html'), 'utf8')
  assert.match(landing, /class="primary" href="\/play\/"/)
  assert.match(landing, /data-tens-app-store-status> · Coming soon/)
  assert.doesNotMatch(landing, /id="root"/)
  assert.match(info, /TENS in your browser/)
  assert.match(info, /Install the web app \(PWA\)/)
  assert.match(info, /href="\/play\/" data-play-entry/)
  assert.doesNotMatch(info, /id="root"|registerSW/)
  assert.match(game, /id="root"/)
  assert.match(game, /https:\/\/tens\.mohanpednekar\.com\/play\//)
  // Verify emitted JS/CSS paths are physically present and the precache is under
  // the playable scope, rather than merely inspecting the source Vite options.
  for (const [, asset] of game.matchAll(/(?:src|href)="(\/play\/assets\/[^"]+)"/g))
    assert.equal(await isFile(path.join(current, asset)), true)
  assert.match(game, /\/play\/assets\//)
  for (const [route, title] of [['ios', 'TENS for iPhone and iPad'], ['android', 'TENS for Android'], ['watch', 'TENS for Apple Watch']]) {
    const page = await readFile(path.join(current, route, 'index.html'), 'utf8')
    assert.ok(page.includes('<title>' + title + '</title>'))
    assert.ok(landing.includes('href="/' + route + '/"'))
    assert.doesNotMatch(page, /id="root"/)
  }
  assert.match(await readFile(path.join(current, 'watch/index.html'), 'utf8'), /not currently available to public testers/)
  const gameWorker = await readFile(path.join(current, 'play/sw.js'), 'utf8')
  assert.match(gameWorker, /precacheAndRoute/)
  assert.match(gameWorker, /index\.html/)
  assert.match(gameWorker, /\^\\\/play/)
  assert.doesNotMatch(await readFile(path.join(current, 'web/sw.js'), 'utf8'), /precacheAndRoute/)
  assert.doesNotMatch(await readFile(path.join(current, 'sw.js'), 'utf8'), /precacheAndRoute/)
  const alias = await fetch(origin + '/web?legacy=1')
  assert.equal(alias.status, 200)
  assert.match(await alias.text(), /TENS in your browser/)
  const slashless = await fetch(origin + '/play', { redirect: 'manual' })
  assert.equal(slashless.status, 302)
  assert.equal(slashless.headers.get('location'), '/play/')
  // Execute only the emitted deterministic entry script in a mock document.
  // This is static entry contract evidence, not browser/standalone/SW runtime evidence.
  const bridge = await readFile(path.join(current, 'legacy-install.js'), 'utf8')
  for (const standalone of [false, true]) {
    const link = { href: '/play/' }, navigations = []
    runInNewContext(bridge, {
      navigator: { standalone },
      matchMedia: () => ({ matches: false }),
      document: { querySelector: () => link },
      location: { search: '?from=old', hash: '#entry', replace: value => navigations.push(value) },
    })
    assert.deepEqual(navigations, standalone ? ['/play/?from=old#entry'] : [])
    if (!standalone) assert.equal(link.href, '/play/?from=old#entry')
  }
  console.log('Generated Cloudflare artifacts: root landing, browser/PWA info, sole play app, metadata aliases, asset and entry contracts verified.')
  if (!artifactOnly) {
    live = legacy
    browser = await chromium.launch(process.env.PW_CHROMIUM_PATH ? { executablePath: process.env.PW_CHROMIUM_PATH } : {})
    const context = await browser.newContext()
    // Real mid-game schema fixture: resources, built tiers, 1 prior Purge, 12 PP. Only seed
    // once, on the old location. Subsequent navigations read whatever the game saved.
    const page = await context.newPage()
    await page.addInitScript(state => {
      if (localStorage.getItem('web-migration-fixture-used')) return
      localStorage.setItem('web-migration-fixture-used', '1')
      localStorage.setItem('tens_game_state', JSON.stringify(state))
      localStorage.setItem('tens_last_save_timestamp', String(Date.now()))
      localStorage.setItem('tens_whats_new_seen', '999.0.0')
    }, SEEDS.s3())
    const expectGame = async p => {
      const notice = p.getByRole('dialog', { name: 'Web version', exact: true })
      await expect(notice).toBeVisible()
      await notice.getByRole('button', { name: 'Continue', exact: true }).click()
      await expect(notice).toHaveCount(0)
      await expect(p.getByRole('navigation', { name: 'main navigation' })).toBeVisible()
      assert.equal(await p.evaluate(() => JSON.parse(localStorage.getItem('tens_game_state')).purge.count), 1)
      assert.equal(await p.evaluate(() => JSON.parse(localStorage.getItem('tens_game_state')).purge.points), 12)
    }
    await page.goto(origin)
    await expectGame(page)
    await page.evaluate(() => navigator.serviceWorker.ready)
    await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller))

    // The old installed app already has offline play; then publish the new site on its same origin.
    await context.setOffline(true)
    await page.reload()
    await expectGame(page)
    await context.setOffline(false)
    live = oldWeb
    const updateWorker = (p, scope) => p.evaluate(async scope => {
      const registration = await navigator.serviceWorker.getRegistration(scope)
      const changed = new Promise((resolve, reject) => {
        const timeout = setTimeout(() => reject(new Error('Old worker did not change controller')), 10000)
        navigator.serviceWorker.addEventListener('controllerchange', () => {
          clearTimeout(timeout)
          resolve()
        }, { once: true })
      })
      await registration.update()
      await changed
    }, scope)
    await updateWorker(page, '/')
    await page.reload()
    const prior = await context.newPage()
    await prior.addInitScript(() => Object.defineProperty(navigator, 'standalone', { get: () => true }))
    await prior.goto(origin + '/web/')
    await expectGame(prior)
    await prior.evaluate(() => navigator.serviceWorker.ready)
    await prior.waitForFunction(() => navigator.serviceWorker.controller?.scriptURL.endsWith('/web/sw.js'))
    await context.setOffline(true)
    await prior.reload()
    await expectGame(prior)
    await context.setOffline(false)
    live = current
    // Wait for the real old nested Workbox registration to adopt the compatibility script.
    await updateWorker(prior, '/web/')
    await prior.goto(origin + '/web/?old=1#prior')
    await expect(prior).toHaveURL(origin + '/play/?old=1#prior')
    await expectGame(prior)
    await prior.waitForFunction(() => navigator.serviceWorker.controller?.scriptURL.endsWith('/play/sw.js'))

    // The existing root bridge may already have auto-updated while /play/ was
    // opened above. Don't demand a second controllerchange event if no new
    // worker is pending; the final offline root navigation proves its behavior.
    await page.evaluate(async () => {
      const registration = await navigator.serviceWorker.getRegistration('/')
      await registration.update()
      const pending = registration.installing ?? registration.waiting
      if (pending && pending.state !== 'activated') {
        await new Promise((resolve, reject) => {
          const timeout = setTimeout(() => reject(new Error('Root compatibility worker did not activate')), 10000)
          const check = () => {
            if (pending.state === 'activated') { clearTimeout(timeout); resolve() }
            if (pending.state === 'redundant') { clearTimeout(timeout); reject(new Error('Root compatibility worker was discarded')) }
          }
          pending.addEventListener('statechange', check)
          check()
        })
      }
    })
    await page.reload()
    await expect(page.getByRole('link', { name: 'Play on the web', exact: true })).toHaveAttribute('href', '/play/')
    await expect(page.locator('#root')).toHaveCount(0)
    await expect(page.locator('#official-trailers')).toBeVisible()
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', 'https://tens.mohanpednekar.com/')

    // Mimic an old iOS home screen shortcut retaining /. It forwards only when standalone.
    const installed = await context.newPage()
    await installed.addInitScript(() => Object.defineProperty(navigator, 'standalone', { get: () => true }))
    await installed.goto(`${origin}/?legacy=1#entry`)
    await expect(installed).toHaveURL(`${origin}/play/?legacy=1#entry`)
    await expectGame(installed)
    const legacyEntry = await context.request.get(`${origin}/tens`)
    assert.equal(legacyEntry.url(), `${origin}/play/`)
    assert.equal((await context.request.get(origin + '/play')).url(), origin + '/play/')
    const information = await context.newPage()
    for (const entry of ['/web', '/web/', '/web/index.html']) {
      await information.goto(origin + entry + '?from=old#entry')
      await expect(information.getByRole('heading', { name: 'TENS in your browser' })).toBeVisible()
      await expect(information.getByRole('heading', { name: 'Install the web app (PWA)' })).toBeVisible()
      await expect(information.locator('#root')).toHaveCount(0)
      const play = information.getByRole('link', { name: 'Play on the web', exact: true })
      await expect(play).toHaveAttribute('href', '/play/?from=old#entry')
      await play.click()
      await expect(information).toHaveURL(origin + '/play/?from=old#entry')
      await expectGame(information)
      await installed.goto(origin + entry + '?from=old#entry')
      await expect(installed).toHaveURL(origin + '/play/?from=old#entry')
      await expectGame(installed)
    }
    for (const [route, title] of [['/ios/', 'TENS for iPhone and iPad'], ['/android/', 'TENS for Android'], ['/watch/', 'TENS for Apple Watch']]) {
      const result = await context.request.get(origin + route)
      assert.equal(result.status(), 200)
      assert.ok((await result.text()).includes('<title>' + title + '</title>'))
    }
    for (const route of ['/beta', '/privacy', '/terms', '/support']) {
      const result = await context.request.get(`${origin}${route}`)
      assert.equal(result.status(), 200)
      const body = await result.text()
      assert.doesNotMatch(body, /id="root"/)
      if (/Play (?:Tens|on the web)</.test(body)) assert.match(body, /href="(?:https:\/\/tens\.mohanpednekar\.com)?\/play\/"(?=>Play)/)
    }
    const fresh = await browser.newContext()
    const first = await fresh.newPage()
    await first.goto(origin + '/web/')
    await expect(first.getByRole('heading', { name: 'TENS in your browser' })).toBeVisible()
    assert.deepEqual(await first.evaluate(async () => (await navigator.serviceWorker.getRegistrations()).map(r => r.scope)), [])
    await first.getByRole('link', { name: 'Play on the web', exact: true }).click()
    await expect(first).toHaveURL(origin + '/play/')
    await expect(first.getByRole('dialog', { name: 'Web version' })).toBeVisible()
    await first.evaluate(() => navigator.serviceWorker.ready)
    await first.waitForFunction(() => navigator.serviceWorker.controller?.scriptURL.endsWith('/play/sw.js'))
    assert.deepEqual(await first.evaluate(async () => (await navigator.serviceWorker.getRegistrations()).map(r => new URL(r.scope).pathname)), ['/play/'])
    await fresh.close()
    await installed.waitForFunction(() => navigator.serviceWorker.controller?.scriptURL.endsWith('/play/sw.js'))
    await context.setOffline(true)
    await installed.reload()
    await expectGame(installed)
    // The compatibility worker only supplies a small offline entry for the old launch URL.
    await installed.goto(origin)
    await expect(installed).toHaveURL(`${origin}/play/`)
    await expectGame(installed)
    await prior.goto(origin + '/web/?offline=1#entry')
    await expect(prior).toHaveURL(origin + '/play/?offline=1#entry')
    await expectGame(prior)
    console.log('Old root and /web/ cached PWAs → landing and standalone /play/ → offline reload, old URL and shortcut: save preserved.')
  }
} finally {
  if (browser) await browser.close()
  if (server.listening) await new Promise(resolve => server.close(resolve))
  await rm(scratch, { force: true, recursive: true })
}
