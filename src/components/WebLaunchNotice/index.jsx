import { useId, useLayoutEffect, useRef, useState } from 'react'
import styled from 'styled-components'
import Button from 'components/Button'
import { loadThemePreference } from 'game/storage'
import { GlobalStyle, ThemeProvider, resolveThemeMode } from 'theme'

const Dialog = styled.dialog`
  background: ${p => p.theme.color.surfaceRaised};
  border: 1px solid ${p => p.theme.color.borderStrong};
  border-radius: ${p => p.theme.radius.lg};
  color: ${p => p.theme.color.text};
  box-shadow: ${p => p.theme.shadow.md};
  max-height: calc(100% - 2rem);
  max-width: min(24rem, calc(100% - 2rem));
  margin: auto;
  overflow-y: auto;
  padding: ${p => p.theme.space.lg};
  width: 100%;

  &::backdrop { background: rgba(0, 0, 0, 0.5); }
  h1 {
    font-size: ${p => p.theme.type.scale.lg.size};
    font-family: ${p => p.theme.font.display};
    margin: 0 0 ${p => p.theme.space.sm};
  }
  p { margin: 0 0 ${p => p.theme.space.md}; line-height: 1.5; }
  button { width: 100%; min-height: 44px; }
`

// In-memory acknowledgement belongs to this document launch only. Mount the
// actual game after the notice so its opening story/recovery modals never stack.
export default function WebLaunchNotice({ children }) {
  const [dismissed, setDismissed] = useState(false)
  const dialog = useRef(null)
  const button = useRef(null)
  const titleId = useId()
  const descriptionId = useId()

  useLayoutEffect(() => {
    if (dismissed) return
    const element = dialog.current
    element.showModal()
    button.current.focus()
    return () => { if (element.open) element.close() }
  }, [dismissed])

  if (dismissed) return children

  return <ThemeProvider mode={resolveThemeMode(loadThemePreference())}>
    <GlobalStyle />
    <Dialog ref={dialog} aria-labelledby={titleId} aria-describedby={descriptionId}
      onCancel={event => { event.preventDefault(); setDismissed(true) }}>
      <h1 id={titleId}>Web version</h1>
      <p id={descriptionId}>This web version is for exploration and testing only. It may be discontinued after the official App Store and Google Play launch. Your progress may not transfer to the official apps.</p>
      <Button ref={button} type="button" variant="primary" onClick={() => setDismissed(true)}>Continue</Button>
    </Dialog>
  </ThemeProvider>
}
