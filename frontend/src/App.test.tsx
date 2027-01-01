/**
 * App.test.tsx — Tests for the App shell wired end to end.
 *
 * Purpose:
 *   Prove the whole theme flow a user experiences: page starts
 *   dark, clicking the topbar toggle switches to light (visible
 *   text, <html> attribute and saved choice all change), clicking
 *   again switches back. Also proves a saved light choice is
 *   restored on load.
 *
 * Working:
 *   Unlike Topbar.test.tsx (component alone, fake handler), this
 *   renders the real <App /> with real state, real theme.ts
 *   helpers and jsdom localStorage. React Testing Library finds
 *   the toggle by its accessible name, user-event clicks it, and
 *   assertions check the three places the theme must agree:
 *   the placeholder card text, data-theme on <html> (what CSS
 *   recolours from), and localStorage (what the next reload
 *   reads). If any wire between App, Topbar and theme.ts breaks,
 *   this test fails even though each piece alone might pass.
 *
 * Responsibilities:
 *   - Default dark on first visit.
 *   - Toggle click flips dark → light → dark, everywhere.
 *   - Saved light theme restored on load.
 *
 * Relations:
 *   App.tsx is the component under test; it renders Topbar and
 *   calls theme.ts helpers. theme.test.ts and
 *   components/Topbar.test.tsx cover the pieces in isolation.
 */

// render + screen: mount App into the fake page, query it.
import { render, screen } from '@testing-library/react'
// userEvent: simulate real clicks.
import userEvent from '@testing-library/user-event'
// Vitest functions, imported explicitly (globals: false).
// beforeEach resets storage/attribute between tests.
import { beforeEach, describe, expect, test } from 'vitest'

// The root component under test.
import App from './App'

// Same key theme.ts writes; duplicated so a rename fails loudly
// here too (index.html's pre-paint script must change with it).
const STORAGE_KEY = 'repolens-theme'

// Clean fake-browser state before each test: no saved theme, no
// leftover data-theme attribute from a previous test's App.
beforeEach(() => {
  window.localStorage.clear()
  delete document.documentElement.dataset.theme
})

describe('App theme flow', () => {
  test('starts in dark theme on first visit', () => {
    render(<App />)

    // Placeholder card announces the live theme; the toggle
    // offers light; <html> carries data-theme="dark" for CSS.
    expect(screen.getByRole('heading', { name: /understand/ })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Switch to light theme' })).toBeInTheDocument()
    expect(document.documentElement.dataset.theme).toBe('dark')
  })

  test('clicking the toggle switches to light and remembers it', async () => {
    const user = userEvent.setup()
    render(<App />)

    // Act: user clicks the sun button in the topbar.
    await user.click(screen.getByRole('button', { name: 'Switch to light theme' }))

    // Assert all three places agree on light: visible text,
    // <html> attribute (CSS recolour), saved choice (reload).
    // The toggle now offers switching back to dark.
    expect(screen.getByRole('button', { name: 'Switch to dark theme' })).toBeInTheDocument()
    expect(document.documentElement.dataset.theme).toBe('light')
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe('light')
    expect(screen.getByRole('button', { name: 'Switch to dark theme' })).toBeInTheDocument()
  })

  test('clicking the toggle twice returns to dark', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: 'Switch to light theme' }))
    await user.click(screen.getByRole('button', { name: 'Switch to dark theme' }))

    expect(screen.getByRole('heading', { name: /understand/ })).toBeInTheDocument()
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe('dark')
  })

  test('restores a saved light theme on load', () => {
    // Arrange: previous visit saved light.
    window.localStorage.setItem(STORAGE_KEY, 'light')

    render(<App />)

    // First render is already light — no dark flash, no click.
    expect(screen.getByRole('button', { name: 'Switch to dark theme' })).toBeInTheDocument()
    expect(document.documentElement.dataset.theme).toBe('light')
  })

  test('Cmd+K opens search palette, Esc closes it, trigger reopens', async () => {
    const user = userEvent.setup()
    render(<App />)

    // Closed at first: no dialog on the page.
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    // Cmd+K opens the palette dialog.
    await user.keyboard('{Meta>}k{/Meta}')
    expect(screen.getByRole('dialog', { name: 'Search indexed repositories' })).toBeInTheDocument()

    // Esc closes it again.
    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    // Topbar search trigger (desktop box is first) reopens it.
    await user.click(screen.getAllByRole('button', { name: 'Search indexed repositories' })[0])
    expect(screen.getByRole('dialog', { name: 'Search indexed repositories' })).toBeInTheDocument()
  })
})
