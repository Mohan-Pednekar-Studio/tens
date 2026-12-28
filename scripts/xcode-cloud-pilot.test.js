import { spawnSync } from 'node:child_process'
import { expect, it } from 'vitest'

const script = 'ios/App/ci_scripts/ci_pre_xcodebuild.sh'
const execute = (cloud, action) => spawnSync('bash', [script], {
  env: { ...process.env, CI_XCODE_CLOUD: cloud, CI_XCODEBUILD_ACTION: action },
}).status

it('allows only test-only Xcode Cloud actions during the pilot', () => {
  for (const action of ['build', 'build-for-testing', 'test-without-building', 'analyze']) {
    expect(execute('TRUE', action)).toBe(0)
  }
  for (const action of ['archive', '', 'unexpected']) {
    expect(execute('TRUE', action)).not.toBe(0)
  }
})

it('does not change the existing GitHub Actions archive flow', () => {
  expect(execute('FALSE', 'archive')).toBe(0)
})
