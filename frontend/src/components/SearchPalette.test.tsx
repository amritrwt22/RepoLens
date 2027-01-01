/**
 * SearchPalette.test.tsx — Tests for the ⌘K palette (Task 10).
 *
 * Purpose: Prove the palette behaves like the prototype from a
 *   user's seat: indexed repos listed, typing filters by name /
 *   language / description, arrows move the active row, Enter
 *   and click choose, empty states explain themselves.
 * Working: React Testing Library renders the palette with the
 *   real sample repositories; user-event types and presses keys
 *   like a real user. Queries use roles/labels, never classes.
 * Relations: SearchPalette.tsx under test; repositories.ts
 *   supplies sample data; App.test.tsx covers Cmd+K/Esc wiring.
 */

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, test, vi } from 'vitest'

import SearchPalette from './SearchPalette'
import { sampleRepositories } from '../repositories'

describe('SearchPalette', () => {
  test('lists indexed repositories with count and footer hints', () => {
    render(<SearchPalette repositories={sampleRepositories} onClose={() => {}} />)

    expect(screen.getByRole('dialog', { name: 'Search indexed repositories' })).toBeInTheDocument()
    expect(screen.getByText('Indexed repositories')).toBeInTheDocument()
    expect(screen.getByRole('option', { name: /repolens/ })).toHaveAttribute(
      'aria-selected',
      'true',
    )
    expect(screen.getByRole('option', { name: /WorkWave-main/ })).toBeInTheDocument()
    expect(screen.getByText('2 indexed')).toBeInTheDocument()
  })

  test('typing filters by name, language and description', async () => {
    const user = userEvent.setup()
    render(<SearchPalette repositories={sampleRepositories} onClose={() => {}} />)
    const input = screen.getByRole('combobox', { name: 'Search indexed repositories' })

    // Language match: only WorkWave-main is JavaScript.
    await user.type(input, 'javascript')
    expect(screen.getByRole('option', { name: /WorkWave-main/ })).toBeInTheDocument()
    expect(screen.queryByRole('option', { name: /repolens/ })).not.toBeInTheDocument()

    // Description match: only repolens mentions citations.
    await user.clear(input)
    await user.type(input, 'cited')
    expect(screen.getByRole('option', { name: /repolens/ })).toBeInTheDocument()
    expect(screen.queryByRole('option', { name: /WorkWave-main/ })).not.toBeInTheDocument()
  })

  test('arrow keys move active row and Enter chooses it', async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()
    const onOpenRepo = vi.fn()
    render(
      <SearchPalette repositories={sampleRepositories} onClose={onClose} onOpenRepo={onOpenRepo} />,
    )
    const input = screen.getByRole('combobox', { name: 'Search indexed repositories' })
    input.focus()

    await user.keyboard('{ArrowDown}')
    expect(screen.getByRole('option', { name: /WorkWave-main/ })).toHaveAttribute(
      'aria-selected',
      'true',
    )

    // ArrowDown again wraps back to the first row.
    await user.keyboard('{ArrowDown}')
    expect(screen.getByRole('option', { name: /repolens/ })).toHaveAttribute(
      'aria-selected',
      'true',
    )

    await user.keyboard('{Enter}')
    expect(onOpenRepo).toHaveBeenCalledWith('amritrwt22', 'repolens')
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  test('clicking a row chooses it', async () => {
    const user = userEvent.setup()
    const onOpenRepo = vi.fn()
    render(
      <SearchPalette
        repositories={sampleRepositories}
        onClose={() => {}}
        onOpenRepo={onOpenRepo}
      />,
    )

    await user.click(screen.getByRole('option', { name: /WorkWave-main/ }))
    expect(onOpenRepo).toHaveBeenCalledWith('amritrwt22', 'WorkWave-main')
  })

  test('no match shows prototype empty state with the query', async () => {
    const user = userEvent.setup()
    render(<SearchPalette repositories={sampleRepositories} onClose={() => {}} />)

    await user.type(screen.getByRole('combobox'), 'zzzz')
    expect(screen.getByText('Nothing matches that search')).toBeInTheDocument()
    expect(screen.getByText(/“zzzz”/)).toBeInTheDocument()
  })

  test('nothing indexed shows its own empty state', () => {
    render(<SearchPalette repositories={[]} onClose={() => {}} />)

    expect(screen.getByText('No repositories indexed yet')).toBeInTheDocument()
    expect(screen.getByText('0 indexed')).toBeInTheDocument()
  })
})
