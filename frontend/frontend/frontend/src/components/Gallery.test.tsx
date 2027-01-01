/**
 * Gallery.test.tsx — Gallery + RepoCard behaviour tests (Task 8).
 * Covers: heading/count, Add repo card first, repo cards render
 * title/description/stars, card click reports owner/repo, Add
 * click reports, empty state with its button.
 */
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, test, vi } from 'vitest'
import Gallery from './Gallery'
import { sampleRepositories } from '../repositories'

describe('Gallery', () => {
  test('renders heading, count, Add repo first, then repo cards', () => {
    render(<Gallery repositories={sampleRepositories} />)
    expect(screen.getByRole('heading', { name: 'Indexed repositories' })).toBeInTheDocument()
    expect(screen.getByText('2 repositories')).toBeInTheDocument()
    const buttons = screen.getAllByRole('button')
    expect(buttons[0]).toHaveAccessibleName('Add a repository')
    expect(screen.getByRole('button', { name: /amritrwt22\/repolens/ })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /WorkWave-main/ })).toBeInTheDocument()
    expect(screen.getByText(/cited to the exact file/)).toBeInTheDocument()
    expect(screen.getByText('24')).toBeInTheDocument()
  })

  test('card click reports owner and repo', async () => {
    const onOpenRepo = vi.fn()
    render(<Gallery repositories={sampleRepositories} onOpenRepo={onOpenRepo} />)
    await userEvent.click(screen.getByRole('button', { name: /amritrwt22\/repolens/ }))
    expect(onOpenRepo).toHaveBeenCalledWith('amritrwt22', 'repolens')
  })

  test('Add repo click reports', async () => {
    const onAddRepo = vi.fn()
    render(<Gallery repositories={sampleRepositories} onAddRepo={onAddRepo} />)
    await userEvent.click(screen.getByRole('button', { name: 'Add a repository' }))
    expect(onAddRepo).toHaveBeenCalledOnce()
  })

  test('empty list shows empty panel, button reports', async () => {
    const onAddRepo = vi.fn()
    render(<Gallery repositories={[]} onAddRepo={onAddRepo} />)
    expect(screen.getByText('No repositories yet')).toBeInTheDocument()
    expect(screen.getByText('0 repositories')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Index your first repo' }))
    expect(onAddRepo).toHaveBeenCalledOnce()
  })
})
