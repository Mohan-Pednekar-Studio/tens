import { existsSync, mkdtempSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFileSync, spawnSync } from 'node:child_process'
import { describe, expect, it } from 'vitest'
const root = dirname(dirname(fileURLToPath(import.meta.url)))
const read = p => readFileSync(join(root, p), 'utf8')
describe('retired duplicate game publisher', () => {
  it('removes publishing and nonexistent workflow polling, but keeps denial and real CF verification', () => {
    expect(existsSync(join(root, '.github/workflows/deploy.yml'))).toBe(false)
    for (const file of readdirSync(join(root, '.github/workflows')).filter(x => x.endsWith('.yml'))) {
      expect(read(`.github/workflows/${file}`)).not.toMatch(/uses:\s*peaceiris\/actions-gh-pages@/)
    }
    const maintenance = read('.github/workflows/autonomous-maintenance.yml')
    expect(maintenance).not.toMatch(/gh run list --workflow=deploy\.yml/)
    expect(maintenance).toContain('node scripts/check-cloudflare-web-health.mjs')
    expect(read('scripts/claude-deny-settings.sh')).toMatch(/BASE=\([^)]*deploy\.yml/)
    expect(read('scripts/test-public-beta-web.mjs')).toContain("CF_PAGES: '1'")
    expect(read('scripts/test-public-beta-web.mjs')).not.toContain("name: 'github'")
  })

  it('executes the real rollback fence against pre- and post-retirement commits', () => {
    const tmp = mkdtempSync(join(tmpdir(), 'tens-revert-fence-'))
    const git = (...args) => execFileSync('git', args, { cwd: tmp, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim()
    try {
      git('init', '-q'); git('config', 'user.name', 'Fixture'); git('config', 'user.email', 'fixture@example.test')
      mkdirSync(join(tmp, '.github/workflows'), { recursive: true })
      const place = (path, text) => writeFileSync(join(tmp, path), text)
      const commit = name => { git('add', '-A'); git('commit', '-qm', name); return git('rev-parse', 'HEAD') }
      place('.github/workflows/revert-deploy.yml', '# ancient rollback with no publisher yet\n')
      const ancient = commit('before publisher')
      place('.github/workflows/deploy.yml', 'name: old publisher\n'); const legacy = commit('duplicate Pages publisher')
      rmSync(join(tmp, '.github/workflows/deploy.yml')); place('.github/workflows/revert-deploy.yml', '# Cloudflare-only public deployment boundary: retired\n'); const current = commit('retired')
      place('.github/workflows/deploy.yml', 'name: reintroduced publisher\n'); const reintroduced = commit('publisher reintroduced despite marker')
      const source = read('.github/workflows/revert-deploy.yml')
      const fence = source.split('          # A whole-tree rollback must never resurrect')[1]?.split('          branch=')[0]
      expect(fence).toBeTruthy()
      const command = '# A whole-tree rollback must never resurrect' + fence
      const run = target => spawnSync('bash', ['-eo', 'pipefail', '-c', command], { cwd: tmp, env: { ...process.env, target }, encoding: 'utf8' })
      for (const bad of [ancient, legacy, reintroduced]) {
        const result = run(bad)
        expect(result.status).toBe(1)
        expect(result.stdout).toContain('target predates the Cloudflare-only deployment boundary')
      }
      expect(run(current).status).toBe(0)
    } finally { rmSync(tmp, { recursive: true, force: true }) }
  })
})
