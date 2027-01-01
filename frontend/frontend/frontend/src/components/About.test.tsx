/**
 * About.test.tsx — About + Footer behaviour tests (Task 9).
 * Covers: headings/benefits/how/example/use-case/versus/FAQ
 * rendering, CTA click reports, footer brand/nav/GitHub links.
 */
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, test, vi } from 'vitest'
import About from './About'
import Footer from './Footer'

describe('About', () => {
  test('renders problem, benefits, how, examples, use cases, versus', () => {
    render(<About />)
    expect(screen.getByRole('heading', { name: /Start asking in minutes/ })).toBeInTheDocument()
    expect(screen.getByText('Understand faster')).toBeInTheDocument()
    expect(screen.getByText('Trust every answer')).toBeInTheDocument()
    expect(screen.getByText(/Honest when it doesn/)).toBeInTheDocument()
    expect(screen.getByText('How to use it')).toBeInTheDocument()
    expect(screen.getByText('Paste a repo URL')).toBeInTheDocument()
    expect(screen.getByText('Verify on GitHub')).toBeInTheDocument()
    expect(screen.getByText('Where is authentication handled?')).toBeInTheDocument()
    expect(screen.getByText('Onboarding')).toBeInTheDocument()
    expect(screen.getByText('Interview prep')).toBeInTheDocument()
    expect(screen.getByText('Generic AI chat')).toBeInTheDocument()
    expect(screen.getByText(/Made for/)).toBeInTheDocument()
  })

  test('renders honest FAQ scope and proof link', () => {
    render(<About />)
    expect(screen.getByText('Which repositories can I index?')).toBeInTheDocument()
    expect(screen.getByText('What about private repositories?')).toBeInTheDocument()
    expect(screen.getByText('Python')).toBeInTheDocument()
    expect(screen.getByText('Markdown')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /View on GitHub/ })).toHaveAttribute(
      'href',
      'https://github.com/amritrwt22/RepoLens',
    )
  })

  test('CTA click reports', async () => {
    const onIndexFirstRepo = vi.fn()
    render(<About onIndexFirstRepo={onIndexFirstRepo} />)
    await userEvent.click(screen.getByRole('button', { name: /Index your first repo/ }))
    expect(onIndexFirstRepo).toHaveBeenCalledOnce()
  })
})

describe('Footer', () => {
  test('renders brand, tagline, nav and GitHub links', () => {
    render(<Footer />)
    expect(screen.getByRole('button', { name: 'RepoLens' })).toBeInTheDocument()
    expect(screen.getByText(/every answer cited to the exact lines/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Gallery' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'About' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute('target', '_blank')
    expect(screen.getByText(/Built by Amrit Singh Rawat/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'star it on GitHub' })).toBeInTheDocument()
  })
})
