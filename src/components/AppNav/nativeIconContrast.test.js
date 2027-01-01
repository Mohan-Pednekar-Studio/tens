import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, test } from 'vitest'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..')
const source = readFileSync(join(root, 'ios/App/App/NativeAppNavPlugin.swift'), 'utf8')
const between = (start, end) => {
  const first = source.indexOf(start)
  const last = source.indexOf(end, first + start.length)
  expect(first).toBeGreaterThanOrEqual(0)
  expect(last).toBeGreaterThan(first)
  return source.slice(first, last)
}

describe('native navigation contrast image refresh contract (source guard)', () => {
  test('uses UIKit trait observation rather than waiting for React', () => {
    const lifecycle = between('override func viewDidLoad()', 'override func viewDidLayoutSubviews()')
    expect(lifecycle).toContain('registerForTraitChanges([UITraitAccessibilityContrast.self])')
    expect(lifecycle).toContain('previousTraitCollection.accessibilityContrast != self.traitCollection.accessibilityContrast')
    expect(lifecycle).toContain('self.refreshContrastIcons()')
    expect(source).toContain('if !state.highContrast, let glyph = state.glyph')
  })

  test('only accepted visible native ownership can refresh existing images', () => {
    const refresh = between('private func refreshContrastIcons()', 'override func viewDidLayoutSubviews()')
    expect(refresh).toContain('let snapshot = acceptedIconSnapshot')
    expect(refresh).toContain('!overlay.isHidden')
    expect(refresh).toContain('tabBar.window === window')
    expect(refresh).toContain('tabIDs == snapshot.items.map(\\.id)')
    expect(refresh).toContain('refreshInstalledIcons(snapshot, tintRGB: snapshot.selectedTintRGB)')
    expect(refresh).not.toMatch(/applyTabSelection\(|onSelect\(|show\(|tabBarClearance\(|syncAccessory\(|selectedViewController\s*=|selectedTab\s*=/)
    const render = between('@objc func render(', 'private func hideNavigation()')
    expect(render).toContain('self.tabs?.clearIconSnapshot()')
    expect(render).toContain('self.tabs?.acceptIconSnapshot(snapshot)')
    expect(render.indexOf('self.tabs?.clearIconSnapshot()')).toBeLessThan(render.indexOf('self.show(snapshot)'))
    expect(render.indexOf('guard let bottomClearance = self.tabBarClearance()')).toBeLessThan(render.indexOf('self.tabs?.acceptIconSnapshot(snapshot)'))
    const hide = between('private func hideNavigation()', 'private func rejectAndHide(')
    expect(hide).toContain('tabs?.clearIconSnapshot()')
  })

  test('both native controller APIs update image only through the cached renderer', () => {
    const legacy = between('fileprivate func refreshInstalledIcons(', 'fileprivate func tabAccessibilityLabel(')
    const modern = between('override fileprivate func refreshInstalledIcons(', 'override fileprivate func applyTabSelection(')
    for (const refresh of [legacy, modern]) {
      expect(refresh).toContain('updateIcon(for: item')
      expect(refresh).toContain('selectedImage = selected')
      expect(refresh).not.toMatch(/setViewControllers\(|setProminentTabIdentifier\(|selectedViewController\s*=|selectedTab\s*=|onSelect\(|tabBarClearance\(/)
    }
    expect(source).toContain('if appliedIcons[item.id] != state')
  })
  test('native game artwork gains larger equally sized canvases and a distinct selected appearance', () => {
    const raster = between('private func emojiImage(', 'private func icon(_ state: IconState, tint:')
    expect(raster).toContain('UIFont(name: "AppleColorEmoji", size: pointSize)')
    expect(raster).toContain('gameArtwork ? CGSize(width: 32, height: 30) : CGSize(width: 28, height: 25)')
    expect(raster).toContain('let scale = min(1, 29 / size.width, 27 / size.height)')
    expect(raster).toContain('renderer.cgContext.scaleBy(x: scale, y: scale)')
    expect(raster).not.toMatch(/size\.width <= 30|size\.height <= 30/)
    expect(raster).toContain('min(max(1.5, desiredX), canvas.width - glyph.size.width - 1.5)')
    expect(raster).toContain('context.setShadow(offset: .zero, blur: 1.5')
    expect(raster).toContain('context.restoreGState()')
    expect(raster.indexOf('context.restoreGState()')).toBeLessThan(raster.indexOf('let diameter'))
    const states = between('fileprivate func tabImages(', '@discardableResult')
    expect(states).toContain('let normal = emojiImage(glyph, pointSize: 23)')
    expect(states).toContain('let selected = emojiImage(glyph, pointSize: 24)')
    expect(states).toContain('icon(state, glyph: selected, gameArtwork: true, illuminated: true)')
    expect(states).toContain('if !state.highContrast')
    expect(states).toContain('UIImage(systemName: state.symbol)')
  })

})
