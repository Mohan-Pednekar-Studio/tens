import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ThemeProvider } from 'theme'
import { beforeEach, expect, it, vi } from 'vitest'
import SandboxSection from './SandboxSection'

const { service } = vi.hoisted(() => ({ service: {
  getEntitlements: vi.fn(), getPrices: vi.fn(), purchase: vi.fn(),
} }))
vi.mock('services/config', async importOriginal => ({
  ...await importOriginal(), IS_NATIVE_BUILD: true, IAP_ENABLED: true,
}))
vi.mock('game/sandboxStorage', () => ({ loadSandbox: async () => null }))
vi.mock('services/monetization', () => ({ getMonetizationService: () => service }))

const show = () => render(<ThemeProvider mode="dark">
  <SandboxSection changeSandbox={vi.fn()} slotId="0" />
</ThemeProvider>)

beforeEach(() => {
  vi.clearAllMocks()
  service.getEntitlements.mockResolvedValue({ sandbox: false })
  service.getPrices.mockResolvedValue({})
})

it('will not start an unpriced Sandbox purchase', async () => {
  show()
  const button = await screen.findByRole('button', { name: 'Sandbox · price unavailable' })
  expect(button).toBeDisabled()
  await userEvent.click(button)
  expect(service.purchase).not.toHaveBeenCalled()
})

it('offers the actual localized price and keeps already-owned access separate', async () => {
  service.getPrices.mockResolvedValue({ sandbox: '₹299' })
  service.purchase.mockResolvedValue({ ok: true, entitlements: { sandbox: true } })
  const { unmount } = show()
  await userEvent.click(await screen.findByRole('button', { name: 'Buy Sandbox · ₹299' }))
  expect(service.purchase).toHaveBeenCalledWith('sandbox')
  expect(await screen.findByRole('button', { name: 'Create Sandbox' })).toBeVisible()
  unmount()
  service.getEntitlements.mockResolvedValue({ sandbox: true })
  service.getPrices.mockClear()
  show()
  expect(await screen.findByRole('button', { name: 'Create Sandbox' })).toBeVisible()
  expect(service.getPrices).not.toHaveBeenCalled()
})
