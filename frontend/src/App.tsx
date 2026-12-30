/**
 * App.tsx — Root component (Task 3 app shell: topbar + theme).
 *
 * Purpose: The shell every page will live inside: Topbar on top,
 *   page content below, dark/light theme working end to end.
 *   NOT the home page yet — no hero, no gallery. The small centred
 *   card below is only a placeholder proving the shell and theme
 *   toggle work; later tasks replace it with real home sections.
 *
 * Working:
 *   1. useState(getInitialTheme) — theme state starts as the saved
 *      choice from localStorage, or dark on first visit.
 *   2. useEffect(applyTheme) — whenever theme state changes (and
 *      once on first render), applyTheme writes data-theme on
 *      <html> and saves the choice. index.css token overrides do
 *      the actual recolouring.
 *   3. Topbar toggle click -> handleToggleTheme flips the state ->
 *      effect runs -> whole page recolours. Data flows down as
 *      props (theme), events flow up as callbacks (onToggleTheme).
 *
 * Responsibilities:
 *   - Own the theme state (single source of truth).
 *   - Render the shell: Topbar + placeholder main area.
 *
 * Relations:
 *   main.tsx renders <App /> into #root.
 *   theme.ts provides getInitialTheme/applyTheme/Theme.
 *   components/Topbar.tsx renders brand, links, toggle button.
 *   index.css defines the token utilities used for colours.
 */

// useState: React state (value that re-renders UI when it changes).
// useEffect: run side effects (here: applying/saving the theme)
// after render whenever its dependencies change.
import { useEffect, useState } from 'react'

// Theme helpers + type. `type Theme` is imported as a type only.
import { applyTheme, getInitialTheme, type Theme } from './theme'

// Topbar component (brand, links, theme toggle button).
import Topbar from './components/Topbar'

// App component: function returning TSX describing the screen.
function App() {
  // Theme state. Passing getInitialTheme (the function itself, not
  // its result) makes React call it once for the initial value
  // instead of re-reading localStorage on every render.
  const [theme, setTheme] = useState<Theme>(getInitialTheme)

  // Effect: runs after first render and after every theme change.
  // applyTheme sets data-theme on <html> (CSS recolours the page)
  // and persists the choice to localStorage for the next reload.
  // The [theme] dependency array means "re-run only when theme
  // changes", not on every render.
  useEffect(() => {
    applyTheme(theme)
  }, [theme])

  // Toggle handler passed down to Topbar's button. It receives the
  // previous theme and returns the opposite one; using the updater
  // form (prev => ...) guarantees we flip from the latest value.
  function handleToggleTheme() {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  return (
    // Shell wrapper: min-h-screen = at least full viewport height,
    // bg-page/text-ink token colours (swap with theme),
    // transition-colors fades colours when the theme flips.
    <div className="min-h-screen bg-page text-ink transition-colors">
      {/* Topbar receives current theme (to pick its icon) and the
          toggle callback (to report button clicks back up here). */}
      <Topbar theme={theme} onToggleTheme={handleToggleTheme} />

      {/* Placeholder main area — shell proof only, replaced by the
          real home page in later tasks.
          flex centres the card; px-6 side padding; py-16 vertical
          breathing room below the topbar. */}
      <main className="flex justify-center px-6 py-16">
        {/* Card: w-full max-w-md width cap, rounded-2xl corners,
            border-line hairline, bg-card token, p-6 padding.
            All colours are tokens, so this card recolours with the
            theme exactly like the topbar does. */}
        <div className="w-full max-w-md rounded-2xl border border-line bg-card p-6">
          {/* Heading: text-2xl large, font-semibold. */}
          <h1 className="text-2xl font-semibold">App shell is working</h1>
          {/* mt-2 margin top, text-muted secondary colour. The
              {theme} in braces inserts the live state value, so
              this line updates the moment the toggle is clicked. */}
          <p className="mt-2 text-muted">
            Current theme: {theme}. Use the sun/moon button in the
            topbar to switch, then reload — your choice is remembered.
          </p>
          {/* Accent dots: flex row, gap-2 spacing, h-3 w-3 size,
              rounded-full circles, prototype accent tokens. */}
          <div className="mt-4 flex gap-2">
            <span className="h-3 w-3 rounded-full bg-coral" />
            <span className="h-3 w-3 rounded-full bg-pink" />
            <span className="h-3 w-3 rounded-full bg-violet" />
          </div>
        </div>
      </main>
    </div>
  )
}

// Export so main.tsx can import App.
export default App
