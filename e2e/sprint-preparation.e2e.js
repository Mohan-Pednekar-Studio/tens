import { expect, test, openSprints, dismissStartupAchievementToasts } from './player-test.js'
import { generateDailyChallenge, getPeriodId } from '../src/game/dailyChallenges.js'
import { GUIDE_CATALOG, GUIDE_DEFINITIONS, getGuideVersionMark } from '../src/game/guides.js'
import { SEEDS } from '../scripts/large-screen-mockups/manifest.mjs'

const now = Date.UTC(2027, 0, 2, 12)
const expected = id => generateDailyChallenge(getPeriodId(id, now), id)

for (const wide of [false, true]) {
  test(`cold and warm real Sprint preparation on ${wide ? 'wide iPad' : 'phone'}`, async ({ page }) => {
    // The progression fixture merely makes Sprints normally reachable; no
    // generated definition, run, starting game or worker response is injected.
    await page.setViewportSize(wide ? { width: 1133, height: 744 } : { width: 390, height: 844 })
    await page.clock.setFixedTime(now)
    const state = SEEDS.s3()
    state.guides = { catalog: GUIDE_CATALOG, seen: Object.fromEntries(GUIDE_DEFINITIONS.map(guide => [guide.id, getGuideVersionMark(guide)])) }
    await page.addInitScript(snapshot => {
      localStorage.setItem('tens_game_state', JSON.stringify(snapshot))
    }, state)
    await page.goto('')
    await dismissStartupAchievementToasts(page)
    const worker = page.waitForEvent('worker', { predicate: worker => worker.url().includes('dailyChallenges'), timeout: 20000 })
    await openSprints(page)
    await worker // the actual bundled module worker, never stubbed
    const scope = name => page.getByRole(wide ? 'complementary' : 'dialog', { name: name + ' Sprint', exact: true })
    const open = id => page.getByRole('button', { name: 'open sprint ' + id, exact: true }).click()
    const close = name => scope(name).getByRole('button', { name: 'Close Sprint details' }).click()
    if (!wide) await open('10m')
    await expect(scope('Daily')).toBeVisible()
    // Switching while the real worker is running is a normal player action;
    // only an exact ready definition can expose its Start button.
    if (!wide) await close('Daily')
    await open('1h')
    const weekly = scope('Weekly')
    await expect(weekly).toBeVisible()
    await expect(weekly.getByText(expected('1h').objective.label, { exact: true })).toBeVisible({ timeout: 20000 })
    await expect(weekly.getByRole('button', { name: 'start sprint 1h' })).toBeEnabled()
    await expect(page.getByLabel('sprint run 1h', { exact: true })).toHaveCount(0)
    if (!wide) await close('Weekly')
    await open('10m')
    await expect(scope('Daily').getByText(expected('10m').objective.label, { exact: true })).toBeVisible({ timeout: 20000 })
    if (!wide) await close('Daily')
    await open('1h')
    await expect(scope('Weekly').getByText(expected('1h').objective.label, { exact: true })).toBeVisible()
    await scope('Weekly').getByRole('button', { name: 'start sprint 1h' }).click()
    await expect(page.getByRole('button', { name: 'Sprint progress and controls' })).toBeVisible()
    await expect(page.getByLabel('sprint run 1h', { exact: true })).toBeVisible()
  })
}
