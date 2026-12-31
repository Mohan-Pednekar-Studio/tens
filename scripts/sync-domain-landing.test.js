import { afterEach, expect, test } from 'vitest'
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { tmpdir } from 'node:os'
import { syncLanding } from './sync-domain-landing.mjs'

const revision = '9'.repeat(40)
const workdirs = []
afterEach(async () => {
  await Promise.all(workdirs.splice(0).map(path => rm(path, { recursive: true, force: true })))
})

const source = async extra => {
  const dir = await mkdtemp(resolve(tmpdir(), 'tens-landing-'))
  workdirs.push(dir)
  const sourcePublic = resolve(dir, 'source')
  const project = resolve(sourcePublic, 'projects/tens')
  const output = resolve(dir, 'output')
  await mkdir(project, { recursive: true })
  await Promise.all([
    writeFile(resolve(sourcePublic, 'style.css'), ':root {}'),
    ...['project-media.css', 'trailer-gallery.css', 'video-reels.js', 'screenshot-gallery.css', 'screenshot-gallery.js']
      .map(file => writeFile(resolve(project, file), '/* project asset */')),
    writeFile(resolve(project, 'index.html'), `<!doctype html>
<head>
<title>TENS | Mohan Pednekar</title>
<link rel="canonical" href="https://www.mohanpednekar.com/projects/tens/">
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/style.css?v=source">
<link href="./project-media.css?v=old"><link href="./trailer-gallery.css?v=old"><link href="./screenshot-gallery.css?v=old">
<script src="./video-reels.js?v=old"></script><script src="./screenshot-gallery.js"></script>
</head><body>
  <header>original nav</header>
  <main>
    <a class="primary" href="https://tens.mohanpednekar.com/web/">Play on the web</a>
    <a class="button" href="https://tens.mohanpednekar.com/ios/">iPhone and iPad beta</a>
    <p><a href="https://tens.mohanpednekar.com/">Play on the web</a> · <a href="#teasers">Teasers</a></p>
    <p><a href="https://tens.mohanpednekar.com/web/">The playable game</a></p>
    <section id="about-tens"></section>
    <section id="screenshots"><img src="./screenshots/factory.webp"></section>
    <section id="official-trailers"><video poster="./official-trailer-poster.jpg?v=2"><source src="./official-trailer.mp4?v=3"></video></section>
    <section id="teasers"><video poster="./bigger-than-before-poster.jpg?v=3"><source src="./bigger-than-before.mp4?v=3"></video></section>
    <section id="trailers"></section><section id="install"></section><dialog id="reel-player"></dialog>
    ${extra ?? ''}
  </main>
  <footer>original footer</footer>
</body>`),
  ])
  return { sourcePublic, output, revision }
}

test('copies versioned site code and keeps live portfolio media, while routing Play and platform links locally', async () => {
  const options = await source()
  await syncLanding(options)
  const page = await readFile(resolve(options.output, 'index.html'), 'utf8')
  expect(page).toContain(revision)
  expect(page).toMatch(/href="\/landing\/style\.css\?v=[a-f0-9]{12}"/)
  expect(page).toContain('class="primary" href="/play/"')
  expect(page).toContain('class="button" href="/ios/"')
  expect(page).toContain('<link rel="canonical" href="https://tens.mohanpednekar.com/">')
  expect(page).toContain('https://www.mohanpednekar.com/projects/tens/official-trailer.mp4?v=3')
  expect(page).toContain('href="/android/"')
  expect(page).toContain('https://www.mohanpednekar.com/projects/tens/bigger-than-before.mp4?v=3')
  expect(page).toContain('https://www.mohanpednekar.com/projects/tens/screenshots/factory.webp')
  expect(page).not.toContain('manifest.webmanifest')
  expect(page).not.toContain('href="#funding"')
  const ios = await readFile(resolve(options.output, 'ios/index.html'), 'utf8')
  expect(ios).toContain('https://testflight.apple.com/join/RM1fENyg')
  expect(ios).toContain('href="/beta"')
  expect(ios).toContain('https://apps.apple.com/app/id6841083265">App Store · Coming soon')
  const android = await readFile(resolve(options.output, 'android/index.html'), 'utf8')
  expect(android).toContain('class="primary" href="/play/"')
  expect(android).not.toContain('play.google.com')
  expect(android).toContain('not yet available on Google Play')
  const watch = await readFile(resolve(options.output, 'watch/index.html'), 'utf8')
  expect(watch).toContain('not currently available to public testers or through the App Store')
  expect(watch).toContain('href="/ios/"')
  expect(watch).not.toContain('testflight.apple.com/join/')
  for (const platform of ['web', 'ios', 'android', 'watch']) expect(page).toContain(`href="/${platform}/"`)
})

test('links the footer to the funding section only when the source has one', async () => {
  const options = await source('<section class="project-section" id="funding" aria-labelledby="funding-title"><h2 id="funding-title">Support TENS</h2></section>')
  await syncLanding(options)
  const page = await readFile(resolve(options.output, 'index.html'), 'utf8')
  expect(page).toContain('<a href="#funding">Support TENS</a><a href="/privacy">')
  expect(page).toContain('<section class="section project-section" id="funding"')
})

test('fails closed if the source adds an unsupported relative dependency', async () => {
  const options = await source('<iframe src="./new-widget.html"></iframe>')
  await expect(syncLanding(options)).rejects.toThrow('Unhandled relative project dependency: ./new-widget.html')
  await expect(readFile(resolve(options.output, 'index.html'))).rejects.toThrow()
})

test('copies the real Factory hero and rewrites the dedicated-domain trailer media', async () => {
  const options = await source(`<section id="community"></section><section id="development"><h2>How TENS was built</h2></section><figure class="tens-hero-game"><img src="./screenshots/ipad-mini-factory-v059.webp"></figure><video poster="https://tens.mohanpednekar.com/trailer-2-poster.jpg"><source src="https://tens.mohanpednekar.com/trailer-2.mp4" type="video/mp4"></video>`)
  const relative = 'screenshots/ipad-mini-factory-v059.webp'
  const hero = Buffer.from('factory screenshot fixture')
  const dir = resolve(options.sourcePublic, 'projects/tens/screenshots')
  await mkdir(dir)
  await writeFile(resolve(options.sourcePublic, 'projects/tens', relative), hero)
  await syncLanding(options)
  expect(await readFile(resolve(options.output, relative))).toEqual(hero)
  const page = await readFile(resolve(options.output, 'index.html'), 'utf8')
  expect(page).toContain(`src="/${relative}"`)
  expect(page).toContain('poster="/trailer-2-poster.jpg"')
  expect(page).toContain('src="https://media.mohanpednekar.com/tens/trailer-2.mp4"')
  expect(page).toContain('href="#development"')
  expect(page.match(/aria-label="Main navigation"/g)).toHaveLength(1)
  expect(page.match(/href="\/android\/"/g)).toHaveLength(1)
})

 test('syncs the portfolio carousel and responsive hero while retaining CDN video URLs', async () => {
  const options = await source('<script src="./carousel.js?v=1"></script><a href="./premiere-trailers.html">Premiere trailers</a><img src="./screenshots/factory.webp" srcset="./screenshots/factory-800.webp 800w, ./screenshots/factory-1400.webp 1400w"><video><source src="https://media.mohanpednekar.com/tens/trailer-2.mp4" type="video/mp4"></video>')
  await writeFile(resolve(options.sourcePublic, 'projects/tens/carousel.js'), '/* carousel */')
  await syncLanding(options)
  const page = await readFile(resolve(options.output, 'index.html'), 'utf8')
  expect(page).toMatch(/src="\/landing\/carousel\.js\?v=[a-f0-9]{12}"/)
  expect(page).toContain('srcset="https://www.mohanpednekar.com/projects/tens/screenshots/factory-800.webp 800w, https://www.mohanpednekar.com/projects/tens/screenshots/factory-1400.webp 1400w"')
  expect(page).toContain('https://media.mohanpednekar.com/tens/trailer-2.mp4')
  expect(page).toContain('https://www.mohanpednekar.com/projects/tens/premiere-trailers.html')
})


test('preserves portfolio-local project, games and community link destinations on the TENS domain', async () => {
  const options = await source('<a href="/projects/sutark/">Explore SuTark</a><a href="/games/#player-promise">Games</a><a href="/community/">Community</a><a href="/web/">Play</a>')
  await syncLanding(options)
  const page = await readFile(resolve(options.output, 'index.html'), 'utf8')
  expect(page).toContain('href="https://www.mohanpednekar.com/projects/sutark/"')
  expect(page).toContain('href="https://www.mohanpednekar.com/games/#player-promise"')
  expect(page).toContain('href="https://www.mohanpednekar.com/community/"')
  expect(page).not.toContain('href="/projects/sutark/"')
  expect(page).toContain('href="/play/"')
})

test('generates the static browser and PWA information route with a canonical playable CTA', async () => {
  const options = await source()
  await syncLanding(options)
  const web = await readFile(resolve(options.output, 'web/index.html'), 'utf8')
  expect(web).toContain('<title>TENS in your browser</title>')
  expect(web).toContain('href="https://tens.mohanpednekar.com/web/"')
  expect(web).toContain('href="/play/" data-play-entry')
  expect(web).toContain('Install the web app (PWA)')
  expect(web).toContain('Your progress may not transfer to the official apps.')
  expect(web).not.toContain('id="root"')
})
