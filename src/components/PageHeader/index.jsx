import { AttentionDot } from 'components/AppNav/AttentionDot'
import { NAV_UTILITIES } from 'components/AppNav/groups'
import Button, { VisuallyHidden } from 'components/Button'
import SpeedDetailsPopover from 'components/SpeedDetailsPopover'
import { createContext, useCallback, useContext, useId, useLayoutEffect, useRef, useState } from 'react'
import styled, { css, useTheme } from 'styled-components'
import { gameOnly } from 'theme/game'

// One page-header structure for every screen: a centered display-font title, an optional muted
// subtitle/extra line(s), then (optionally) a full-width row of icon + label sub-tabs — the layout
// Challenges established. Pages never hand-roll their own <h1>.

const Header = styled.header`
  align-items: center;
  color: ${props => props.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  text-align: center;
  width: 100%;
`

// Game styles: an all-caps, glowing banner title with a tapered frame rule underneath.
const gameTitle = gameOnly`
  color: ${p => p.theme.game.heading};
  letter-spacing: 0.08em;
  text-shadow: 0 2px 0 ${p => p.theme.game.depth}, 0 0 14px color-mix(in srgb, ${p => p.theme.game.glow} 55%, transparent);
  text-transform: uppercase;

  &::after {
    background: linear-gradient(90deg, transparent, ${p => p.theme.game.frame}, ${p => p.theme.game.glow}, ${p => p.theme.game.frame}, transparent);
    border-radius: 2px;
    content: '';
    display: block;
    height: 3px;
    margin: 0.35rem auto 0.15rem;
    width: min(14rem, 70%);
  }
`

export const PageTitle = styled.h1`
  font-family: ${props => props.theme.font.display};
  font-size: 1.5rem;
  font-weight: 700;
  line-height: 1.2;
  margin: 0;
  min-width: 0;
  overflow-wrap: anywhere;
  ${gameTitle}
`

const TitleRow = styled.div`
  align-items: center;
  display: grid;
  /* With both a neighbor and "?" on the right, the sides flex so a phone-width title stays on one line. */
  grid-template-columns: ${p => p.$wide ? 'minmax(36px, 1fr) auto minmax(68px, 1fr)' : '44px minmax(0, 1fr) 44px'};
  width: 100%;

  > h1 { grid-column: 2; grid-row: 1; }
  ${p => p.$wide && '> button, > div > button { width: 36px; }'}

  /* Compact layouts: settings and help sit at the two ends of the title's own row. */
  ${p => p.$utility && css`
    grid-template-columns: minmax(${p.$neighbors ? 88 : 44}px, 1fr) minmax(0, auto) minmax(${p.$neighbors ? 88 : 44}px, 1fr);
    margin-inline: -0.5rem;
    /* The 44px row is taller than the title, so give back a little of the gap below it. */
    margin-bottom: -2px;
    width: calc(100% + 1rem);

    > h1 { font-size: clamp(1.1rem, 5vw, 1.5rem); letter-spacing: 0.02em; }

    @media (max-width: 359px) {
      grid-template-columns: minmax(${p.$neighbors ? 80 : 44}px, 1fr) minmax(0, auto) minmax(${p.$neighbors ? 80 : 44}px, 1fr);
      > h1 { font-size: 1rem; }
      > div > [data-page-neighbor] { width: 36px; }
    }
  `}
`

// One end of a compact title row: page arrows stay at the screen edges (the swipe icon flies in
// from there), with the utility button just inside.
const TitleSide = styled.div`
  display: flex;
  align-items: center;
  justify-content: ${p => p.$start ? 'flex-start' : 'flex-end'};
  grid-column: ${p => p.$start ? 1 : 3};
  grid-row: 1;

  > [data-page-neighbor] { width: 44px; }
`

const NeighborButton = styled.button`
  appearance: none;
  position: relative;
  background: transparent;
  border: 0;
  border-radius: 0.7rem;
  color: inherit;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font: inherit;
  grid-column: ${p => p.$previous ? 1 : 3};
  grid-row: 1;
  height: 44px;
  padding: 0;
  width: 44px;

  [data-page-neighbor-icon] { opacity: 0.75; }
  &:hover [data-page-neighbor-icon], &:focus-visible [data-page-neighbor-icon] { opacity: 1; }
  [data-swipe-icon-hidden] { visibility: hidden; }
  &:focus-visible { outline: 2px solid ${p => p.theme.color.accent}; outline-offset: -2px; }
`

const NeighborChevron = styled.span`
  border: solid currentColor;
  border-width: 0 1.5px 1.5px 0;
  flex: 0 0 6px;
  height: 6px;
  opacity: 0.55;
  transform: rotate(${p => p.$previous ? '135deg' : '-45deg'});
`

const TitleIcon = styled.span`
  font-size: 0.82em;
  margin-inline-end: 0.36em;
  vertical-align: 0.04em;
  &[data-swipe-icon-hidden] { visibility: hidden; }
`

const TitleGlyph = styled.span`
  display: inline-block;
  position: relative;
  & > [data-nav-attention] { right: .1em; top: -.15em; }
`

const HeaderAttentionDot = styled(AttentionDot)`
  &[data-swipe-attention-hidden] { visibility: hidden; }
`

const ScreenDot = ({ signal }) => {
  const theme = useTheme()
  if (!signal?.level) return null
  return <HeaderAttentionDot $header $dark={theme.mode === 'dark'} $emphasis={signal.level} $weight={signal.weight} data-nav-attention aria-hidden="true" />
}

// The existing title icon doubles as a small, keyboard-accessible Easter-egg control.
const TitleIconButton = styled.button`
  appearance: none;
  background: transparent;
  border: 0;
  border-radius: 0.25rem;
  color: inherit;
  cursor: pointer;
  font: inherit;
  padding: 0;
  &:focus-visible { outline: 2px solid currentColor; }
`

export const PageSubtitle = styled.p`
  color: ${props => props.theme.color.textMuted};
  font-size: 0.9rem;
  margin: 0;
`

// True inside a tab group (Progress) whose own header already shows the section title: a nested
// page then keeps its heading for screen readers only, so the visible title never repeats.
export const NestedPageContext = createContext(false)
export const PageIconContext = createContext(undefined)
export const PageNeighborContext = createContext(null)

const Neighbor = ({ page, previous = false, onNavigate, attention }) => {
  if (!page?.icon) return null
  const name = page.title ?? page.label
  return (
    <NeighborButton
      $previous={previous}
      aria-label={`${previous ? 'Previous' : 'Next'} screen: ${name}`}
      data-page-neighbor={previous ? 'previous' : 'next'}
      aria-description={attention?.level ? `Action available on a screen to the ${previous ? 'left' : 'right'}` : undefined}
      onClick={onNavigate ? event => onNavigate(previous ? -1 : 1, event.detail === 0 ? event.currentTarget : null) : undefined}
      title={name}
      type="button"
    >
      {previous && <NeighborChevron $previous aria-hidden="true" data-page-neighbor-chevron="" />}
      <span aria-hidden="true" data-page-neighbor-icon="">{page.icon}</span>
      <ScreenDot signal={attention} />
      {!previous && <NeighborChevron aria-hidden="true" data-page-neighbor-chevron="" />}
    </NeighborButton>
  )
}

// "How it works": the screen's nouns, verbs and how they feed each other, one line each. A "?" in the
// header's top-right corner keeps it available after the one-time guides without adding text to the screen.
const HelpButton = styled.button`
  appearance: none;
  background: transparent;
  border: 0;
  border-radius: 50%;
  color: ${p => p.theme.color.textMuted};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 ${p => p.$utility ? 44 : 32}px;
  font: inherit;
  height: 44px;
  padding: 0;
  width: ${p => p.$utility ? 44 : 32}px;

  > span {
    border: 1.5px solid currentColor;
    border-radius: 50%;
    display: grid;
    place-items: center;
    width: 1.5rem;
    height: 1.5rem;
    font-size: 0.9rem;
    font-weight: 700;
    line-height: 1;
  }
  &:hover, &[aria-expanded='true'] { color: ${p => p.theme.color.text}; }
  &[aria-current='page'] { color: ${p => p.theme.color.accent}; }
  &:focus-visible { outline: 2px solid ${p => p.theme.color.accent}; outline-offset: -2px; }
`

const TitleEnd = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  grid-column: 3;
  grid-row: 1;
`

// Used where the title itself is hidden, so the "?" still sits in the top-right corner.
const HelpRow = styled.div`
  display: flex;
  justify-content: flex-end;
  width: 100%;
`

const ManualLink = styled(Button)`
  margin-top: 0.6rem;
  width: 100%;
`

const HelpList = styled.dl`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 0.4rem 0.7rem;
  margin: 0;

  dt { font-weight: 700; }
  dd { margin: 0; color: ${props => props.theme.color.textMuted}; }
`

const PageHelp = ({ items, utility = false, onOpenManual }) => {
  const [open, setOpen] = useState(false)
  const buttonRef = useRef(null)
  const id = useId()
  const close = useCallback(() => setOpen(false), [])
  return (
    <>
      <HelpButton ref={buttonRef} type="button" $utility={utility} data-utility={utility ? 'help' : undefined} aria-label="How it works" title="How it works" aria-haspopup="dialog" aria-expanded={open} aria-controls={open ? id : undefined} onClick={() => setOpen(value => !value)}>
        <span aria-hidden="true">?</span>
      </HelpButton>
      {open && (
        <SpeedDetailsPopover anchorRef={buttonRef} id={id} onClose={close} title="How it works">
          <HelpList>
            {items.map(([term, text]) => [<dt key={`${term}-term`}>{term}</dt>, <dd key={`${term}-text`}>{text}</dd>])}
          </HelpList>
          {onOpenManual && <ManualLink type="button" variant="neutral" aria-label="open manual" onClick={event => { close(); onOpenManual(event) }}>Open Manual</ManualLink>}
        </SpeedDetailsPopover>
      )}
    </>
  )
}

// Compact layouts provide this; headers then carry the utility buttons. Wide layouts keep them in the rail.
export const PageUtilityContext = createContext(null)

const UTILITY = Object.fromEntries(NAV_UTILITIES.map(item => [item.id, item]))

// A keyboard or assistive-tech activation unmounts the header holding the button, so the destination's
// matching button takes focus once it mounts.
let utilityLanding = null

const Utility = ({ id, currentPage, onNavigate }) => {
  const item = UTILITY[id]
  const ref = useRef(null)
  useLayoutEffect(() => {
    if (utilityLanding !== id || currentPage !== id) return
    utilityLanding = null
    if (document.activeElement === document.body) ref.current.focus({ preventScroll: true })
  })
  return (
    <HelpButton ref={ref} type="button" $utility data-utility={id} aria-label={item.ariaLabel} title={item.label}
      aria-current={currentPage === id ? 'page' : undefined}
      onClick={event => { utilityLanding = event.detail === 0 ? id : null; onNavigate(id) }}>
      <span aria-hidden="true">{item.icon}</span>
    </HelpButton>
  )
}

// Dev Mode (internal builds only) is offered beside the gear on Settings and itself, so it never
// narrows any other screen's title.
const StartUtilities = ({ utilities }) => <>
  <Utility id="settings" {...utilities} />
  {utilities.showDev && ['settings', 'dev'].includes(utilities.currentPage) && <Utility id="dev" {...utilities} />}
</>

// One "?" per screen: the screen's own "How it works" (which links to the Manual), else the Manual.
const EndUtility = ({ utilities, help }) => help
  ? <PageHelp utility items={help} onOpenManual={event => { utilityLanding = event.detail === 0 ? 'info' : null; utilities.onNavigate('info') }} />
  : <Utility id="info" {...utilities} />

/**
 * @param {object} props
 * @param {string} props.title
 * @param {string} [props.icon] decorative screen icon
 * @param {boolean} [props.hidden] keep the h1 for screen readers only, except in a compact view with its own icon
 * @param {import('react').ReactNode} [props.children] subtitle / extra header lines
 * @param {[string, string][]} [props.help] term / explanation pairs behind the corner "?" button
 */
const PageHeader = ({ title, icon, hidden = false, children, iconAction, help }) => {
  const nested = useContext(NestedPageContext)
  const inheritedIcon = useContext(PageIconContext)
  const neighbors = useContext(PageNeighborContext)
  const utilities = useContext(PageUtilityContext)
  const titleRef = useRef(null)
  const focusSource = neighbors?.focusSource
  const clearFocus = neighbors?.clearFocus
  useLayoutEffect(() => {
    // In the live view only. The destination may mount after navigation if it
    // was lazy; do not move pointer/touch focus or scroll the pane.
    if (!focusSource || !titleRef.current) return
    if (document.activeElement === document.body || document.activeElement === focusSource) {
      titleRef.current.focus({ preventScroll: true })
    }
    clearFocus?.()
  }, [focusSource, clearFocus])
  const titleIcon = icon ?? inheritedIcon
  if (nested) {
    return (
      <>
        <VisuallyHidden as="h2">{title}</VisuallyHidden>
        {children && <Header>{children}</Header>}
      </>
    )
  }
  // A standalone compact view still needs to identify itself when a status bar appears:
  // its fixed group tab cannot identify this screen in place of the header.
  // With utility buttons the title row exists anyway, so the title stays visible in it.
  if (hidden && !inheritedIcon && !utilities) {
    const hiddenTitle = <VisuallyHidden as="h1">{title}</VisuallyHidden>
    return help ? <HelpRow>{hiddenTitle}<PageHelp items={help} /></HelpRow> : hiddenTitle
  }
  const glyph = titleIcon && <TitleGlyph aria-hidden="true" data-page-title-glyph="">
    <TitleIcon data-page-title-icon="">{titleIcon}</TitleIcon>
    <ScreenDot signal={neighbors?.currentAttention} />
  </TitleGlyph>
  const heading = (
    <PageTitle ref={titleRef} aria-description={neighbors?.currentAttention?.level ? "Action available on this screen" : undefined} aria-label={iconAction ? title : undefined} tabIndex={neighbors ? -1 : undefined}>
      {glyph && (iconAction
        ? <TitleIconButton type="button" aria-label={iconAction.label} onClick={iconAction.activate}>{glyph}</TitleIconButton>
        : glyph)}
      {title}
    </PageTitle>
  )
  const hasNeighbors = Boolean(neighbors?.previous?.icon || neighbors?.next?.icon)
  if (utilities) {
    return (
      <Header>
        <TitleRow $utility $neighbors={hasNeighbors}>
          <TitleSide $start>
            {hasNeighbors && <Neighbor page={neighbors.previous} previous onNavigate={neighbors.onNavigate} attention={neighbors.previousAttention} />}
            <StartUtilities utilities={utilities} />
          </TitleSide>
          {heading}
          <TitleSide>
            <EndUtility utilities={utilities} help={help} />
            {hasNeighbors && <Neighbor page={neighbors.next} onNavigate={neighbors.onNavigate} attention={neighbors.nextAttention} />}
          </TitleSide>
        </TitleRow>
        {children}
      </Header>
    )
  }
  return (
    <Header>
      {hasNeighbors || help ? (
        <TitleRow $wide={Boolean(help && hasNeighbors)}>
          {hasNeighbors && <Neighbor page={neighbors.previous} previous onNavigate={neighbors.onNavigate} attention={neighbors.previousAttention} />}
          {heading}
          {help ? (
            <TitleEnd>
              {hasNeighbors && <Neighbor page={neighbors.next} onNavigate={neighbors.onNavigate} attention={neighbors.nextAttention} />}
              <PageHelp items={help} />
            </TitleEnd>
          ) : <Neighbor page={neighbors.next} onNavigate={neighbors.onNavigate} attention={neighbors.nextAttention} />}
        </TitleRow>
      ) : heading}
      {children}
    </Header>
  )
}

// Tabs size to their content and grow to fill the row when they fit. When they don't, the row
// scrolls sideways (scrollbar hidden), the selected tab is scrolled to the centre, and a soft edge
// fade marks each side that has more tabs.
const FADE = '1.5rem'
const fadeMask = ({ $fadeStart, $fadeEnd }) => {
  if (!$fadeStart && !$fadeEnd) return null
  const mask = `linear-gradient(to right, ${$fadeStart ? `transparent, #000 ${FADE}` : '#000'}, ${$fadeEnd ? `#000 calc(100% - ${FADE}), transparent` : '#000'})`
  return css`
    mask-image: ${mask};
    -webkit-mask-image: ${mask};
  `
}

// The scroll box clips overflow, so 4px of inner padding (cancelled by a negative margin) keeps
// the tabs' 2px + 2px-offset focus ring visible.
const TabBar = styled.div`
  box-sizing: border-box;
  display: flex;
  gap: 0.5rem;
  margin: -4px;
  padding: 4px;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  position: relative;
  scroll-snap-type: x proximity;
  scrollbar-width: none;
  width: calc(100% + 8px);
  ${fadeMask}

  &::-webkit-scrollbar {
    display: none;
  }
`

const TabButton = styled(Button)`
  flex: 1 0 auto;
  font-size: 0.95rem;
  gap: 0.4rem;
  padding-inline: 0.9rem;
  position: relative;
  scroll-snap-align: center;
  white-space: nowrap;
`

const prefersReducedMotion = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

/**
 * Sub-tabs under a PageHeader (roving tabindex, Arrow/Home/End keys).
 * @param {object} props
 * @param {string} props.label tablist aria-label
 * @param {{ id: string, label: string, icon?: string, ariaLabel?: string, title?: string, adornment?: import('react').ReactNode, describedBy?: string, tabId?: string }[]} props.tabs
 * @param {string} props.value active tab id
 * @param {(id: string) => void} props.onChange
 * @param {string} [props.panelId] id of the tabpanel the tabs control
 */
export const PageTabs = ({ label, tabs, value, onChange, panelId }) => {
  const refs = useRef([])
  const barRef = useRef(null)
  const [fade, setFade] = useState({ start: false, end: false })
  const activeIndex = tabs.findIndex(item => item.id === value)

  useLayoutEffect(() => {
    const bar = barRef.current
    if (!bar) return undefined
    const update = () => {
      const max = bar.scrollWidth - bar.clientWidth
      const start = max > 1 && bar.scrollLeft > 1
      const end = max > 1 && bar.scrollLeft < max - 1
      setFade(current => (current.start === start && current.end === end ? current : { start, end }))
    }
    update()
    bar.addEventListener('scroll', update, { passive: true })
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(update)
    observer?.observe(bar)
    // Tab contents (badges, dots) can change width without resizing the bar itself.
    for (const tab of refs.current) if (tab) observer?.observe(tab)
    return () => {
      bar.removeEventListener('scroll', update)
      observer?.disconnect()
    }
  }, [tabs.length])

  // Centre the selected tab inside the row only (never scrolls the page itself).
  const scrolledOnce = useRef(false)
  useLayoutEffect(() => {
    const bar = barRef.current
    const tab = refs.current[activeIndex]
    if (!bar || !tab || bar.scrollWidth <= bar.clientWidth) return
    const left = tab.offsetLeft - (bar.clientWidth - tab.offsetWidth) / 2
    const behavior = scrolledOnce.current && !prefersReducedMotion() ? 'smooth' : 'auto'
    scrolledOnce.current = true
    if (typeof bar.scrollTo === 'function') bar.scrollTo({ left, behavior })
    else bar.scrollLeft = left
  }, [activeIndex, tabs.length])

  const handleKey = (event, index) => {
    const last = tabs.length - 1
    const next = { ArrowLeft: index === 0 ? last : index - 1, ArrowRight: index === last ? 0 : index + 1, Home: 0, End: last }[event.key]
    if (!Number.isInteger(next)) return
    event.preventDefault()
    refs.current[next]?.focus()
    onChange(tabs[next].id)
  }
  return (
    <TabBar ref={barRef} $fadeEnd={fade.end} $fadeStart={fade.start} role="tablist" aria-label={label}>
      {tabs.map((item, index) => {
        const active = item.id === value
        return (
          <TabButton
            key={item.id}
            ref={node => { refs.current[index] = node }}
            aria-controls={panelId}
            aria-describedby={item.describedBy}
            aria-label={item.ariaLabel}
            aria-selected={active}
            id={item.tabId}
            onClick={() => onChange(item.id)}
            onKeyDown={event => handleKey(event, index)}
            role="tab"
            tabIndex={active ? 0 : -1}
            title={item.title}
            type="button"
            variant={active ? 'plain' : 'neutral'}
          >
            {item.icon && <span aria-hidden="true">{item.icon}</span>}
            {item.label}
            {item.adornment}
          </TabButton>
        )
      })}
    </TabBar>
  )
}

export default PageHeader
