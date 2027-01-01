import { expect, test, openSystemsPage } from './player-test.js'
import { startDailyRun } from '../src/game/dailyChallenges.js'
import { activateComputeBoost, detectAchievements, grantComputeEntity, queueIntroCapacityUpgrade } from '../src/game/engine.js'
import { SEEDS } from '../scripts/large-screen-mockups/manifest.mjs'
import { GUIDE_CATALOG, GUIDE_DEFINITIONS, getGuideVersionMark } from '../src/game/guides.js'

test.use({ hasTouch: true })

// The fixture uses the existing progression seed, actual boost grant and engine activation;
// all navigation in the player-visible app uses ordinary accessible controls.
for (const [width, height] of [[320, 568], [430, 932], [1024, 768]]) {
  for (const colorScheme of ['dark', 'light']) {
    test(`contextual Power opens the real page at ${width}px ${colorScheme}`, async ({ page }, testInfo) => {
      await page.setViewportSize({ width, height })
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' })
      let state = SEEDS.s3()
      state.intro.computeMergePageUnlocked = true
      state = activateComputeBoost('sustain', 1)(grantComputeEntity(1)(state))
      state = detectAchievements(state)
      state.guides = { catalog: GUIDE_CATALOG, seen: Object.fromEntries(GUIDE_DEFINITIONS.map(g => [g.id, getGuideVersionMark(g)])) }
      await page.addInitScript(state => {
        localStorage.setItem('tens_game_state', JSON.stringify(state))
        localStorage.setItem('tens_whats_new_seen', '999.0.0')
        localStorage.setItem('tens_last_save_timestamp', String(Date.now()))
      }, state)
      await page.goto('')
      const nav = page.getByRole('navigation', { name: 'main navigation' })
      const accessory = nav.getByRole('button', { name: /^Power Boost, .* left, open Power$/ })
      await expect(accessory).toHaveCount(0)
      await nav.getByRole('button', { name: 'open progress', exact: true }).click()
      await expect(accessory).toBeInViewport()
      const bounds = await accessory.boundingBox()
      expect(bounds.height).toBeGreaterThanOrEqual(44)
      expect(bounds.x).toBeGreaterThanOrEqual(0)
      expect(bounds.x + bounds.width).toBeLessThanOrEqual(width + 1)
      await page.screenshot({ path: testInfo.outputPath('navigation-accessory.png'), animations: 'disabled' })
      if (width === 320) await accessory.press('Enter')
      else if (width === 430) await accessory.tap()
      else await accessory.click()
      await expect(page.getByRole('heading', { name: 'Power', exact: true, level: 1 })).toBeVisible()
      await expect(accessory).toHaveCount(0)
    })
  }
}


test('an active Sprint accessory opens the existing timed run without replaying or claiming', async ({ page }) => {
  await page.setViewportSize({ width: 430, height: 932 })
  const seed = SEEDS.s3()
  const state = detectAchievements(startDailyRun('10m', Date.now())(seed))
  const startedAt = state.daily.runs['10m'].startedAt
  state.guides = { catalog: GUIDE_CATALOG, seen: Object.fromEntries(GUIDE_DEFINITIONS.map(g => [g.id, getGuideVersionMark(g)])) }
  await page.addInitScript(state => {
    localStorage.setItem('tens_game_state', JSON.stringify(state))
    localStorage.setItem('tens_whats_new_seen', '999.0.0')
    localStorage.setItem('tens_last_save_timestamp', String(Date.now()))
  }, state)
  await page.goto('')
  const accessory = page.getByRole('button', { name: /^Daily Sprint, .* left, open Sprint$/ })
  await expect(accessory).toBeVisible()
  await accessory.tap()
  await expect(page.getByLabel('sprint run 10m')).toBeVisible()
  await expect(accessory).toHaveCount(0)
  await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem('tens_game_state')).daily.runs['10m'].startedAt)).toBe(startedAt)
})

test('a real background Data Stream upgrade opens Foundry without restarting the upgrade', async ({ page }) => {
  await page.setViewportSize({ width: 430, height: 932 })
  // Freeze the ordinary gameplay clock: the progressed seed has fast automatic
  // production, so live wall time could complete and autoqueue another upgrade.
  // The navigation itself must not alter the actual running upgrade.
  const now = Date.now()
  await page.clock.install({ time: now })
  await page.clock.pauseAt(now + 1000)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const state = detectAchievements(queueIntroCapacityUpgrade(SEEDS.s3()))
  expect(state.intro.capacityUpgradeQueued).toBe(true)
  state.guides = { catalog: GUIDE_CATALOG, seen: Object.fromEntries(GUIDE_DEFINITIONS.map(g => [g.id, getGuideVersionMark(g)])) }
  await page.addInitScript(state => {
    localStorage.setItem('tens_game_state', JSON.stringify(state))
    localStorage.setItem('tens_whats_new_seen', '999.0.0')
    localStorage.setItem('tens_last_save_timestamp', String(Date.now()))
  }, state)
  await page.goto('')
  const nav = page.getByRole('navigation', { name: 'main navigation' })
  // Capture the actual hydrated player's visible upgrade, not the raw legacy
  // fixture capacity (normalization can legitimately upgrade it on load).
  await openSystemsPage(page, 'Byte Foundry', 'open byte foundry')
  const tile = page.getByRole('region', { name: 'upgrade capacity', exact: true })
  await expect(tile).toBeVisible()
  const upgradeText = await tile.innerText()
  const cue = nav.getByRole('button', { name: /Capacity upgrade, \d+%, open Foundry/ })
  await expect(cue).toHaveCount(0)
  await nav.getByRole('button', { name: 'open progress', exact: true }).click()
  await expect(cue).toBeInViewport()
  const percent = (await cue.getAttribute('aria-label')).match(/(\d+%)/)[1]
  await cue.tap()
  await expect(page.getByRole('heading', { name: 'Byte Foundry', level: 1 })).toBeVisible()
  await expect(cue).toHaveCount(0)
  await expect(tile).toBeVisible()
  await expect(tile.getByText(percent, { exact: true })).toBeVisible()
  // The actual visible capacity transition, progress, and timing must be
  // identical to the direct route while the gameplay clock is frozen.
  await expect(tile).toHaveText(upgradeText, { useInnerText: true })
  await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem('tens_game_state')).intro.capacityUpgradeQueued)).toBe(true)
})
