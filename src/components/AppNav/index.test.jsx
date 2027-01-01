import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { ThemeProvider } from 'theme'
import { useState } from 'react'
import { vi } from 'vitest'
import AppNav, { UtilityNav } from 'components/AppNav'
import PageHeader, { PageUtilityContext } from 'components/PageHeader'
import { NAV_GROUPS } from 'components/AppNav/groups'

const { nativeRender, nativeHide, nativePlatform, nativeAvailable } = vi.hoisted(() => ({
  nativeRender: vi.fn(({ requestId }) => Promise.resolve({ requestId, bottomClearance: 82 })),
  nativeHide: vi.fn().mockResolvedValue(undefined),
  nativePlatform: vi.fn(() => 'ios'),
  nativeAvailable: vi.fn(() => true),
}))

vi.mock('@capacitor/core', () => ({
  Capacitor: { getPlatform: nativePlatform, isPluginAvailable: nativeAvailable },
  registerPlugin: () => ({ render: nativeRender, hide: nativeHide }),
}))

beforeEach(() => {
  nativePlatform.mockReturnValue('ios')
  nativeAvailable.mockReturnValue(true)
  nativeRender.mockClear()
  nativeHide.mockClear()
  localStorage.removeItem('tens_navigation_style')
})
afterEach(() => localStorage.removeItem('tens_navigation_style'))

test('iOS uses group IDs, labels and original Classic glyphs without losing native reselect events', async () => {
  const navigate = vi.fn()
  render(
    <ThemeProvider mode="dark">
      <AppNav currentPage="game" groups={NAV_GROUPS} onNavigate={navigate} />
    </ThemeProvider>,
  )
  await waitFor(() => expect(nativeRender).toHaveBeenCalled())
  const { snapshot } = nativeRender.mock.lastCall[0]
  expect(JSON.parse(snapshot).items).toEqual(NAV_GROUPS.map(group => ({
    id: group.id,
    label: group.label,
    glyph: group.icon,
    accessibilityLabel: group.ariaLabel,
    active: group.id === 'game',
    canCycle: group.id === 'game',
    prominent: group.id === 'arena',
    attention: '',
    attentionWeight: 0,
  })))

  expect(JSON.parse(snapshot).items.map(item => item.glyph)).toEqual(['🏭', '🔧', '🏁', '🏅', '🏟️'])

  // Capacitor sends the selected group ID even on a repeat tap.
  const select = () => window.dispatchEvent(Object.assign(new Event('tensNativeNavSelect'), { id: 'game' }))
  act(() => { select(); select() })
  expect(navigate.mock.calls).toEqual([['game'], ['game']])
})

test('Dark web takes the native bar dark and restores normal light mode on exit', async () => {
  const navigate = vi.fn()
  const view = darkWeb => (
    <ThemeProvider mode="light">
      <AppNav currentPage="progress" groups={NAV_GROUPS} onNavigate={navigate} themeMode="light" darkWeb={darkWeb} />
    </ThemeProvider>
  )
  const { rerender } = render(view(true))
  const snapshot = () => JSON.parse(nativeRender.mock.lastCall[0].snapshot)
  await waitFor(() => expect(snapshot()).toMatchObject({ dark: true, darkWeb: true }))
  rerender(view(false))
  await waitFor(() => expect(snapshot()).toMatchObject({ dark: false, darkWeb: false }))
})

test('native and web use the same combined bounded weight and orange priority', async () => {
  const { container } = render(
    <ThemeProvider mode="dark">
      <AppNav currentPage="game" groups={NAV_GROUPS} onNavigate={vi.fn()} attention={{
        foundry: { level: 'high', weight: 2 },
        boosters: { level: 'normal', weight: 3 },
        game: { level: 'normal', weight: 1 },
      }} />
    </ThemeProvider>,
  )
  const snapshot = () => JSON.parse(nativeRender.mock.lastCall[0].snapshot)
  await waitFor(() => expect(snapshot().items[0]).toMatchObject({ attention: 'high', attentionWeight: 4 }))
  expect(snapshot().items[1]).toMatchObject({ attention: '', attentionWeight: 0 })
  expect(container.querySelector('[data-nav-id="game"] [data-attention-weight="4"]'))
    .toHaveAttribute('data-attention-level', 'high')
  expect(container.querySelector('[data-nav-id="perks"] [data-attention-weight]')).toBeNull()
})

test('native selected-tab accent follows theme and appearance without changing dot priority', async () => {
  const navigate = vi.fn()
  const view = (style, mode) => (
    <ThemeProvider mode={mode} themeStyle={style}>
      <AppNav currentPage="game" groups={NAV_GROUPS} onNavigate={navigate} themeMode={mode}
        attention={{ game: { level: 'high', weight: 2 } }} />
    </ThemeProvider>
  )
  const { rerender } = render(view('forge', 'dark'))
  const snapshot = () => JSON.parse(nativeRender.mock.lastCall[0].snapshot)
  await waitFor(() => expect(snapshot().accent).toBe('#ff9b42'))
  expect(snapshot().items.find(item => item.id === 'game')).toMatchObject({
    active: true, attention: 'high', attentionWeight: 2,
  })
  rerender(view('circuit', 'dark'))
  await waitFor(() => expect(snapshot().accent).toBe('#45e6c8'))
  rerender(view('circuit', 'light'))
  await waitFor(() => expect(snapshot().accent).toBe('#0a6e5a'))
})

test('iOS uses the measured tab-bar edge once, including updates after layout', async () => {
  const clearance = vi.fn()
  nativeRender.mockImplementationOnce(({ requestId }) => Promise.resolve({ requestId, bottomClearance: 82 }))
  render(
    <ThemeProvider mode="dark">
      <AppNav currentPage="game" groups={NAV_GROUPS} onNavigate={vi.fn()} onClearanceChange={clearance} />
    </ThemeProvider>,
  )
  await waitFor(() => expect(clearance).toHaveBeenLastCalledWith('82px'))
  const layout = bottomClearance => window.dispatchEvent(
    Object.assign(new Event('tensNativeNavLayout'), { bottomClearance, requestId: nativeRender.mock.lastCall[0].requestId }),
  )
  act(() => layout(65))
  expect(clearance).toHaveBeenLastCalledWith('65px')
  act(() => { layout(-1); layout(NaN); layout(window.innerHeight + 1) })
  expect(clearance).toHaveBeenLastCalledWith('65px')
})

test.each([undefined, {}, { bottomClearance: 0 }, { bottomClearance: -1 }, { bottomClearance: NaN }, { bottomClearance: Infinity }, { bottomClearance: '82' }, { bottomClearance: window.innerHeight }])('native bridge reply without valid geometry (%j) leaves working HTML controls', async result => {
  const navigate = vi.fn()
  const clearance = vi.fn()
  nativeRender.mockImplementationOnce(({ requestId }) => Promise.resolve(result === undefined ? undefined : { requestId, ...result }))
  const { getByRole } = render(
    <ThemeProvider mode="dark">
      <AppNav currentPage="game" groups={NAV_GROUPS} onNavigate={navigate} onClearanceChange={clearance} />
    </ThemeProvider>,
  )
  await waitFor(() => expect(nativeHide).toHaveBeenCalled())
  const systems = getByRole('button', { name: 'open systems' })
  expect(systems).toBeVisible()
  fireEvent.click(systems)
  expect(navigate).toHaveBeenLastCalledWith('game')
  expect(clearance.mock.calls.every(([value]) => !value.includes('env(safe-area-inset-bottom)'))).toBe(true)
  act(() => window.dispatchEvent(Object.assign(new Event('tensNativeNavSelect'), { id: 'arena' })))
  expect(navigate).toHaveBeenCalledTimes(1)
})

test('a valid measurement with an unbound request ID does not transfer controls to native', async () => {
  nativeRender.mockResolvedValueOnce({ requestId: 'obsolete', bottomClearance: 82 })
  render(<ThemeProvider mode="dark"><AppNav currentPage="game" groups={NAV_GROUPS} onNavigate={vi.fn()} /></ThemeProvider>)
  await waitFor(() => expect(nativeHide).toHaveBeenCalledWith({ requestId: nativeRender.mock.lastCall[0].requestId }))
  expect(screen.getByRole('button', { name: 'open systems' })).toBeVisible()
})

test('current pending revocation fences delayed success and older revocations do not hide a newer bar', async () => {
  let finishFirst
  nativeRender.mockImplementationOnce(({ requestId }) => new Promise(resolve => { finishFirst = () => resolve({ requestId, bottomClearance: 82 }) }))
  const view = currentPage => <ThemeProvider mode="dark">
    <AppNav currentPage={currentPage} groups={NAV_GROUPS} onNavigate={vi.fn()} />
  </ThemeProvider>
  const { rerender, getByRole, queryByRole } = render(view('game'))
  await waitFor(() => expect(finishFirst).toBeDefined())
  const first = nativeRender.mock.lastCall[0].requestId
  const revoke = requestId => act(() => window.dispatchEvent(Object.assign(new Event('tensNativeNavLayout'), { available: false, requestId })))
  expect(getByRole('button', { name: 'open systems' })).toBeVisible()
  revoke(first)
  expect(nativeHide).toHaveBeenLastCalledWith({ requestId: first })
  await act(async () => { finishFirst() })
  expect(getByRole('button', { name: 'open systems' })).toBeVisible()
  rerender(view('progress'))
  await waitFor(() => expect(queryByRole('button', { name: 'open progress' })).toBeNull())
  const second = nativeRender.mock.lastCall[0].requestId
  expect(second).not.toBe(first)
  const hides = nativeHide.mock.calls.length
  revoke(first)
  expect(nativeHide.mock.calls).toHaveLength(hides)
  expect(queryByRole('button', { name: 'open progress' })).toBeNull()
  revoke(second)
  expect(nativeHide).toHaveBeenLastCalledWith({ requestId: second })
  expect(getByRole('button', { name: 'open progress' })).toBeVisible()
})

test('native layout revocation restores HTML navigation before another route is selected', async () => {
  const navigate = vi.fn()
  const { getByRole, queryByRole } = render(<ThemeProvider mode="dark">
    <AppNav currentPage="game" groups={NAV_GROUPS} onNavigate={navigate} />
  </ThemeProvider>)
  await waitFor(() => expect(queryByRole('button', { name: 'open systems' })).toBeNull())
  act(() => window.dispatchEvent(Object.assign(new Event('tensNativeNavLayout'), { available: false, requestId: nativeRender.mock.lastCall[0].requestId })))
  const systems = getByRole('button', { name: 'open systems' })
  expect(systems).toBeVisible()
  expect(nativeHide).toHaveBeenCalled()
  fireEvent.click(systems)
  expect(navigate).toHaveBeenCalledWith('game')
})

test('optional Dev keeps the ordinary utility nodes and visual reading order', () => {
  const view = showDev => (
    <ThemeProvider mode="dark">
      <UtilityNav currentPage="game" onNavigate={vi.fn()} showDev={showDev} />
    </ThemeProvider>
  )
  const { rerender, getByRole, queryByRole, getAllByRole } = render(view(false))
  const settings = getByRole('button', { name: 'open settings' })
  const manual = getByRole('button', { name: 'open manual' })
  expect(queryByRole('button', { name: 'open dev mode' })).toBeNull()
  rerender(view(true))
  expect(getAllByRole('button').map(button => button.getAttribute('aria-label')))
    .toEqual(['open dev mode', 'open settings', 'open manual'])
  expect(getByRole('button', { name: 'open settings' })).toBe(settings)
  expect(getByRole('button', { name: 'open manual' })).toBe(manual)
  rerender(view(false))
  expect(queryByRole('button', { name: 'open dev mode' })).toBeNull()
  expect(getByRole('button', { name: 'open settings' })).toBe(settings)
  expect(getByRole('button', { name: 'open manual' })).toBe(manual)
})

test('native route updates preserve a separate gated Arena and do not select a group on utility routes', async () => {
  const navigate = vi.fn()
  const groups = NAV_GROUPS.filter(group => group.id !== 'arena')
  const view = (currentPage, destinations = groups) => (
    <ThemeProvider mode="dark">
      <AppNav currentPage={currentPage} groups={destinations} onNavigate={navigate} />
    </ThemeProvider>
  )
  const { rerender, container } = render(view('progress'))
  const snapshot = () => JSON.parse(nativeRender.mock.lastCall[0].snapshot)
  const select = id => act(() => window.dispatchEvent(
    Object.assign(new Event('tensNativeNavSelect'), { id }),
  ))
  await waitFor(() => expect(snapshot().items.map(item => item.id)).toEqual(groups.map(item => item.id)))
  const clicks = vi.fn()
  document.addEventListener('click', clicks, true)
  try {
    select('arena')
    expect(navigate).not.toHaveBeenCalled()
    expect(clicks).not.toHaveBeenCalled()
    select('progress')
    select('progress')
    const visibleNativeEquivalent = container.querySelector('[data-nav-id="progress"]')
    expect(clicks.mock.calls.map(([event]) => event.target)).toEqual([visibleNativeEquivalent, visibleNativeEquivalent])
  } finally {
    document.removeEventListener('click', clicks, true)
  }
  const rendersBeforeUtility = nativeRender.mock.calls.length
  const navigationsBeforeUtility = navigate.mock.calls.length
  rerender(view('settings', NAV_GROUPS))
  await waitFor(() => expect(container.querySelector('[data-nav-id="arena"]')).toBeVisible())
  expect(nativeRender.mock.calls).toHaveLength(rendersBeforeUtility)
  expect(container.querySelector('[data-nav-id="arena"]')).not.toHaveAttribute('aria-current')
  select('arena') // stale native event while Settings has no selected group
  expect(navigate.mock.calls).toHaveLength(navigationsBeforeUtility)
  fireEvent.click(container.querySelector('[data-nav-id="arena"]'))
  expect(navigate).toHaveBeenLastCalledWith('arena')
  rerender(view('arena', NAV_GROUPS))
  await waitFor(() => expect(snapshot().items.filter(item => item.active).map(item => item.id)).toEqual(['arena']))
  expect(snapshot().items.find(item => item.id === 'challenges')).toMatchObject({ active: false, prominent: false })
  expect(snapshot().items.filter(item => item.prominent).map(item => item.id)).toEqual(['arena'])
})

test('Settings never requests a native controller until a game group is active', async () => {
  const navigate = vi.fn()
  const view = currentPage => (
    <ThemeProvider mode="dark">
      <AppNav currentPage={currentPage} groups={NAV_GROUPS} onNavigate={navigate} />
    </ThemeProvider>
  )
  const { rerender, getByRole, queryByRole } = render(view('settings'))
  const fallback = getByRole('button', { name: 'open systems' })
  expect(fallback).toBeVisible()
  expect(nativeRender).not.toHaveBeenCalled()
  expect(fallback).not.toHaveAttribute('aria-current')
  expect(getByRole('button', { name: 'open arena' })).not.toHaveAttribute('aria-current')
  fireEvent.click(fallback)
  expect(navigate).toHaveBeenLastCalledWith('game')
  rerender(view('game'))
  await waitFor(() => expect(queryByRole('button', { name: 'open systems' })).toBeNull())
  expect(nativeRender.mock.calls).toHaveLength(1)
  expect(JSON.parse(nativeRender.mock.lastCall[0].snapshot).items.filter(item => item.active).map(item => item.id)).toEqual(['game'])
  rerender(view('info'))
  await waitFor(() => expect(getByRole('button', { name: 'open systems' })).toBeVisible())
  expect(nativeRender.mock.calls).toHaveLength(1)
  expect(nativeHide).toHaveBeenCalled()
  expect(getByRole('button', { name: 'open systems' })).not.toHaveAttribute('aria-current')
  rerender(view('arena'))
  await waitFor(() => expect(queryByRole('button', { name: 'open arena' })).toBeNull())
  expect(JSON.parse(nativeRender.mock.lastCall[0].snapshot).items.filter(item => item.active).map(item => item.id)).toEqual(['arena'])
})

test('a stale native render response cannot reveal the bar after a newer overlay operation', async () => {
  let resolveFirst, resolveLast
  nativeRender.mockImplementationOnce(({ requestId }) => new Promise(resolve => { resolveFirst = result => resolve({ ...result, requestId }) }))
  const { getByRole, queryByRole } = render(
    <ThemeProvider mode="dark">
      <AppNav currentPage="game" groups={NAV_GROUPS} onNavigate={vi.fn()} />
    </ThemeProvider>,
  )
  await waitFor(() => expect(resolveFirst).toBeDefined())
  const overlay = document.createElement('div')
  overlay.setAttribute('role', 'dialog')
  await act(async () => { document.body.appendChild(overlay) })
  nativeRender.mockImplementationOnce(({ requestId }) => new Promise(resolve => { resolveLast = result => resolve({ ...result, requestId }) }))
  await act(async () => { overlay.remove() })
  await waitFor(() => expect(resolveLast).toBeDefined())
  await act(async () => { resolveFirst({ bottomClearance: 90 }) })
  expect(getByRole('button', { name: 'open systems' })).toBeVisible()
  await act(async () => { resolveLast({ bottomClearance: 82 }) })
  await waitFor(() => expect(queryByRole('button', { name: 'open systems' })).toBeNull())
})

test('a stale invalid geometry reply cannot hide the newer valid native snapshot', async () => {
  let finishFirst, finishLast
  nativeRender.mockImplementationOnce(({ requestId }) => new Promise(resolve => { finishFirst = result => resolve({ ...result, requestId }) }))
  nativeRender.mockImplementationOnce(({ requestId }) => new Promise(resolve => { finishLast = result => resolve({ ...result, requestId }) }))
  const view = currentPage => <ThemeProvider mode="dark">
    <AppNav currentPage={currentPage} groups={NAV_GROUPS} onNavigate={vi.fn()} />
  </ThemeProvider>
  const { rerender, queryByRole } = render(view('game'))
  await waitFor(() => expect(finishFirst).toBeDefined())
  rerender(view('progress'))
  await waitFor(() => expect(finishLast).toBeDefined())
  await act(async () => { finishLast({ bottomClearance: 82 }) })
  await waitFor(() => expect(queryByRole('button', { name: 'open progress' })).toBeNull())
  const previousHides = nativeHide.mock.calls.length
  await act(async () => { finishFirst({}) })
  expect(nativeHide.mock.calls).toHaveLength(previousHides)
  expect(queryByRole('button', { name: 'open progress' })).toBeNull()
})

test.each([null, 'classic', 'liquidGlass', 'unknown'])('compact iOS automatically uses native tabs with previous preference %s', async previous => {
  if (previous !== null) localStorage.setItem('tens_navigation_style', previous)
  const navigate = vi.fn()
  const view = (rail = false) => (
    <ThemeProvider mode="dark">
      <AppNav rail={rail} currentPage="game" groups={NAV_GROUPS} onNavigate={navigate} />
    </ThemeProvider>
  )
  const { rerender, getByRole, queryByRole } = render(view())
  await waitFor(() => expect(queryByRole('button', { name: 'open systems' })).toBeNull())
  expect(JSON.parse(nativeRender.mock.lastCall[0].snapshot).items.filter(item => item.active).map(item => item.id)).toEqual(['game'])
  expect(localStorage.getItem('tens_navigation_style')).toBe(previous) // ignored, not migrated into game state
  const before = nativeRender.mock.calls.length
  rerender(view(true))
  const fallback = getByRole('button', { name: 'open systems' })
  expect(fallback).toBeVisible()
  expect(nativeRender.mock.calls).toHaveLength(before)
  fireEvent.click(fallback)
  expect(navigate).toHaveBeenLastCalledWith('game')
  expect(nativeHide).toHaveBeenCalled()
  rerender(view())
  await waitFor(() => expect(queryByRole('button', { name: 'open systems' })).toBeNull())
})

test.each([['web', true], ['android', true], ['ios', false]])('keeps visible navigation on %s with native bridge %s', (platform, available) => {
  nativePlatform.mockReturnValue(platform)
  nativeAvailable.mockReturnValue(available)
  const navigate = vi.fn()
  render(<ThemeProvider mode="dark"><AppNav currentPage="game" groups={NAV_GROUPS} onNavigate={navigate} /></ThemeProvider>)
  const systems = screen.getByRole('button', { name: 'open systems' })
  expect(systems).toBeVisible()
  expect(nativeRender).not.toHaveBeenCalled()
  fireEvent.click(systems)
  expect(navigate).toHaveBeenCalledWith('game')
})

test('an older or failed native bridge retains the accessible fallback', async () => {
  nativeRender.mockRejectedValueOnce(new Error('Native navigation unavailable'))
  const navigate = vi.fn()
  render(<ThemeProvider mode="dark"><AppNav currentPage="game" groups={NAV_GROUPS} onNavigate={navigate} /></ThemeProvider>)
  await waitFor(() => expect(nativeRender).toHaveBeenCalled())
  await act(async () => {})
  const systems = screen.getByRole('button', { name: 'open systems' })
  expect(systems).toBeVisible()
  fireEvent.click(systems)
  expect(navigate).toHaveBeenCalledWith('game')
})

test('late compact render and tap after expanding to the rail cannot hide or navigate the visible rail', async () => {
  let finishRender
  nativeRender.mockImplementationOnce(({ requestId }) => new Promise(resolve => { finishRender = result => resolve({ ...result, requestId }) }))
  const navigate = vi.fn()
  const view = rail => (
    <ThemeProvider mode="dark">
      <AppNav rail={rail} currentPage="game" groups={NAV_GROUPS} onNavigate={navigate} />
    </ThemeProvider>
  )
  const { rerender, getByRole, queryByRole } = render(view(false))
  await waitFor(() => expect(finishRender).toBeDefined())
  rerender(view(true))
  await act(async () => {
    finishRender({ bottomClearance: 100 })
    window.dispatchEvent(Object.assign(new Event('tensNativeNavSelect'), { id: 'arena' }))
  })
  expect(getByRole('button', { name: 'open systems' })).toBeVisible()
  expect(navigate).not.toHaveBeenCalled()
  rerender(view(false))
  await waitFor(() => expect(queryByRole('button', { name: 'open systems' })).toBeNull())
})

test('an in-flight game snapshot cannot navigate or conceal the utility navigation fallback', async () => {
  nativeRender.mockClear()
  let finishRender
  nativeRender.mockImplementationOnce(({ requestId }) => new Promise(resolve => { finishRender = result => resolve({ ...result, requestId }) }))
  const navigate = vi.fn()
  const view = currentPage => (
    <ThemeProvider mode="dark">
      <AppNav currentPage={currentPage} groups={NAV_GROUPS} onNavigate={navigate} />
    </ThemeProvider>
  )
  const { rerender, getByRole, queryByRole } = render(view('game'))
  await waitFor(() => expect(finishRender).toBeDefined())
  rerender(view('settings'))
  await act(async () => {
    finishRender({ bottomClearance: 100 })
    window.dispatchEvent(Object.assign(new Event('tensNativeNavSelect'), { id: 'arena' }))
    window.dispatchEvent(Object.assign(new Event('tensNativeNavLayout'), { bottomClearance: 100 }))
  })
  expect(nativeRender.mock.calls).toHaveLength(1)
  expect(getByRole('button', { name: 'open systems' })).toBeVisible()
  expect(getByRole('button', { name: 'open systems' })).not.toHaveAttribute('aria-current')
  expect(navigate).not.toHaveBeenCalled()
  rerender(view('arena'))
  await waitFor(() => expect(queryByRole('button', { name: 'open arena' })).toBeNull())
  expect(nativeRender.mock.calls).toHaveLength(2)
})

test('one HTML fallback accessory is reachable, uses the actual direct action, and vanishes when blocked', async () => {
  nativePlatform.mockReturnValue('web')
  const action = vi.fn()
  const accessory = { id: 'epoch:sprint:10m:1', page: 'arena', label: 'Daily Sprint', detail: '3m 40s left', icon: '◷', symbol: 'timer', progress: 0.3 }
  const view = cue => <ThemeProvider mode="dark"><AppNav groups={NAV_GROUPS} currentPage="game" onNavigate={vi.fn()} accessory={cue} onAccessoryNavigate={action} /></ThemeProvider>
  const { rerender, getByRole, queryByRole } = render(view(accessory))
  fireEvent.click(getByRole('button', { name: 'Daily Sprint, 3m 40s left, open Sprint' }))
  expect(action).toHaveBeenCalledWith(accessory.id)
  const modal = document.createElement('div')
  modal.setAttribute('role', 'dialog')
  document.body.appendChild(modal)
  await waitFor(() => expect(queryByRole('button', { name: /Daily Sprint/ })).toBeNull())
  modal.remove()
  await waitFor(() => expect(getByRole('button', { name: /Daily Sprint/ })).toBeVisible())
  rerender(view(null))
  expect(queryByRole('button', { name: /Daily Sprint/ })).toBeNull()
})

test('native accessory snapshot contains only the current cue and rejects stale tap events', async () => {
  const action = vi.fn()
  const accessory = { id: 'epoch:boost:sustain:1', page: 'boosters', label: 'Power Boost', detail: '1h 2m left', icon: '⚡', symbol: 'bolt.fill', progress: 0.2 }
  const view = cue => <ThemeProvider mode="dark"><AppNav groups={NAV_GROUPS} currentPage="progress" onNavigate={vi.fn()} accessory={cue} onAccessoryNavigate={action} /></ThemeProvider>
  const { rerender } = render(view(accessory))
  await waitFor(() => expect(JSON.parse(nativeRender.mock.lastCall[0].snapshot).accessory).toEqual(accessory))
  const select = id => window.dispatchEvent(Object.assign(new Event('tensNativeNavSelect'), { id: `accessory:${id}` }))
  act(() => { select('old:boost'); select(accessory.id) })
  expect(action.mock.calls).toEqual([[accessory.id]])
  rerender(view(null))
  await waitFor(() => expect(JSON.parse(nativeRender.mock.lastCall[0].snapshot).accessory).toBeNull())
  act(() => select(accessory.id))
  expect(action).toHaveBeenCalledTimes(1)
})

// Compact layouts draw the same utilities inside each screen's title row.
const showHeader = (header, utilities) => render(
  <ThemeProvider mode="dark">
    <PageUtilityContext.Provider value={utilities}>{header}</PageUtilityContext.Provider>
  </ThemeProvider>,
)
const names = () => screen.getAllByRole('button').map(button => button.getAttribute('aria-label'))

test('a compact title row carries settings and the manual', () => {
  const onNavigate = vi.fn()
  showHeader(<PageHeader title="Stats" />, { currentPage: 'stats', onNavigate, showDev: true })
  expect(names()).toEqual(['open settings', 'open manual'])
  fireEvent.click(screen.getByRole('button', { name: 'open manual' }))
  expect(onNavigate).toHaveBeenCalledWith('info')
})

test('a screen with its own help has one "?", which links the Manual', () => {
  const onNavigate = vi.fn()
  showHeader(<PageHeader hidden title="Byte Factory" help={[['Tier', 'A generator.']]} />, { currentPage: 'game', onNavigate, showDev: false })
  expect(names()).toEqual(['open settings', 'How it works'])
  expect(screen.getByRole('heading', { name: 'Byte Factory' })).toBeVisible()
  fireEvent.click(screen.getByRole('button', { name: 'How it works' }))
  fireEvent.click(screen.getByRole('button', { name: 'open manual' }))
  expect(onNavigate).toHaveBeenCalledWith('info')
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
})

test('Dev Mode is offered beside the gear on Settings only when available', () => {
  showHeader(<PageHeader title="Settings" />, { currentPage: 'settings', onNavigate: vi.fn(), showDev: true })
  expect(names()).toEqual(['open settings', 'open dev mode', 'open manual'])
  expect(screen.getByRole('button', { name: 'open settings' })).toHaveAttribute('aria-current', 'page')
})

test('without the compact context the header has no utility buttons', () => {
  showHeader(<PageHeader title="Stats" />, null)
  expect(screen.queryByRole('button')).not.toBeInTheDocument()
})

test('keyboard use of a title row button keeps focus on it at the destination', () => {
  const Screens = () => {
    const [page, setPage] = useState('stats')
    return (
      <ThemeProvider mode="dark">
        <PageUtilityContext.Provider value={{ currentPage: page, onNavigate: setPage, showDev: false }}>
          <PageHeader key={page} title={page} />
        </PageUtilityContext.Provider>
      </ThemeProvider>
    )
  }
  render(<Screens />)
  screen.getByRole('button', { name: 'open settings' }).focus()
  fireEvent.click(screen.getByRole('button', { name: 'open settings' }))
  expect(screen.getByRole('button', { name: 'open settings' })).toHaveFocus()
})
