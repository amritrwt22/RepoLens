/**
 * Footer.tsx — Home footer (Task 9), prototype-exact.
 *
 * Purpose: Close the home page with brand, tagline, Gallery /
 *   About / GitHub navigation, and the open-source bottom line.
 * Working: Brand button scrolls to top; Gallery/About buttons
 *   scroll to those section ids (same destinations as Topbar);
 *   GitHub links open the repo in a new tab. Year is computed
 *   from the current date, like prototype data-year script.
 * Responsibilities: Render footer only; no state.
 * Relations: App.tsx renders <Footer /> after <About /> inside
 *   the 1180px wrap. index.css .foot-* classes hold exact values.
 *   Cat logo asset shared with Topbar/Hero.
 */
import logoCatNeon from '../assets/logo-cat-neon.png'

// Scroll helper: smooth-scroll to a section id if it exists.
function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="foot-top">
        <div className="foot-brand">
          <img className="foot-logo" src={logoCatNeon} alt="" width="38" height="38" />
          <div>
            <button
              className="foot-name"
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              RepoLens
            </button>
            <p className="foot-tag">
              Ask any public GitHub repository — every answer cited to the exact lines it came from.
            </p>
          </div>
        </div>
        <nav className="foot-nav" aria-label="Footer">
          <button type="button" onClick={() => scrollToId('gallery')}>
            Gallery
          </button>
          <button type="button" onClick={() => scrollToId('about')}>
            About
          </button>
          <a
            href="https://github.com/amritrwt22/RepoLens"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
            <span className="ext" aria-hidden="true">
              ↗
            </span>
          </a>
        </nav>
      </div>
      <div className="foot-bottom">
        <span>© {new Date().getFullYear()} RepoLens · Built by Amrit Singh Rawat</span>
        <span className="foot-oss">
          <span className="oss-dot" aria-hidden="true" />
          Open source, built in public —{' '}
          <a
            href="https://github.com/amritrwt22/RepoLens"
            target="_blank"
            rel="noopener noreferrer"
          >
            star it on GitHub
          </a>
        </span>
        <span>Animated prototype · sample data</span>
      </div>
    </footer>
  )
}
