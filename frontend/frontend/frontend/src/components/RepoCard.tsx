/**
 * RepoCard.tsx — One indexed-repository gallery card (Task 8).
 *
 * Purpose: DeepWiki-style card exactly as the approved prototype:
 *   owner / repo title, two-line description, silver star with
 *   count bottom-left, arrow circle bottom-right. Nothing else —
 *   no stats, chips, language bars, or status pills on cards
 *   (those were removed from the prototype deliberately).
 * Working: A real <button> for keyboard/screen-reader access.
 *   Hover/focus styling lives in index.css .repo-card classes
 *   copied from prototype source: neutral lift -4px, border
 *   brightens, soft shadow, cursor-tracking sheen (--mx/--my set
 *   on pointer move), arrow circle inverts and slides. No colour
 *   appears on hover.
 * Responsibilities: render one Repository, report clicks up.
 * Relations: Gallery.tsx maps repositories to RepoCards;
 *   onOpen(owner, repo) callback is where repo-page navigation
 *   will plug in (later task).
 */
import type { PointerEvent } from 'react'
import type { Repository } from '../repositories'

/** Props: repository to show; onOpen optional click callback. */
type RepoCardProps = {
  repository: Repository
  onOpen?: (owner: string, repo: string) => void
}

function RepoCard({ repository, onOpen }: RepoCardProps) {
  // Cursor-tracking sheen: store pointer position as percentages
  // in CSS variables; index.css radial-gradient reads them.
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
    <button
      type="button"
      className="repo-card"
      aria-label={`Open ${repository.owner}/${repository.repo} — ready to ask`}
      onClick={() => onOpen?.(repository.owner, repository.repo)}
      onPointerMove={handlePointerMove}
    >
      {/* Title: owner / repo, slash muted like prototype. */}
      <p className="card-title">
        {repository.owner} <span className="card-slash">/</span> {repository.repo}
      </p>
      {/* Description, clamped to two lines by CSS. */}
      {repository.description ? <p className="card-desc">{repository.description}</p> : null}
      {/* Footer: star + count left, arrow circle right. */}
      <span className="card-foot">
        <span className="card-stars">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2.6l2.9 5.87 6.48.94-4.69 4.57 1.11 6.45L12 17.38l-5.8 3.05 1.11-6.45L2.62 9.41l6.48-.94z" />
          </svg>
          {repository.stars ?? '0'}
        </span>
        <span className="arrow-circle" aria-hidden="true">
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </span>
      </span>
    </button>
  )
}

export default RepoCard
