/**
 * Gallery.tsx — Indexed repositories gallery (Task 8).
 *
 * Purpose: Home-page section below the hero, exact prototype:
 *   "Indexed repositories" heading + subtext + count, grid of
 *   cards with gradient Add repo card FIRST, then one RepoCard
 *   per indexed repository. Gallery only ever shows repos that
 *   finished indexing at least once — no indexing/failed cards.
 * Working: Pure presentational component. Repositories arrive as
 *   props (sample data now, GET /v1/repositories later). Empty
 *   list shows the prototype empty panel instead of the grid.
 *   Add repo / empty-state button call onAddRepo, which App wires
 *   to scroll up and focus the hero input, like the prototype.
 * Responsibilities: heading, count, grid, Add card, empty state.
 * Relations: App.tsx renders <Gallery /> below <Hero />;
 *   RepoCard.tsx renders each repository; index.css .gallery-*
 *   and .repo-card classes carry prototype-exact styling.
 */
import type { PointerEvent } from 'react'
import type { Repository } from '../repositories'
import RepoCard from './RepoCard'

/** Props: repositories to show; callbacks optional. */
type GalleryProps = {
  repositories: Repository[]
  onAddRepo?: () => void
  onOpenRepo?: (owner: string, repo: string) => void
}

function Gallery({ repositories, onAddRepo, onOpenRepo }: GalleryProps) {
  const count = repositories.length

  // Same cursor-sheen tracking as RepoCard, for the Add card.
  function handlePointerMove(event: PointerEvent<HTMLButtonElement>) {
    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty(
      '--mx',
      `${((event.clientX - rect.left) / rect.width) * 100}%`,
    )
    event.currentTarget.style.setProperty(
      '--my',
      `${((event.clientY - rect.top) / rect.height) * 100}%`,
    )
  }

  return (
    <section aria-labelledby="gallery-title">
      {/* Heading row: title/subtext left, mono count right. */}
      <div className="gallery-head" id="gallery">
        <div>
          <h2 id="gallery-title">Indexed repositories</h2>
          <p>Every repo here has finished indexing at least once. Open one to ask.</p>
        </div>
        <span className="gallery-count">
          {count} {count === 1 ? 'repository' : 'repositories'}
        </span>
      </div>

      {count === 0 ? (
        /* Empty state: one calm dashed panel, prototype wording. */
        <div className="gallery-empty">
          <span className="gallery-empty-icon" aria-hidden="true">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </span>
          <h3>No repositories yet</h3>
          <p>
            Index your first public GitHub repository above, then ask it anything — answers cited to
            the exact lines.
          </p>
          <button type="button" className="gallery-empty-btn" onClick={onAddRepo}>
            Index your first repo
          </button>
        </div>
      ) : (
        /* Card grid: Add repo gradient card first, then repos. */
        <div className="cards">
          <button
            type="button"
            className="repo-card add-card"
            aria-label="Add a repository"
            onClick={onAddRepo}
            onPointerMove={handlePointerMove}
          >
            <span className="add-plus" aria-hidden="true">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
            <span className="add-title">Add repo</span>
            <span className="arrow-circle add-arrow" aria-hidden="true">
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </button>
          {repositories.map((repository) => (
            <RepoCard
              key={`${repository.owner}/${repository.repo}`}
              repository={repository}
              onOpen={onOpenRepo}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default Gallery
