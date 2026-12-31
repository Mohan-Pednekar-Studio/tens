import { createHash } from 'node:crypto'
import { readFile, mkdir, writeFile, copyFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const portfolio = 'https://www.mohanpednekar.com'
const projectPath = '/projects/tens/'
const project = portfolio + projectPath
const fixedFiles = ['style.css', 'project-media.css', 'trailer-gallery.css', 'video-reels.js', 'screenshot-gallery.css', 'screenshot-gallery.js']
const version = contents => createHash('sha256').update(contents).digest('hex').slice(0, 12)

const platformPages = {
  web: {
    title: 'TENS in your browser',
    status: 'Web version · Free to explore',
    summary: 'Play TENS directly in your browser, or add the web app to your home screen.',
    action: '<a class="primary" href="/play/" data-play-entry>Play on the web</a>',
    details: `<div class="web-guide"><h2>Browser play</h2>
      <p>No install needed. Open the game on this site and keep playing in the same browser. Progress is stored on this device; clearing site data, using another browser or private browsing may lose it.</p>
      <h2>Install the web app (PWA)</h2>
      <p>First open the playable game online. On iPhone or iPad in Safari, use Share → Add to Home Screen and enable Open as Web App if offered. In Chrome or other supported browsers, choose Install app or Add to Home screen if available.</p>
      <p>Once the game has loaded and its offline cache is ready, the installed web app can work offline. Installation and offline support vary by browser; reopening online may be needed after an update. The browser and installed web app share progress when they use the same browser storage.</p>
      <h2>Before you play</h2>
      <p>This web version is for exploration and testing only. It may be discontinued after the official App Store and Google Play launch. Your progress may not transfer to the official apps.</p></div>`,
  },
  ios: {
    title: 'TENS for iPhone and iPad',
    status: 'Public beta · TestFlight',
    summary: 'Join the public beta and play the native iPhone or iPad app through Apple TestFlight.',
    action: '<a class="primary" href="https://testflight.apple.com/join/RM1fENyg">Join the TestFlight beta</a><a class="button" href="https://apps.apple.com/app/id6841083265">App Store · Coming soon</a>',
    details: '<p>On your iPhone or iPad, install <a href="https://apps.apple.com/app/testflight/id899247664">Apple TestFlight</a>, then open the beta invitation. For access and build details, see the <a href="/beta">TENS beta page</a>.</p>',
  },
  watch: {
    title: 'TENS for Apple Watch',
    status: 'In development · Not publicly available',
    summary: 'An Apple Watch companion for TENS is being tested privately. It is not currently available to public testers or through the App Store.',
    action: '<a class="primary" href="/ios/">iPhone and iPad beta</a>',
    details: '<p>The Watch companion is not a separate public download yet. You can explore the main game in your <a href="/play/">browser</a> or try the existing iPhone and iPad beta.</p>',
  },
  android: {
    title: 'TENS for Android',
    status: 'Play on the web',
    summary: 'The native Android app is not yet available on Google Play. The web version is playable now and can be installed from Chrome.',
    action: '<a class="primary" href="/play/">Play on the web</a>',
    details: '<p>Open the game in Chrome. To install it as a web app, open the Chrome menu, tap <strong>Install app</strong> or <strong>Add to Home screen</strong>, and follow the prompts.</p>',
  },
}

const renderPlatformPage = (route, styleUrl) => {
  const { title, status, summary, action, details } = platformPages[route]
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="description" content="${summary}">
  <title>${title}</title>
  <link rel="canonical" href="https://tens.mohanpednekar.com/${route}/">
  <link rel="icon" href="/favicon.ico">
  <link rel="stylesheet" href="${styleUrl}">${route === 'web' ? '\n  <style>.web-guide{margin-top:1.5rem}.web-guide h2{margin:1.5rem 0 .7rem}.web-guide h2:first-child{margin-top:0}</style>' : ''}
</head>
<body>
  <header>
    <a class="wordmark tens-brand" href="/">TENS</a>
    <nav aria-label="Main navigation">
      <a href="/web/">Web &amp; PWA</a><a href="/ios/">iOS</a><a href="/android/">Android</a><a href="/watch/">Apple Watch</a><a href="/support">Support</a>
    </nav>
  </header>
  <main class="project-page">
    <section class="hero" aria-labelledby="platform-title">
      <p class="tag">${status}</p>
      <h1 id="platform-title">${title}</h1>
      <p class="lead">${summary}</p>
      <div class="actions">${action}</div>
      ${details}
      ${route === 'ios' ? '<p>Prefer a browser? <a href="/play/">Play on the web</a>.</p>' : ''}
    </section>
  </main>
  <footer><p>TENS by <a href="${project}">Mohan Pednekar</a></p><p class="links"><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="/support">Support</a></p></footer>
</body>
</html>
`
}

export const syncLanding = async ({ sourcePublic, output, revision }) => {
  if (!/^[a-f0-9]{40}$/.test(revision ?? '')) throw new Error('Supply the full source Git commit SHA')
  const projectSource = resolve(sourcePublic, 'projects/tens')
  let html = await readFile(resolve(projectSource, 'index.html'), 'utf8')
  const files = [...fixedFiles, ...( /src="\.\/carousel\.js(?:\?[^"]*)?"/.test(html) ? ['carousel.js'] : [])]
  const assets = new Map(await Promise.all(files.map(async name =>
    [name, await readFile(resolve(name === 'style.css' ? sourcePublic : projectSource, name), 'utf8')],
  )))
  const assetUrl = name => '/landing/' + name + '?v=' + version(assets.get(name))
  let webGameLinks = 0
  const localHero = 'screenshots/ipad-mini-factory-v059.webp'
  const hasLocalHero = html.includes('class="tens-hero-game"')
  const installedAssets = new Set()
  html = html.replace(/\b(href|src|poster)="([^"]+)"/g, (attribute, name, value) => {
    if (name === 'href' && ['https://tens.mohanpednekar.com/', 'https://tens.mohanpednekar.com/web/', 'https://tens.mohanpednekar.com/web', 'https://tens.mohanpednekar.com/play/', 'https://tens.mohanpednekar.com/play', '/web/', '/web', '/play/', '/play'].includes(value)) {
      webGameLinks += 1
      return `${name}="/play/"`
    }
    if (/^https:\/\/tens\.mohanpednekar\.com\/(ios|android|watch|beta|privacy|terms|support)\/?$/.test(value)) {
      return `${name}="${new URL(value).pathname.replace(/\/$/, '') + (/\/(ios|android|watch)\/?$/.test(value) ? '/' : '')}"`
    }
    if (/^https:\/\/tens\.mohanpednekar\.com\/trailer-2\.mp4(?:\?.*)?$/.test(value)) return `${name}="https://media.mohanpednekar.com/tens/trailer-2.mp4"`
    if (/^https:\/\/tens\.mohanpednekar\.com\/trailer-2-poster\.jpg(?:\?.*)?$/.test(value)) {
      return `${name}="${value.slice('https://tens.mohanpednekar.com'.length)}"`
    }
    if (hasLocalHero && value === './' + localHero) return `${name}="/${localHero}"`
    if (value === '/favicon.svg') return `${name}="/favicon.ico"`
    if (value === '/' || value.startsWith('/#')) return `${name}="${portfolio}${value}"`
    // The project catalogue and community live on the portfolio, never on the TENS origin.
    if (value.startsWith('/projects/') || (name === 'href' && /^\/(?:games|community)(?:\/|[?#]|$)/.test(value))) return `${name}="${portfolio}${value}"`
    const path = value.split('?')[0]
    const file = path.replace(/^(\.\/|\/)/, '')
    if (assets.has(file)) {
      installedAssets.add(file)
      return `${name}="${assetUrl(file)}"`
    }
    if (value.startsWith('./') && /(?:^\.\/screenshots\/[^/]+\.(webp|png|jpg)$|^\.\/[^/]+\.(mp4|webm|webp|jpg|png)$)/.test(path)) {
      return `${name}="${new URL(value, project).href}"`
    }
    if (value === './premiere-trailers.html' && name === 'href') return `${name}="${new URL(value, project).href}"`
    if (value.startsWith('./')) throw new Error('Unhandled relative project dependency: ' + value)
    return attribute
  })
  // Portfolio responsive screenshots use srcset as well as src. Relative
  // variants remain hosted at the authoritative portfolio; fail closed on unknown dependencies.
  html = html.replace(/\bsrcset="([^"]+)"/g, (attribute, value) => {
    const entries = value.split(',').map(item => {
      const [url, ...descriptors] = item.trim().split(/\s+/)
      if (!url.startsWith('./')) return item.trim()
      if (!/^\.\/screenshots\/[a-zA-Z0-9_-]+\.(webp|png|jpg)$/.test(url)) throw new Error('Unhandled relative project srcset: ' + url)
      return [new URL(url, project).href, ...descriptors].join(' ')
    })
    return `srcset="${entries.join(', ')}"`
  })
  if (webGameLinks < 2 || installedAssets.size !== assets.size) {
    throw new Error('The project page layout changed; review the play links and asset mapping before syncing')
  }
  const expected = ['about-tens', 'screenshots', 'official-trailers', 'teasers', 'trailers', 'install', 'reel-player']
  for (const id of expected) if (!html.includes(`id="${id}"`)) throw new Error('Missing project section: ' + id)
  html = html
    .replace('<title>TENS | Mohan Pednekar</title>', '<title>TENS | The Exponential Number Sequence</title>')
    .replace('<link rel="canonical" href="' + project + '">', '<link rel="canonical" href="https://tens.mohanpednekar.com/">')
    .replace(/ type="image\/svg\+xml"(?=><link rel="stylesheet")/, '')
    .replace(/  <header>[\s\S]*?<\/header>/, `  <header>
    <a class="wordmark tens-brand" href="/">TENS</a>
    <nav aria-label="Main navigation">
      <a href="#about-tens">How it plays</a><a href="#official-trailers">Media</a><a href="#community">Community</a>
    </nav>
  </header>`)
    .replace(/        <p class="project-back">.*<\/p>\n/, '')
    .replace('or this project page', 'or this landing page')
    .replace('Play free in your browser or try', 'Play free in your <a href="/web/">browser</a> or try')
    // Some portfolio revisions omit the TENS landing's prose styling class.
    .replace('<section class="project-section" id="funding"', '<section class="section project-section" id="funding"')
    .replace(/  <footer>[\s\S]*?<\/footer>/, `  <footer><p>TENS by <a href="${project}">Mohan Pednekar</a></p><p class="links">${html.includes('id="funding"') ? '<a href="#funding">Support TENS</a>' : ''}<a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="/support">Support</a>${html.includes('id="development"') ? ' · <a href="#development">How TENS was built</a>' : ''}</p><p class="links" aria-label="Platforms"><a href="/web/">Web &amp; PWA</a><a href="/ios/">iPhone &amp; iPad</a><a href="/android/">Android</a><a href="/watch/">Apple Watch</a></p></footer>`)
  if (!html.includes('class="primary" href="/play/"') || !html.includes('class="button" href="/ios/"') || !html.includes('href="/android/"')) {
    throw new Error('Could not preserve the primary web and TestFlight routes')
  }
  html = html.replace('<!doctype html>', `<!doctype html>\n<!-- Generated from the TENS project page at portfolio commit ${revision}. Do not edit this copy. -->`)
  await Promise.all(['landing', ...Object.keys(platformPages)].map(name => mkdir(resolve(output, name), { recursive: true })))
  if (hasLocalHero) {
    await mkdir(resolve(output, 'screenshots'), { recursive: true })
    await copyFile(resolve(projectSource, localHero), resolve(output, localHero))
  }
  await Promise.all([
    writeFile(resolve(output, 'index.html'), html),
    ...Object.keys(platformPages).map(route => writeFile(resolve(output, route, 'index.html'), renderPlatformPage(route, assetUrl('style.css')).replace(/[ \t]+$/gm, ''))),
    ...[...assets].map(([name, content]) => writeFile(resolve(output, 'landing', name), content)),
  ])
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const [, , sourcePublic, revision] = process.argv
  if (!sourcePublic || !revision || process.argv.length !== 4) {
    console.error('Usage: node scripts/sync-domain-landing.mjs <website-repo/public> <website-commit-sha>')
    process.exitCode = 1
  } else {
    await syncLanding({ sourcePublic, revision, output: fileURLToPath(new URL('../site/', import.meta.url)) })
  }
}
