/**
 * Topbar.tsx — Top navigation bar shown on every page (app shell).
 *
 * Purpose:
 *   The fixed identity/navigation strip from the prototype: neon cat
 *   logo + RepoLens name on the left, Gallery / About / GitHub links
 *   and the dark/light toggle on the right.
 *
 * Working:
 *   App renders <Topbar theme={...} onToggleTheme={...} /> above the
 *   page content. This component is purely presentational: it shows
 *   the current theme's toggle icon and calls onToggleTheme when the
 *   button is clicked. It does NOT own theme state, read localStorage,
 *   or set data-theme — App + theme.ts do that. Keeping state in one
 *   place (App) is what stops components disagreeing about the theme.
 *
 * Responsibilities:
 *   - Show the neon cat logo and RepoLens name (brand, links home).
 *   - Show Gallery and About links (in-page anchors for now; the
 *     sections they point to arrive in later home-page tasks).
 *   - Show the GitHub link to the RepoLens repository.
 *   - Show the theme toggle button with the correct icon/label.
 *
 * Relations:
 *   App.tsx passes theme + onToggleTheme in as props.
 *   theme.ts defines the Theme type used in the props below.
 *   index.css defines the token utilities used here (bg-page,
 *   text-ink, text-muted, border-line); when data-theme flips, those
 *   tokens change value and this bar recolours automatically.
 *   The cat image lives in src/assets/logo-cat-neon.png and is
 *   imported below so Vite bundles and fingerprints it.
 */

// Theme type only (verbatimModuleSyntax requires `import type` for
// imports that are types, not real runtime values).
import type { Theme } from '../theme'

// Cat logo image. Importing an image file in Vite returns its final
// URL string after bundling; TypeScript knows this via vite/client
// types declared in tsconfig.app.json.
import logoCatNeon from '../assets/logo-cat-neon.png'

// Props = the inputs this component receives from its parent (App).
// Declaring them as a TypeScript interface means App passing a wrong
// prop name or type is a compile-time error, not a silent bug.
interface TopbarProps {
  // Current active theme, used to pick the toggle icon and label.
  theme: Theme
  // Called when the user clicks the toggle. App flips its state.
  onToggleTheme: () => void
  // Optional: called when the search box / icon is clicked.
  // App opens the ⌘K palette. Optional so older tests/callers
  // without search still typecheck.
  onOpenSearch?: () => void
}

/**
 * Topbar — render the navigation bar.
 *
 * Input: theme (current Theme), onToggleTheme (click handler).
 * Output: TSX for the <header> bar.
 */
function Topbar({ theme, onToggleTheme, onOpenSearch }: TopbarProps) {
  // Shortcut label: ⌘K on Apple devices, Ctrl K elsewhere
  // (prototype behaviour).
  const shortcutLabel = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent || '')
    ? '⌘K'
    : 'Ctrl K'
  // The button offers the OTHER theme: in dark mode it shows a sun
  // ("switch to light"), in light mode a moon ("switch to dark").
  const isDark = theme === 'dark'

  return (
    // header: semantic top-of-page landmark.
    // sticky top-0: bar sticks to the top while the page scrolls.
    // z-50: stays above page content scrolling underneath it.
    // border-b border-line: hairline divider under the bar.
    // bg-page/80: page token colour at 80% opacity, so content
    //   scrolling under the bar shows through slightly.
    // backdrop-blur: frosted-glass blur for that show-through.
    <header className="sticky top-0 z-50 border-b border-line bg-page/80 backdrop-blur">
      {/* Inner row: mx-auto centres it, max-w-6xl caps its width on
          wide screens, flex lays children in a row, items-center
          aligns them vertically, justify-between pushes brand left
          and links/toggle right, px-6/py-3 are horizontal/vertical
          padding. */}
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3">
        {/* Brand: cat logo + name, wrapped in a link to the top of
            the home page. flex + items-center + gap-3 put the image
            and text side by side with spacing. */}
        <a href="/" className="flex items-center gap-3">
          {/* Cat logo: h-10 w-10 = 40x40px, rounded-full makes the
              square image a circle, object-cover fills the circle
              without stretching, ring-1 ring-line adds a hairline
              outline so the black image edge is visible on the dark
              bar. alt text describes it for screen readers. */}
          <img
            src={logoCatNeon}
            alt="RepoLens neon cat logo"
            className="h-10 w-10 rounded-full object-cover ring-1 ring-line"
          />
          {/* Name: text-lg size, font-semibold weight, text-ink is
              the main text token (near-white in dark, near-black in
              light). tracking-tight slightly tightens letter spacing
              for a logo feel. */}
          <span className="text-lg font-semibold tracking-tight text-ink">RepoLens</span>
        </a>

        {/* Search trigger (Task 10): prototype .top-search box.
            Clicking opens the ⌘K palette; hidden under 860px,
            where the round icon button in the nav takes over. */}
        <button
          type="button"
          className="top-search"
          aria-haspopup="dialog"
          aria-label="Search indexed repositories"
          onClick={onOpenSearch}
        >
          <svg
            width="16"
            height="16"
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
          <span className="top-search-label">Search repositories…</span>
          <kbd aria-hidden="true">{shortcutLabel}</kbd>
        </button>

        {/* Right side: nav links + theme toggle in one row.
            nav is the semantic navigation landmark. */}
        <nav className="flex items-center gap-6">
          {/* Gallery link: anchor to the gallery section that a
              later home-page task adds (id="gallery").
              text-sm small text, text-muted secondary colour,
              hover:text-ink brightens on mouse hover,
              transition-colors animates that colour change. */}
          <a href="#gallery" className="text-sm text-muted transition-colors hover:text-ink">
            Gallery
          </a>

          {/* About link: anchor to the About section added in a
              later task (id="about"). Same styling as Gallery. */}
          <a href="#about" className="text-sm text-muted transition-colors hover:text-ink">
            About
          </a>

          {/* GitHub link: external, opens the RepoLens repository in
              a new tab. target="_blank" = new tab;
              rel="noreferrer" stops the new page getting a reference
              back to this tab (security/privacy hygiene). */}
          <a
            href="https://github.com/amritrwt22/RepoLens"
            target="_blank"
            rel="noreferrer"
            className="text-sm text-muted transition-colors hover:text-ink"
          >
            GitHub
          </a>

          {/* Mobile search icon (Task 10): prototype
              .search-icon-btn, shown only under 860px. */}
          <button
            type="button"
            className="search-icon-btn"
            aria-haspopup="dialog"
            aria-label="Search indexed repositories"
            onClick={onOpenSearch}
          >
            <svg
              width="19"
              height="19"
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
          </button>

          {/* Theme toggle button.
              type="button": plain button, never submits a form.
              onClick: tell App to flip the theme.
              aria-label: spoken name for screen readers, since the
                visible content is only an icon.
              aria-pressed: true when light theme is active, telling
                assistive tech this is a toggle in its "on" state.
              Styling: h-9 w-9 square, flex centre the icon,
              rounded-full circle, border border-line hairline,
              text-muted icon colour brightening to text-ink on
              hover, cursor-pointer shows the hand cursor. */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            aria-pressed={!isDark}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-line text-muted transition-colors hover:text-ink"
          >
            {/* Icon: sun in dark mode (click for light), moon in
                light mode (click for dark). Inline SVG so it inherits
                the button's text colour via stroke="currentColor"
                and recolours with the theme automatically.
                aria-hidden hides the decorative icon from screen
                readers; the button's aria-label already says it. */}
            {isDark ? (
              // Sun: centre circle + eight short rays.
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="h-5 w-5"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
            ) : (
              // Moon: single crescent path.
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
              >
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>
        </nav>
      </div>
    </header>
  )
}

// Export so App.tsx can import and render <Topbar />.
export default Topbar
