import { act, renderHook, waitFor } from '@testing-library/react'
import { beforeEach, expect, test, vi } from 'vitest'
import { loadNavigationStyle, saveNavigationStyle, NAVIGATION_STYLE_KEY, useNavigationStyle } from './preference'

const bridge = vi.hoisted(() => ({
  getPlatform: vi.fn(), isPluginAvailable: vi.fn(), getCapabilities: vi.fn(),
}))
vi.mock('@capacitor/core', () => ({
  Capacitor: { getPlatform: bridge.getPlatform, isPluginAvailable: bridge.isPluginAvailable },
  registerPlugin: () => ({ getCapabilities: bridge.getCapabilities }),
}))

beforeEach(() => {
  localStorage.clear()
  bridge.getPlatform.mockReturnValue('ios')
  bridge.isPluginAvailable.mockReturnValue(true)
  bridge.getCapabilities.mockReset().mockResolvedValue({ liquidGlass: true })
})

test('native navigation is opt-in and remembered as a device preference', async () => {
  const stateBefore = JSON.stringify({ level: 5 })
  localStorage.setItem('tens_game_state', stateBefore)
  const { result, unmount } = renderHook(useNavigationStyle)
  expect(result.current.style).toBe('classic')
  await waitFor(() => expect(result.current.supported).toBe(true))
  act(() => result.current.changeStyle('liquidGlass'))
  expect(result.current.style).toBe('liquidGlass')
  expect(loadNavigationStyle()).toBe('liquidGlass')
  expect(localStorage.getItem('tens_game_state')).toBe(stateBefore)
  unmount()
  const next = renderHook(useNavigationStyle)
  await waitFor(() => expect(next.result.current.style).toBe('liquidGlass'))
  act(() => next.result.current.changeStyle('classic'))
  expect(loadNavigationStyle()).toBe('classic')
})

test.each([
  ['old iOS', 'ios', true, { liquidGlass: false }],
  ['missing bridge', 'ios', false, { liquidGlass: true }],
  ['web', 'web', true, { liquidGlass: true }],
  ['Android', 'android', true, { liquidGlass: true }],
])('%s stays Classic even if another device preference requested native', async (_name, platform, available, capabilities) => {
  saveNavigationStyle('liquidGlass')
  bridge.getPlatform.mockReturnValue(platform)
  bridge.isPluginAvailable.mockReturnValue(available)
  bridge.getCapabilities.mockResolvedValue(capabilities)
  const { result } = renderHook(useNavigationStyle)
  await act(async () => {})
  expect(result.current.style).toBe('classic')
  expect(result.current.supported).toBe(false)
  expect(bridge.getCapabilities).toHaveBeenCalledTimes(platform === 'ios' && available ? 1 : 0)
  act(() => result.current.changeStyle('liquidGlass'))
  expect(result.current.style).toBe('classic')
  expect(loadNavigationStyle()).toBe('liquidGlass') // retain choice for a future supported update
})

test('failed capability and invalid preference fail closed without rewriting game data', async () => {
  localStorage.setItem(NAVIGATION_STYLE_KEY, 'unknown')
  bridge.getCapabilities.mockRejectedValue(new Error('old bridge'))
  const { result } = renderHook(useNavigationStyle)
  await act(async () => {})
  expect(result.current.style).toBe('classic')
  expect(result.current.supported).toBe(false)
  act(() => result.current.changeStyle('other'))
  expect(localStorage.getItem(NAVIGATION_STYLE_KEY)).toBe('unknown')
})
