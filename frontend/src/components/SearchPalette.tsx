/**
 * SearchPalette.tsx — ⌘K search palette (Task 10).
 *
 * Purpose: Find an already-indexed repository fast, without
 *   scrolling the gallery. Opened by Cmd/Ctrl+K or the topbar
 *   search box; type to filter, arrow keys to move, Enter or
 *   click to open, Esc to close. Only indexed repositories
 *   appear — the same set as the gallery cards.
 *
 * Working: App owns the open/closed state and the global
 *   Cmd/Ctrl+K + Esc shortcut, and passes the repository list
 *   in. This component owns the query text and which row is
 *   active. Filtering copies the prototype scoring exactly:
 *   repo-name prefix beats name substring beats owner/repo
 *   substring beats language beats description, so the most
 *   likely repo floats to the top. Matched text is underlined
 *   with <mark> like the prototype. Opening focuses the input
 *   and locks page scroll; closing restores both.
 *
 * Responsibilities:
 *   - Render the overlay dialog (prototype-exact classes/CSS).
 *   - Filter + rank repositories for the typed query.
 *   - Keyboard: ↑/↓ wrap, Home/End jump, Enter opens, Tab is
 *     trapped so focus stays in the palette.
 *   - Empty states: nothing indexed yet, or nothing matches.
 *   - Report the chosen repo upward via onOpenRepo.
 *
 * Relations:
 *   App.tsx renders this when open and handles Cmd/Ctrl+K.
 *   Topbar.tsx search trigger calls App's open handler.
 *   repositories.ts defines the Repository shape filtered here.
 *   index.css holds the .palette-* prototype styles.
 *   API wiring later replaces sample data; this file stays.
 */

// useEffect: focus/scroll side effects on open.
// useMemo: recompute filtered list only when query/repos change.
// useRef: remember the element focused before opening.
// useState: query text, active row, enter-animation flag.
import { useEffect, useMemo, useRef, useState } from 'react'
import type { KeyboardEvent, ReactNode } from 'react'

// Repository shape (owner, repo, languages, description, ...).
import type { Repository } from '../repositories'

/** Props: list to search; close + open callbacks from App. */
type SearchPaletteProps = {
  repositories: Repository[]
  onClose: () => void
  // Optional: repo-page navigation lands in a later task; until
  // then choosing a repo just closes the palette (App decides).
  onOpenRepo?: (owner: string, repo: string) => void
}

/**
 * Score one repository against the query, prototype-exact.
 * Lower is better; -1 means no match at all.
 * Input: repository, lower-cased query. Output: rank number.
 */
function paletteScore(repository: Repository, query: string): number {
  const name = repository.repo.toLowerCase()
  const full = `${repository.owner}/${repository.repo}`.toLowerCase()
  if (name.startsWith(query)) return 0
  if (name.includes(query)) return 1
  if (full.includes(query)) return 2
  const languages = repository.languages.map((entry) => entry.language.toLowerCase()).join(' ')
  if (languages.includes(query)) return 3
  if ((repository.description ?? '').toLowerCase().includes(query)) return 4
  return -1
}

/**
 * Filter + rank repositories for a query, prototype-exact.
 * Empty query returns the full list in gallery order.
 */
function paletteMatches(repositories: Repository[], query: string): Repository[] {
  if (!query) return repositories
  return repositories
    .map((repository) => ({ repository, score: paletteScore(repository, query) }))
    .filter((entry) => entry.score !== -1)
    .sort((a, b) => a.score - b.score)
    .map((entry) => entry.repository)
}

/**
 * Underline the matched part of a text with <mark>, like the
 * prototype. React escapes text automatically, so no manual
 * HTML escaping is needed (prototype needed esc() for innerHTML).
 */
function highlight(text: string, query: string): ReactNode {
  if (!query) return text
  const index = text.toLowerCase().indexOf(query)
  if (index === -1) return text
  return (
    <>
      {text.slice(0, index)}
      <mark>{text.slice(index, index + query.length)}</mark>
      {text.slice(index + query.length)}
    </>
  )
}

/**
 * Format the indexed date like the prototype meta ("18 Sep").
 * Input: ISO date string. Output: "18 Sep" (UTC, so the day
 * never shifts with the viewer's timezone).
 */
function formatIndexedDate(isoDate: string): string {
  const date = new Date(isoDate)
  if (Number.isNaN(date.getTime())) return '—'
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' })
}

/**
 * SearchPalette — the ⌘K overlay dialog.
 *
 * Input: repositories, onClose, optional onOpenRepo.
 * Output: overlay TSX; App mounts it only while open, so every
 *   open starts with a fresh empty query and first row active.
 */
function SearchPalette({ repositories, onClose, onOpenRepo }: SearchPaletteProps) {
  // Query text as typed; raw keeps original casing for the
  // empty-state message, query is the lower-cased search form.
  const [rawQuery, setRawQuery] = useState('')
  const query = rawQuery.trim().toLowerCase()

  // Which row is highlighted. Typing resets it to the first row.
  const [activeIndex, setActiveIndex] = useState(0)

  // Enter animation: overlay renders faded/shifted, then this
  // flips true next frame so CSS transitions it in (prototype
  // .open class behaviour).
  const [isOpen, setIsOpen] = useState(false)

  // Input element, focused as soon as the palette opens.
  const inputRef = useRef<HTMLInputElement>(null)

  // Filtered + ranked rows for the current query.
  const items = useMemo(() => paletteMatches(repositories, query), [repositories, query])

  // Clamp the active row when filtering shrinks the list.
  const active = items.length === 0 ? 0 : Math.min(activeIndex, items.length - 1)

  // Open side effects: remember who had focus, lock page scroll,
  // focus the input, start the enter animation. Cleanup on
  // close/unmount undoes all of it and returns focus.
  useEffect(() => {
    const returnFocus = document.activeElement as HTMLElement | null
    const previousOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    const frame = window.requestAnimationFrame(() => {
      setIsOpen(true)
      inputRef.current?.focus()
    })
    return () => {
      window.cancelAnimationFrame(frame)
      document.documentElement.style.overflow = previousOverflow
      returnFocus?.focus?.()
    }
  }, [])

  // Keep the active row visible while arrowing through a long
  // list (prototype scrollIntoView block:"nearest").
  useEffect(() => {
    document.getElementById(`palette-item-${active}`)?.scrollIntoView?.({ block: 'nearest' })
  }, [active])

  /** Move the active row, wrapping around both ends. */
  function moveActive(next: number) {
    if (items.length === 0) return
    setActiveIndex(((next % items.length) + items.length) % items.length)
  }

  /** Choose a row: report it upward; App closes + navigates. */
  function choose(index: number) {
    const repository = items[index]
    if (!repository) return
    onOpenRepo?.(repository.owner, repository.repo)
    onClose()
  }

  /** Input keyboard handling, prototype-exact key set. */
  function handleInputKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      moveActive(active + 1)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      moveActive(active - 1)
    } else if (event.key === 'Enter') {
      event.preventDefault()
      choose(active)
    } else if (event.key === 'Home') {
      event.preventDefault()
      moveActive(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      moveActive(items.length - 1)
    } else if (event.key === 'Tab') {
      // Focus stays in the palette while it is open.
      event.preventDefault()
    }
    // Escape is handled globally in App (closes the palette).
  }

  return (
    // Overlay: dimmed blurred backdrop; clicking the backdrop
    // itself (not the palette box) closes, prototype behaviour.
    <div
      className={`palette-overlay${isOpen ? ' open' : ''}`}
      onPointerDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        className="palette"
        role="dialog"
        aria-modal="true"
        aria-label="Search indexed repositories"
      >
        <div className="palette-head">
          {/* Search icon, prototype SVG. */}
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            ref={inputRef}
            className="palette-input"
            type="text"
            placeholder="Search indexed repositories…"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            aria-label="Search indexed repositories"
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-list"
            aria-activedescendant={items.length > 0 ? `palette-item-${active}` : undefined}
            value={rawQuery}
            onChange={(event) => {
              setRawQuery(event.target.value)
              setActiveIndex(0)
            }}
            onKeyDown={handleInputKeyDown}
          />
          <kbd aria-hidden="true">esc</kbd>
        </div>

        <div
          className="palette-list"
          id="palette-list"
          role="listbox"
          aria-label="Indexed repositories"
        >
          {items.length === 0 ? (
            // Empty states, prototype wording verbatim. Two cases:
            // nothing indexed at all vs query matched nothing.
            <div className="palette-empty">
              {repositories.length === 0 ? (
                <>
                  <h3>No repositories indexed yet</h3>
                  <p>
                    Index a public GitHub repository from the home page — once it finishes, it shows
                    up here.
                  </p>
                </>
              ) : (
                <>
                  <h3>Nothing matches that search</h3>
                  <p>
                    No indexed repository matches <b>“{rawQuery.trim()}”</b>. Check the spelling, or
                    index it from the home page if it isn&apos;t here yet.
                  </p>
                </>
              )}
            </div>
          ) : (
            <>
              <p className="palette-label">Indexed repositories</p>
              {items.map((repository, index) => (
                <div
                  key={`${repository.owner}/${repository.repo}`}
                  className={`palette-item${index === active ? ' active' : ''}`}
                  role="option"
                  id={`palette-item-${index}`}
                  aria-selected={index === active}
                  onClick={() => choose(index)}
                  onPointerMove={() => {
                    if (index !== active) setActiveIndex(index)
                  }}
                >
                  {/* Book icon, prototype PALETTE_ICON. */}
                  <span className="pi-icon" aria-hidden="true">
                    <svg
                      width="17"
                      height="17"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
                    </svg>
                  </span>
                  <span className="pi-main">
                    <span className="pi-name">
                      <span className="owner">{highlight(repository.owner, query)} /</span>{' '}
                      {highlight(repository.repo, query)}
                    </span>
                    <span className="pi-desc" style={{ display: 'block' }}>
                      {highlight(repository.description ?? '', query)}
                    </span>
                  </span>
                  <span className="pi-meta">
                    ★ {repository.stars ?? '0'} · {formatIndexedDate(repository.indexedAt)}
                  </span>
                  <kbd className="pi-enter" aria-hidden="true">
                    ↵
                  </kbd>
                </div>
              ))}
            </>
          )}
        </div>

        <div className="palette-foot" aria-hidden="true">
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> navigate
          </span>
          <span>
            <kbd>↵</kbd> open
          </span>
          <span>
            <kbd>esc</kbd> close
          </span>
          <span className="pf-count">{repositories.length} indexed</span>
        </div>
      </div>
    </div>
  )
}

export default SearchPalette
