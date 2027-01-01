import { useEffect, useState } from 'react'
import Button, { ButtonContent } from 'components/Button'
import { getMonetizationService } from 'services/monetization'
import styled from 'styled-components'
import { Row, StatusText } from './styles'

const Tip = styled(Button)`
  min-height: 3.2rem;
  padding-block: 0.55rem;
  width: 100%;
`

const TipLabel = styled.span`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.15rem 0.45rem;
  justify-content: space-between;
  text-align: left;
  width: 100%;

  small {
    font-family: ${props => props.theme.font.mono};
    font-variant-numeric: tabular-nums;
    font-size: ${props => props.theme.type.scale.sm.size};
  }
`

const PurchaseAction = ({ kind, price, service = getMonetizationService(), onRestored }) => {
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState(null)
  if (!service.iapAvailable) return null

  const restore = kind === 'restore'
  const productKey = kind === 'sponsor' ? 'sponsorTip' : 'supportTip'
  const label = restore ? 'Restore purchases' : kind === 'sponsor' ? 'Sponsor' : 'Fund'
  const run = async () => {
    setBusy(true)
    setStatus(null)
    try {
      const result = await (restore ? service.restore() : service.purchase(productKey))
      if (result.ok) {
        if (restore) onRestored?.()
        const hasPurchases = Boolean(result.entitlements?.sandbox || result.entitlements?.removeAds || result.entitlements?.fullStack || result.entitlements?.themeBundle || result.entitlements?.themes?.length)
        setStatus({ text: restore ? (hasPurchases ? 'Purchases restored.' : 'No restorable purchases found.') : 'Thank you for supporting Tens!' })
      } else if (!result.cancelled) {
        setStatus({ error: true, text: restore ? 'Couldn’t restore purchases. Please try again.' : 'Couldn’t complete the tip. Please try again.' })
      }
    } catch {
      setStatus({ error: true, text: restore ? 'Couldn’t restore purchases. Please try again.' : 'Couldn’t complete the tip. Please try again.' })
    } finally {
      setBusy(false)
    }
  }

  if (!restore) return (
    <div>
      <Tip disabled={busy} onClick={run} type="button" variant="neutral">
        {busy ? 'Opening Store…' : <TipLabel>{label}{price && <small>{price}</small>}</TipLabel>}
      </Tip>
      {status && <StatusText $error={status.error} role="status">{status.text}</StatusText>}
    </div>
  )

  return (
    <>
      <Row>
        <Button disabled={busy} onClick={run} type="button" variant="ghost">
          <ButtonContent>{busy ? 'Restoring…' : label}</ButtonContent>
        </Button>
      </Row>
      {status && <StatusText $error={status.error} role="status">{status.text}</StatusText>}
    </>
  )
}

// A passive, price-labelled purchase; never presented in a failure or catch-up dialog.
export const RemoveAdsOffer = ({ service: suppliedService }) => {
  const [defaultService] = useState(getMonetizationService)
  const service = suppliedService ?? defaultService
  const [offer, setOffer] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(false)
  useEffect(() => {
    let active = true
    let revision = 0
    const refresh = async () => {
      const token = ++revision
      try {
        const availability = await service.getRemoveAdsOffer()
        const prices = availability === 'available' ? await service.getPrices(['removeAds']) : {}
        if (active && token === revision) setOffer({ availability, price: prices.removeAds })
      } catch {
        if (active && token === revision) setOffer(null)
      }
    }
    const unsubscribe = service.subscribeEntitlements?.(() => { void refresh() })
    void refresh()
    return () => { active = false; unsubscribe?.() }
  }, [service])

  if (offer?.availability === 'owned') return <StatusText>Ad-free rewards unlocked.</StatusText>
  if (offer?.availability !== 'available' || !offer.price) return null
  const purchase = async () => {
    setBusy(true)
    setError(false)
    try {
      const result = await service.purchase('removeAds')
      if (result.ok && result.entitlements?.removeAds) setOffer({ availability: 'owned' })
      else if (!result.cancelled) setError(true)
    } catch { setError(true) }
    finally { setBusy(false) }
  }
  return (
    <div>
      <p>Claim optional rewarded bonuses without watching videos.</p>
      <Tip disabled={busy} onClick={purchase} type="button" variant="neutral">
        {busy ? 'Opening Store…' : <TipLabel>Remove ads <small>{offer.price}</small></TipLabel>}
      </Tip>
      {error && <StatusText $error role="status">Couldn’t complete the purchase. Please try again.</StatusText>}
    </div>
  )
}

export default PurchaseAction
