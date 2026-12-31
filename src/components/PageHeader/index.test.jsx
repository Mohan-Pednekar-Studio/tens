import { fireEvent, render, screen } from '@testing-library/react'
import PageHeader, { PageUtilityContext } from 'components/PageHeader'
import { ThemeProvider } from 'theme'

const show = (header, utilities) => render(
  <ThemeProvider mode="dark">
    <PageUtilityContext.Provider value={utilities}>{header}</PageUtilityContext.Provider>
  </ThemeProvider>,
)
const names = () => screen.getAllByRole('button').map(button => button.getAttribute('aria-label'))

test('a compact title row carries settings and the manual', () => {
  const onNavigate = vi.fn()
  show(<PageHeader title="Stats" />, { currentPage: 'stats', onNavigate, showDev: true })
  expect(names()).toEqual(['open settings', 'open manual'])
  fireEvent.click(screen.getByRole('button', { name: 'open manual' }))
  expect(onNavigate).toHaveBeenCalledWith('info')
})

test('a screen with its own help has one "?", which links the Manual', () => {
  const onNavigate = vi.fn()
  show(<PageHeader hidden title="Byte Factory" help={[['Tier', 'A generator.']]} />, { currentPage: 'game', onNavigate, showDev: false })
  expect(names()).toEqual(['open settings', 'How it works'])
  expect(screen.getByRole('heading', { name: 'Byte Factory' })).toBeVisible()
  fireEvent.click(screen.getByRole('button', { name: 'How it works' }))
  fireEvent.click(screen.getByRole('button', { name: 'open manual' }))
  expect(onNavigate).toHaveBeenCalledWith('info')
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
})

test('Dev Mode is offered beside the gear on Settings only when available', () => {
  show(<PageHeader title="Settings" />, { currentPage: 'settings', onNavigate: vi.fn(), showDev: true })
  expect(names()).toEqual(['open settings', 'open dev mode', 'open manual'])
  expect(screen.getByRole('button', { name: 'open settings' })).toHaveAttribute('aria-current', 'page')
})

test('without the compact context the header has no utility buttons', () => {
  show(<PageHeader title="Stats" />, null)
  expect(screen.queryByRole('button')).not.toBeInTheDocument()
})
