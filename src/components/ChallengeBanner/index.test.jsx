import { render, screen, within } from '@testing-library/react'
import { ThemeProvider } from 'theme'
import { applyAutobuyerMilestones, createInitialGameState, enterChallenge, tickGame } from 'game/engine'
import ChallengeBanner from './index'

test.each(['dark', 'light'])('Bit Rot Foundry hint follows actual repeated losses (%s)', mode => {
  const initial = createInitialGameState()
  const start = enterChallenge('F9')(applyAutobuyerMilestones({
    ...initial, intro: { ...initial.intro, mainGameUnlocked: true },
    purge: { ...initial.purge, count: 45 },
  }))
  const banner = state => <ThemeProvider mode={mode}><ChallengeBanner state={state} onExit={() => {}} /></ThemeProvider>
  const hint = 'Try growing your Foundry.'
  const { rerender } = render(banner(start))
  const surface = within(screen.getByRole('region', { name: 'active challenge banner' }))
  expect(surface.getByRole('button', { name: 'F9 Bit Rot details' })).toBeVisible()
  expect(surface.queryByText(hint)).not.toBeInTheDocument()
  const once = tickGame(120)(start)
  rerender(banner(once))
  expect(surface.getByText(/1 cycle lost this attempt/)).toBeVisible()
  expect(surface.queryByText(hint)).not.toBeInTheDocument()
  const twice = tickGame(120)(once)
  rerender(banner(twice))
  expect(surface.getByText(/2 cycles lost this attempt/)).toBeVisible()
  expect(surface.getByText(hint)).toBeVisible()
  expect(surface.getByLabelText('challenge status: ' + hint)).toBeVisible()
  rerender(banner({ ...twice, intro: { ...twice.intro, unlockedDiskSteps: 2 } }))
  expect(surface.queryByText(hint)).not.toBeInTheDocument()
})
