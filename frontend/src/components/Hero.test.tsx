/**
 * Hero.test.tsx — Hero render + URL validation tests.
 * Purpose: headline/gradient/input render; invalid URL shows
 *   prototype error; valid URL calls onSubmitRepo(owner, repo).
 */
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, test, vi } from 'vitest'
import Hero from './Hero'
import { parseRepoInput } from '../repoUrl'

describe('Hero', () => {
  test('renders headline, input and button', () => {
    render(<Hero />)
    expect(screen.getByRole('heading', { name: /understand\?/ })).toBeInTheDocument()
    expect(screen.getByLabelText('GitHub repository URL')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Index repo' })).toBeInTheDocument()
  })
  test('invalid URL shows error, valid URL submits owner/repo', async () => {
    const user = userEvent.setup()
    const onSubmitRepo = vi.fn()
    render(<Hero onSubmitRepo={onSubmitRepo} />)
    await user.type(screen.getByLabelText('GitHub repository URL'), 'not-a-url')
    await user.click(screen.getByRole('button', { name: 'Index repo' }))
    expect(screen.getByText(/only indexes public GitHub/)).toBeInTheDocument()
    expect(onSubmitRepo).not.toHaveBeenCalled()
    await user.clear(screen.getByLabelText('GitHub repository URL'))
    await user.type(
      screen.getByLabelText('GitHub repository URL'),
      'https://github.com/amritrwt22/RepoLens',
    )
    await user.click(screen.getByRole('button', { name: 'Index repo' }))
    expect(onSubmitRepo).toHaveBeenCalledWith('amritrwt22', 'RepoLens')
  })
  test('parseRepoInput rejects empty and missing repo', () => {
    expect(parseRepoInput('')).toHaveProperty('error')
    expect(parseRepoInput('github.com/owner')).toHaveProperty('error')
    expect(parseRepoInput('github.com/o/r.git')).toEqual({ owner: 'o', repo: 'r' })
  })
})
