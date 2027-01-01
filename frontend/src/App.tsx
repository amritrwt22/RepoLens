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
import Hero from './components/Hero'
import Gallery from './components/Gallery'
import About from './components/About'
import Footer from './components/Footer'
import SearchPalette from './components/SearchPalette'
import { sampleRepositories } from './repositories'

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

  // Search palette open state (Task 10). App owns it because
  // three things control it: topbar search trigger, global
  // Cmd/Ctrl+K shortcut, and Esc / backdrop / choosing a repo.
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  // Global shortcut, prototype behaviour: Cmd/Ctrl+K toggles
  // the palette from anywhere; Esc closes it while open.
  useEffect(() => {
    function handleGlobalKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setIsSearchOpen((prev) => !prev)
      } else if (event.key === 'Escape' && isSearchOpen) {
        event.preventDefault()
        setIsSearchOpen(false)
      }
    }
    document.addEventListener('keydown', handleGlobalKeyDown)
    return () => document.removeEventListener('keydown', handleGlobalKeyDown)
  }, [isSearchOpen])

  return (
    // Shell wrapper: min-h-screen = at least full viewport height,
    // bg-page/text-ink token colours (swap with theme),
    // transition-colors fades colours when the theme flips.
    <div className="min-h-screen bg-page text-ink transition-colors">
      {/* Topbar receives current theme (to pick its icon) and the
          toggle callback (to report button clicks back up here). */}
      <Topbar
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onOpenSearch={() => setIsSearchOpen(true)}
      />

      {/* Home hero (Task 7), prototype-exact. Wrap max-width
          1180px like prototype .wrap. */}
      <main className="mx-auto max-w-[1180px] px-[clamp(16px,3vw,32px)] pb-16">
        <Hero />
        {/* Gallery (Task 8) with sample data; API wiring later.
            Add repo scrolls up and focuses hero input, prototype
            behaviour. */}
        <Gallery
          repositories={sampleRepositories}
          onAddRepo={() => {
            window.scrollTo({ top: 0, behavior: 'smooth' })
            window.setTimeout(() => document.getElementById('index-input')?.focus(), 450)
          }}
        />
        {/* About + Footer (Task 9), prototype-exact. CTA scrolls
            up and focuses hero input like Add repo. */}
        <About
          onIndexFirstRepo={() => {
            window.scrollTo({ top: 0, behavior: 'smooth' })
            window.setTimeout(() => document.getElementById('index-input')?.focus(), 450)
          }}
        />
        <Footer />
      </main>

      {/* Search palette (Task 10): mounted only while open, so
          each open starts fresh. Choosing a repo closes it for
          now; repo-page navigation is a later task. */}
      {isSearchOpen && (
        <SearchPalette repositories={sampleRepositories} onClose={() => setIsSearchOpen(false)} />
      )}
    </div>
  )
}

// Export so main.tsx can import App.
export default App
