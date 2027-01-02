import { act, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import OfflineProgressNotice from 'components/OfflineProgressNotice'
import { ThemeProvider } from 'theme'
import { createWebRewardedAdapter } from 'services/monetization/webRewardedAdapter'
import { createMonetizationService } from 'services/monetization'

const summary = { elapsedRealSeconds: 2 * 3600, effectiveSeconds: 3600 }
const WATCH = 'Watch a video for 100% speed on your time away'

const renderNotice = props => render(
  <ThemeProvider mode="dark">
    <OfflineProgressNotice dismissOfflineProgress={() => {}} offlineProgress={summary} {...props} />
  </ThemeProvider>,
)

const adsService = showRewarded => ({ adsAvailable: true, showRewarded: vi.fn(showRewarded) })

describe('OfflineProgressNotice rewarded bonus', () => {
  it('offers no video when ads are off (default no-op service)', () => {
    renderNotice({ claimOfflineAdReward: vi.fn() })
    expect(screen.queryByRole('button', { name: WATCH })).toBeNull()
  })

  it('claims the 100% speed bonus for the summary shown once the video rewards', async () => {
    const claim = vi.fn()
    const monetization = adsService(async () => ({ shown: true, rewarded: true }))
    renderNotice({ claimOfflineAdReward: claim, monetization })
    await userEvent.click(screen.getByRole('button', { name: WATCH }))
    expect(monetization.showRewarded).toHaveBeenCalledWith('offline_full_speed')
    await waitFor(() => expect(claim).toHaveBeenCalledWith(summary))
  })

  it('shows the actual 60% receipt and missing 40%, not the baseline 50%', async () => {
    const monetization = adsService(async () => ({ rewarded: true }))
    renderNotice({ claimOfflineAdReward: vi.fn(), monetization,
      offlineProgress: { elapsedRealSeconds: 3600, effectiveSeconds: 2160, capSeconds: 14400 } })
    expect(screen.getByRole('meter')).toHaveAttribute('aria-valuenow', '60')
    expect(screen.getByText(/or keep 60%/)).toBeInTheDocument()
    expect(screen.getByText(/24m 0s more progress/)).toBeInTheDocument()
  })

  it('only claims after the visible offer and actual H5 completion', async () => {
    const claim = vi.fn(), calls = []
    const adapter = createWebRewardedAdapter({ load: async () => options => calls.push(options) })
    const monetization = createMonetizationService({ loadAds: async () => adapter, webMode: true, demoAds: true })
    await monetization.init()
    renderNotice({ claimOfflineAdReward: claim, monetization })
    expect(calls).toHaveLength(0)
    await userEvent.click(screen.getByRole('button', { name: WATCH }))
    expect(calls).toHaveLength(1)
    const ad = calls[0]
    act(() => { ad.beforeReward(() => {}); ad.beforeAd(); ad.adViewed() })
    expect(claim).not.toHaveBeenCalled()
    await act(async () => { ad.afterAd(); ad.adBreakDone({ breakStatus: 'viewed' }) })
    await waitFor(() => expect(claim).toHaveBeenCalledWith(summary))
    act(() => ad.adBreakDone({ breakStatus: 'viewed' }))
    expect(claim).toHaveBeenCalledTimes(1)
  })

  it('grants nothing when the video is closed early', async () => {
    const claim = vi.fn()
    renderNotice({ claimOfflineAdReward: claim, monetization: adsService(async () => ({ shown: true, rewarded: false })) })
    await userEvent.click(screen.getByRole('button', { name: WATCH }))
    await waitFor(() => expect(screen.getByRole('button', { name: WATCH })).toBeEnabled())
    expect(claim).not.toHaveBeenCalled()
  })

  it('hides the offer once claimed or when the absence already ran at full speed', () => {
    const monetization = adsService(async () => ({ rewarded: true }))
    const { unmount } = renderNotice({
      claimOfflineAdReward: vi.fn(),
      monetization,
      offlineProgress: { ...summary, effectiveSeconds: 7200, rewardClaimed: true },
    })
    expect(screen.queryByRole('button', { name: WATCH })).toBeNull()
    expect(screen.getByText(/100% speed with the bonus/)).toBeInTheDocument()
    unmount()
    renderNotice({ claimOfflineAdReward: vi.fn(), monetization, offlineProgress: { elapsedRealSeconds: 300, effectiveSeconds: 300 } })
    expect(screen.queryByRole('button', { name: WATCH })).toBeNull()
  })
})

describe('OfflineProgressNotice consent and failure feedback', () => {
  it('hides the video offer when consent rules ads out', async () => {
    const monetization = { ...adsService(async () => ({ rewarded: true })), adsBlockedByConsent: vi.fn(async () => true) }
    renderNotice({ claimOfflineAdReward: vi.fn(), monetization })
    await waitFor(() => expect(screen.queryByRole('button', { name: WATCH })).toBeNull())
  })

  it('keeps the bonus for ad-free subscribers even when consent refuses ads', async () => {
    const monetization = {
      ...adsService(async () => ({ shown: false, rewarded: true, reason: 'ad_free' })),
      adsBlockedByConsent: vi.fn(async () => true),
      getEntitlements: vi.fn(async () => ({ removeAds: false, adFree: true })),
      subscribeEntitlements: vi.fn(() => () => {}),
    }
    renderNotice({ claimOfflineAdReward: vi.fn(), monetization })
    expect(await screen.findByRole('button', { name: 'Claim 100% speed for your time away, without a video' })).toBeInTheDocument()
  })

  it('still offers the claim when entitlement resolves after consent was found blocking', async () => {
    let resolveEntitlements
    const monetization = {
      ...adsService(async () => ({ shown: false, rewarded: true, reason: 'ad_free' })),
      adsBlockedByConsent: vi.fn(async () => true),
      getEntitlements: vi.fn(() => new Promise(resolve => { resolveEntitlements = resolve })),
    }
    renderNotice({ claimOfflineAdReward: vi.fn(), monetization })
    await waitFor(() => expect(monetization.adsBlockedByConsent).toHaveBeenCalled())
    expect(screen.queryByRole('button', { name: /100% speed/ })).toBeNull()
    await act(async () => { resolveEntitlements({ removeAds: false, adFree: true }) })
    expect(await screen.findByRole('button', { name: 'Claim 100% speed for your time away, without a video' })).toBeInTheDocument()
  })

  it('shows the claim when a subscription starts while consent blocks ads', async () => {
    let notify
    const monetization = {
      ...adsService(async () => ({ shown: false, rewarded: true, reason: 'ad_free' })),
      adsBlockedByConsent: vi.fn(async () => true),
      getEntitlements: vi.fn(async () => ({ removeAds: false, adFree: false })),
      subscribeEntitlements: vi.fn(callback => { notify = callback; return () => {} }),
    }
    renderNotice({ claimOfflineAdReward: vi.fn(), monetization })
    await waitFor(() => expect(monetization.adsBlockedByConsent).toHaveBeenCalled())
    expect(screen.queryByRole('button', { name: /100% speed/ })).toBeNull()
    await act(async () => { notify({ removeAds: false, adFree: true }) })
    expect(await screen.findByRole('button', { name: 'Claim 100% speed for your time away, without a video' })).toBeInTheDocument()
  })

  it('hides the offer after a consent_unavailable result when consent refuses ads', async () => {
    const blocked = vi.fn().mockResolvedValueOnce(false).mockResolvedValue(true)
    const monetization = {
      ...adsService(async () => ({ shown: false, rewarded: false, reason: 'consent_unavailable' })),
      adsBlockedByConsent: blocked,
    }
    renderNotice({ claimOfflineAdReward: vi.fn(), monetization })
    await waitFor(() => expect(blocked).toHaveBeenCalledTimes(1))
    await userEvent.click(screen.getByRole('button', { name: WATCH }))
    await waitFor(() => expect(screen.queryByRole('button', { name: WATCH })).toBeNull())
  })

  it('keeps the offer retryable when the consent lookup itself failed', async () => {
    const monetization = {
      ...adsService(async () => ({ shown: false, rewarded: false, reason: 'consent_unavailable' })),
      adsBlockedByConsent: vi.fn(async () => false),
    }
    renderNotice({ claimOfflineAdReward: vi.fn(), monetization })
    await userEvent.click(screen.getByRole('button', { name: WATCH }))
    expect(await screen.findByText(/No video is available/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: WATCH })).toBeEnabled()
  })

  it.each(['busy', 'load_failed'])('says so when the video fails with %s', async reason => {
    renderNotice({ claimOfflineAdReward: vi.fn(), monetization: adsService(async () => ({ shown: false, rewarded: false, reason })) })
    await userEvent.click(screen.getByRole('button', { name: WATCH }))
    expect(await screen.findByText(/already loading|No video is available/)).toBeInTheDocument()
  })

  it('stays quiet when the player just skips the video', async () => {
    renderNotice({ claimOfflineAdReward: vi.fn(), monetization: adsService(async () => ({ shown: true, rewarded: false, reason: 'dismissed' })) })
    await userEvent.click(screen.getByRole('button', { name: WATCH }))
    await waitFor(() => expect(screen.getByRole('button', { name: WATCH })).toBeEnabled())
    expect(screen.queryByText(/already loading|No video is available|couldn’t play/)).toBeNull()
  })
})

describe('Offline progress always has a free choice', () => {
  it('keeps an explicit free Continue action and never pitches a purchase', async () => {
    const dismiss = vi.fn(), claim = vi.fn()
    const monetization = {
      ...adsService(async () => ({ rewarded: true })),
      getRemoveAdsOffer: vi.fn(async () => 'available'),
      purchase: vi.fn(),
    }
    renderNotice({ dismissOfflineProgress: dismiss, claimOfflineAdReward: claim, monetization })
    expect(screen.getByRole('button', { name: WATCH })).toBeVisible()
    expect(screen.queryByRole('button', { name: 'Remove ads' })).toBeNull()
    await userEvent.click(screen.getByRole('button', { name: 'Continue at 50% speed' }))
    expect(dismiss).toHaveBeenCalledOnce()
    expect(claim).not.toHaveBeenCalled()
    expect(monetization.purchase).not.toHaveBeenCalled()
    expect(monetization.getRemoveAdsOffer).not.toHaveBeenCalled()
  })

  it('honors restored ad-free entitlement without pitching a purchase', async () => {
    let updates
    const monetization = {
      ...adsService(async () => ({ shown: false, rewarded: true, reason: 'ad_free' })),
      subscribeEntitlements: callback => { updates = callback; return () => {} },
      purchase: vi.fn(),
    }
    renderNotice({ claimOfflineAdReward: vi.fn(), monetization })
    expect(screen.getByRole('button', { name: 'Continue at 50% speed' })).toBeVisible()
    await act(async () => { updates({ removeAds: true }) })
    expect(screen.queryByRole('button', { name: 'Remove ads' })).toBeNull()
    expect(screen.getByRole('button', { name: 'Claim 100% speed for your time away, without a video' })).toBeVisible()
    expect(monetization.purchase).not.toHaveBeenCalled()
  })
})

describe('OfflineProgressNotice countdown during a video', () => {
  it('does not auto-dismiss while the rewarded video is playing', async () => {
    vi.useFakeTimers()
    const dismiss = vi.fn()
    let finish
    const monetization = adsService(() => new Promise(resolve => { finish = resolve }))
    const { unmount } = render(
      <ThemeProvider mode="dark">
        <OfflineProgressNotice claimOfflineAdReward={vi.fn()} dismissOfflineProgress={dismiss} monetization={monetization} offlineProgress={summary} />
      </ThemeProvider>,
    )
    await act(async () => { screen.getByRole('button', { name: WATCH }).click() })
    await act(async () => { vi.advanceTimersByTime(30_000) })
    expect(dismiss).not.toHaveBeenCalled()
    await act(async () => { finish({ shown: true, rewarded: false }) })
    await act(async () => { vi.advanceTimersByTime(11_000) })
    expect(dismiss).toHaveBeenCalled()
    unmount()
    vi.useRealTimers()
  })
})

describe('OfflineProgressNotice fade during a video', () => {
  it('does not finish fading out while a video started in the fade window is playing', async () => {
    vi.useFakeTimers()
    const dismiss = vi.fn()
    let finish
    const monetization = adsService(() => new Promise(resolve => { finish = resolve }))
    const { unmount } = render(
      <ThemeProvider mode="dark">
        <OfflineProgressNotice claimOfflineAdReward={vi.fn()} dismissOfflineProgress={dismiss} monetization={monetization} offlineProgress={summary} />
      </ThemeProvider>,
    )
    await act(async () => { vi.advanceTimersByTime(10_100) }) // countdown done → fading
    await act(async () => { screen.getByRole('button', { name: WATCH }).click() })
    await act(async () => { vi.advanceTimersByTime(5_000) }) // well past the 400 ms fade
    expect(dismiss).not.toHaveBeenCalled()
    await act(async () => { finish({ shown: true, rewarded: false }) })
    unmount()
    vi.useRealTimers()
  })
})

const CLAIM = 'Claim 100% speed for your time away, without a video'

describe('OfflineProgressNotice layout and ad-free offer', () => {
  it('shows time away, progress made and the catch-up speed', () => {
    renderNotice({})
    expect(screen.getByRole('heading', { name: /Resumed from sleep/ })).toBeInTheDocument()
    expect(screen.getByText('2h 0m')).toBeInTheDocument()
    expect(screen.getByText('1h 0m')).toBeInTheDocument()
    expect(screen.getByRole('meter', { name: 'Offline progress speed' })).toHaveAttribute('aria-valuenow', '50')
    expect(screen.getByText('Caught up at 50% speed.')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Continue: dismiss offline progress notice' })).toHaveTextContent('Continue')
  })

  it('says when the Sleep mode cap cut the time short', () => {
    renderNotice({ offlineProgress: { elapsedRealSeconds: 6 * 3600, effectiveSeconds: 2 * 3600, capSeconds: 4 * 3600 } })
    expect(screen.getByText(/covers up to 4h 0m away/)).toBeInTheDocument()
    expect(screen.getByRole('meter', { name: 'Offline progress speed' })).toHaveAttribute('aria-valuenow', '50')
  })

  it('points at Upgrades only when the cap can be raised', () => {
    const capped = { elapsedRealSeconds: 6 * 3600, effectiveSeconds: 2 * 3600, capSeconds: 4 * 3600 }
    const { unmount } = renderNotice({ offlineProgress: capped })
    expect(screen.queryByText(/Raise the cap/)).toBeNull()
    unmount()
    renderNotice({ offlineProgress: capped, capRaisable: true })
    expect(screen.getByText(/Raise the cap in Upgrades/)).toBeInTheDocument()
  })

  it('declines with Escape while the offer is shown', async () => {
    const dismiss = vi.fn()
    renderNotice({ dismissOfflineProgress: dismiss, claimOfflineAdReward: vi.fn(), monetization: adsService(async () => ({ rewarded: true })) })
    await userEvent.keyboard('{Escape}')
    expect(dismiss).toHaveBeenCalledTimes(1)
  })

  it('names extra progress and carries the countdown alongside Continue', () => {
    renderNotice({ claimOfflineAdReward: vi.fn(), monetization: adsService(async () => ({ rewarded: true })) })
    const offer = screen.getByRole('button', { name: WATCH })
    expect(offer).toHaveTextContent('+1h 0m more progress · or keep 50%')
    expect(within(offer).getByRole('progressbar', { name: 'Time until this notice auto-dismisses' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Continue at 50% speed' })).toBeVisible()
  })

  it('keeps 50% when the offer is left to run out', async () => {
    vi.useFakeTimers()
    const dismiss = vi.fn()
    const claim = vi.fn()
    const monetization = adsService(async () => ({ shown: true, rewarded: true }))
    try {
      const { unmount } = renderNotice({ claimOfflineAdReward: claim, dismissOfflineProgress: dismiss, monetization })
      await act(async () => { vi.advanceTimersByTime(10_100) }) // countdown done → fading
      await act(async () => { vi.advanceTimersByTime(400) }) // fade done → dismissed
      expect(dismiss).toHaveBeenCalled()
      expect(claim).not.toHaveBeenCalled()
      expect(monetization.showRewarded).not.toHaveBeenCalled()
      unmount()
    } finally {
      vi.useRealTimers()
    }
  })

  it('offers an ad-free player the bonus without a video, even with no ad network', async () => {
    const claim = vi.fn()
    const monetization = {
      adsAvailable: false,
      getEntitlements: async () => ({ removeAds: false, adFree: true }),
      showRewarded: vi.fn(async () => ({ shown: false, rewarded: true, reason: 'ad_free' })),
    }
    renderNotice({ claimOfflineAdReward: claim, monetization })
    const button = await screen.findByRole('button', { name: CLAIM })
    expect(button).toHaveTextContent('Claim 100% speed')
    expect(screen.queryByRole('button', { name: WATCH })).toBeNull()
    await userEvent.click(button)
    await waitFor(() => expect(claim).toHaveBeenCalledWith(summary))
  })

  it('follows entitlement changes while open', async () => {
    let notify
    const monetization = {
      adsAvailable: false,
      getEntitlements: async () => ({ removeAds: false }),
      subscribeEntitlements: listener => { notify = listener; return () => {} },
      showRewarded: vi.fn(),
    }
    renderNotice({ claimOfflineAdReward: vi.fn(), monetization })
    await waitFor(() => expect(notify).toBeDefined())
    expect(screen.queryByRole('button', { name: CLAIM })).toBeNull()
    await act(async () => { notify({ removeAds: true }) })
    expect(screen.getByRole('button', { name: CLAIM })).toBeInTheDocument()
  })

  it('closes when the dimmed area outside the card is tapped, but not the card itself', async () => {
    const dismiss = vi.fn()
    renderNotice({ dismissOfflineProgress: dismiss })
    const card = screen.getByRole('dialog', { name: 'offline progress notice' })
    await userEvent.click(card)
    expect(dismiss).not.toHaveBeenCalled()
    await userEvent.click(card.parentElement)
    expect(dismiss).toHaveBeenCalledTimes(1)
  })
})

describe('Bit Rot Sleep receipt', () => {
  it.each([[1, 'cycle lost'], [3, 'cycles lost']])('shows %i actual losses', (bitRotLosses, label) => {
    renderNotice({ offlineProgress: { ...summary, bitRotLosses } })
    expect(screen.getByText(`Bit Rot: ${bitRotLosses} ${label} while away.`)).toBeVisible()
  })

  it('does not show a loss for an ordinary absence or an uncommitted canonical choice', () => {
    const { rerender } = renderNotice({ offlineProgress: { ...summary, bitRotLosses: 0 } })
    expect(screen.queryByText(/Bit Rot:/)).toBeNull()
    rerender(<ThemeProvider mode="dark"><OfflineProgressNotice requiredChoice offlineProgress={{ ...summary, bitRotLosses: 3 }} dismissOfflineProgress={() => {}} /></ThemeProvider>)
    expect(screen.queryByText(/Bit Rot:/)).toBeNull()
  })
})
