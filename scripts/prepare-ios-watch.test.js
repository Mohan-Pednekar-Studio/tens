import { readFileSync } from 'node:fs'
import { expect, it } from 'vitest'
import { prepareWatchProject } from './prepare-ios-watch.mjs'

const project = readFileSync('ios/App/App.xcodeproj/project.pbxproj', 'utf8')

it('keeps the committed iPhone app free of the watch app', () => {
  expect(project).toMatch(/\/\* TensWatch \*\/ = \{\n\t\t\tisa = PBXNativeTarget;/)
  expect(project).not.toContain('Embed Watch Content')
})

it('embeds the watch app in the iPhone app for a signed archive, once', () => {
  const after = prepareWatchProject(project)
  const app = after.match(/^\t\t504EC3031FED79650016851F \/\* App \*\/ = \{\n[\s\S]*?^\t\t\};/m)[0]
  expect(app).toContain('/* Embed Watch Content */,')
  expect(app).toMatch(/dependencies = \(\n\t\t\t\t\w{24} \/\* PBXTargetDependency \*\/,\n\t\t\t\);/)
  expect(after).toContain('dstPath = "$(CONTENTS_FOLDER_PATH)/Watch";')
  expect(after).toContain('dstSubfolderSpec = 16;')
  expect(after.match(/\/\* Begin PBXContainerItemProxy section \*\//g)).toHaveLength(1)
  expect(after.match(/\/\* Begin PBXTargetDependency section \*\//g)).toHaveLength(1)
  expect(after.match(/\/\* Begin PBXCopyFilesBuildPhase section \*\//g)).toHaveLength(1)
  expect(after.split('{').length).toBe(after.split('}').length)
  expect(() => prepareWatchProject(after)).toThrow(/already embedded/)
})

it('only enables the native relay for the exact prepared iPhone Release archive', () => {
  const unchanged = prepareWatchProject(project, false)
  expect(unchanged.match(/TENS_CANONICAL_WATCH_ENABLED = NO;/g)).toHaveLength(2)
  const after = prepareWatchProject(project, true)
  expect(after.match(/TENS_CANONICAL_WATCH_ENABLED = YES;/g)).toHaveLength(1)
  expect(after.match(/TENS_CANONICAL_WATCH_ENABLED = NO;/g)).toHaveLength(1)
  const release = after.match(/^\t\t504EC3181FED79650016851F \/\* Release \*\/ = \{[\s\S]*?^\t\t\};/m)[0]
  expect(release).toContain('TENS_CANONICAL_WATCH_ENABLED = YES;')
})

it('keeps both real app schemes shared and archive-capable when a UI test scheme exists', () => {
  const schemes = 'ios/App/App.xcodeproj/xcshareddata/xcschemes/'
  for (const [name, id, product] of [
    ['App', '504EC3031FED79650016851F', 'App.app'],
    ['TensWatch', 'A7C0FFEE0000000000000022', 'TensWatch.app'],
  ]) {
    const scheme = readFileSync(schemes + name + '.xcscheme', 'utf8')
    const entries = scheme.match(/<BuildActionEntries>([\s\S]*?)<\/BuildActionEntries>/)[1]
    expect(entries.match(/<BuildActionEntry /g)).toHaveLength(1)
    expect(entries).toContain('buildForArchiving="YES"')
    expect(entries).toContain('BlueprintIdentifier="' + id + '"')
    expect(entries).toContain('BlueprintName="' + name + '"')
    expect(entries).toContain('BuildableName="' + product + '"')
    expect(scheme).toContain('<ArchiveAction buildConfiguration="Release"')
    expect(scheme).not.toContain('TensNavigationUITests')
  }
  const tests = readFileSync(schemes + 'TensNavigationUITests.xcscheme', 'utf8')
  expect(tests).not.toContain('buildForArchiving="YES"')
  expect(tests).not.toContain('<ArchiveAction')
})
