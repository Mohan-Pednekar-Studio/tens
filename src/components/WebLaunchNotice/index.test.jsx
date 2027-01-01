import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { StrictMode } from 'react'
import WebLaunchNotice from './index'

const copy = 'This web version is for exploration and testing only. It may be discontinued after the official App Store and Google Play launch. Your progress may not transfer to the official apps.'

// jsdom supplies HTMLDialogElement but not browser top-layer methods. The
// production browser integration independently exercises real showModal/focus.
beforeEach(() => {
  Object.defineProperties(HTMLDialogElement.prototype, {
    showModal: { configurable: true, value() { this.setAttribute('open', '') } },
    close: { configurable: true, value() { this.removeAttribute('open') } },
  })
})
afterEach(() => {
  cleanup()
  delete HTMLDialogElement.prototype.showModal
  delete HTMLDialogElement.prototype.close
})

test('shows the launch notice once per mount and opens the game only after dismissal', () => {
  const launch = () => render(<StrictMode><WebLaunchNotice><main>Game</main></WebLaunchNotice></StrictMode>)
  const first = launch()
  const dialog = screen.getByRole('dialog', { name: 'Web version' })
  expect(dialog).toHaveAccessibleDescription(copy)
  expect(screen.queryByRole('main')).not.toBeInTheDocument()
  const button = screen.getByRole('button', { name: 'Continue' })
  expect(button).toHaveFocus()
  fireEvent.click(button)
  expect(screen.getByRole('main')).toHaveTextContent('Game')
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  first.unmount()
  launch()
  expect(screen.getByRole('dialog', { name: 'Web version' })).toHaveAccessibleDescription(copy)
  expect(screen.queryByRole('main')).not.toBeInTheDocument()
})

test('the browser cancel action also dismisses without touching gameplay data', () => {
  localStorage.setItem('tens_game_state', 'existing-progress')
  render(<WebLaunchNotice><main>Game</main></WebLaunchNotice>)
  const dialog = screen.getByRole('dialog', { name: 'Web version' })
  fireEvent(dialog, new Event('cancel', { bubbles: true, cancelable: true }))
  expect(screen.getByRole('main')).toBeInTheDocument()
  expect(localStorage.getItem('tens_game_state')).toBe('existing-progress')
})
