/**
 * Topbar.test.tsx — Tests for the Topbar component.
 *
 * Purpose:
 *   Prove the topbar shows the brand, links and theme toggle the
 *   way a user sees them, and that clicking the toggle reports
 *   the click upward to App (Topbar owns no theme state itself).
 *
 * Working:
 *   React Testing Library renders <Topbar /> into jsdom's fake
 *   page. Queries find elements by role and accessible name —
 *   the same information a screen reader (and roughly a sighted
 *   user) uses — never by CSS class or internal structure.
 *   user-event simulates a real click. Assertions use jest-dom
 *   matchers (toBeInTheDocument, toHaveAttribute) registered in
 *   src/test/setup.ts. If the component's internals are refactored
 *   but the user-visible behaviour stays, these tests still pass;
 *   if a user-facing behaviour breaks, they fail. That is the
 *   Testing Library philosophy.
 *
 * Responsibilities:
 *   - Brand: cat logo image + RepoLens name.
 *   - Links: Gallery, About, GitHub (external, new tab).
 *   - Toggle: correct label per theme, click calls handler.
 *
 * Relations:
 *   Topbar.tsx is the component under test.
 *   App.test.tsx covers App + Topbar wired together.
 */

// render: mount a component into the fake page.
// screen: query the whole fake page for elements.
import { render, screen } from '@testing-library/react'
// userEvent: simulate real user interactions (click, type, tab)
// with the same event sequence a browser produces.
import userEvent from '@testing-library/user-event'
// Vitest functions, imported explicitly (globals: false).
// vi creates fake functions (spies) we can assert on.
import { describe, expect, test, vi } from 'vitest'

// The component under test.
import Topbar from './Topbar'

describe('Topbar', () => {
  test('shows the cat logo and RepoLens name', () => {
    // Arrange: render in dark theme with a do-nothing handler.
    render(<Topbar theme="dark" onToggleTheme={() => {}} />)

    // The logo is found by its alt text, exactly how a screen
    // reader announces it. toBeInTheDocument is a jest-dom matcher.
    expect(screen.getByAltText('RepoLens neon cat logo')).toBeInTheDocument()
    expect(screen.getByText('RepoLens')).toBeInTheDocument()
  })

  test('shows Gallery, About and GitHub links', () => {
    render(<Topbar theme="dark" onToggleTheme={() => {}} />)

    // getByRole('link', { name }) finds an <a> by its visible
    // text. If a link is renamed or removed, this fails.
    expect(screen.getByRole('link', { name: 'Gallery' })).toHaveAttribute('href', '#gallery')
    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('href', '#about')

    // GitHub is external: correct URL, opens in a new tab.
    const github = screen.getByRole('link', { name: 'GitHub' })
    expect(github).toHaveAttribute('href', 'https://github.com/amritrwt22/RepoLens')
    expect(github).toHaveAttribute('target', '_blank')
  })

  test('in dark theme the toggle offers switching to light', () => {
    render(<Topbar theme="dark" onToggleTheme={() => {}} />)

    // The button's accessible name is its aria-label. In dark
    // mode it must offer light, and aria-pressed must be false
    // (light theme is not active).
    const toggle = screen.getByRole('button', { name: 'Switch to light theme' })
    expect(toggle).toHaveAttribute('aria-pressed', 'false')
  })

  test('in light theme the toggle offers switching to dark', () => {
    render(<Topbar theme="light" onToggleTheme={() => {}} />)

    const toggle = screen.getByRole('button', { name: 'Switch to dark theme' })
    expect(toggle).toHaveAttribute('aria-pressed', 'true')
  })

  test('clicking the toggle calls onToggleTheme', async () => {
    // vi.fn() creates a spy: a fake function that records calls.
    const onToggleTheme = vi.fn()
    render(<Topbar theme="dark" onToggleTheme={onToggleTheme} />)

    // userEvent.setup() creates a simulated user; click() is
    // async because real clicks produce a sequence of events.
    const user = userEvent.setup()
    await user.click(screen.getByRole('button', { name: 'Switch to light theme' }))

    // Topbar's only job on click is reporting upward to App.
    expect(onToggleTheme).toHaveBeenCalledTimes(1)
  })
})
