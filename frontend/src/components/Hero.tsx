/**
 * Hero.tsx — Home page hero (Task 7), exact prototype match.
 *
 * Purpose: First screen section from the approved prototype:
 *   alive neon cat tile, headline "Which repo would you like to
 *   understand?" with moving coral-pink-violet gradient on
 *   "understand?", subtext, big GitHub URL input + Index repo
 *   button, and hint/error line below.
 * Working: Controlled input state. On submit, parseRepoInput
 *   validates the pasted value with the prototype's exact error
 *   messages; invalid shows error hint + red border, valid calls
 *   onSubmitRepo(owner, repo) if provided (API wiring is a later
 *   task) and shows a placeholder hint.
 * Responsibilities: hero markup, URL validation, error state.
 * Relations: App.tsx renders <Hero />; index.css .hero-* classes
 *   carry prototype-exact sizes/colours/gradient animation;
 *   logo asset shared with Topbar.
 */
import { useState, type FormEvent } from 'react'
import logoCat from '../assets/logo-cat-neon.png'
import { parseRepoInput } from '../repoUrl'

/** Props: onSubmitRepo optional callback (owner, repo) on valid URL. */
type HeroProps = { onSubmitRepo?: (owner: string, repo: string) => void }

const DEFAULT_HINT =
  'Try it — paste a public GitHub URL; its page opens while it indexes, and its card joins the gallery once done.'

function Hero({ onSubmitRepo }: HeroProps) {
  // Input value + hint/error state.
  const [value, setValue] = useState('')
  const [hint, setHint] = useState(DEFAULT_HINT)
  const [isError, setIsError] = useState(false)

  // Submit: validate, show prototype error or report valid repo.
  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const parsed = parseRepoInput(value)
    if ('error' in parsed) {
      setHint(parsed.error)
      setIsError(true)
      return
    }
    setIsError(false)
    setHint(`Opening ${parsed.owner}/${parsed.repo}…`)
    onSubmitRepo?.(parsed.owner, parsed.repo)
  }

  return (
    <section className="hero">
      {/* Cat tile with glow, prototype 76px. */}
      <div className="hero-mark-wrap">
        <span className="hero-cat-glow" aria-hidden="true" />
        <div className="hero-cat-tile" title="RepoLens cat">
          <img
            className="hero-mark"
            src={logoCat}
            alt="RepoLens neon cat logo"
            width="76"
            height="76"
          />
        </div>
      </div>
      <h1 className="hero-title">
        Which repo would you
        <br />
        like to <span className="hero-grad">understand?</span>
      </h1>
      <p className="hero-sub">
        Paste a GitHub repository. RepoLens indexes it, then answers questions
        <br />
        with <b>citations to the exact lines</b> — or refuses when the code can&apos;t answer.
      </p>
      <form className="hero-search" onSubmit={handleSubmit}>
        <div className={`hero-box${isError ? ' hero-box-error' : ''}`}>
          <svg
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
          </svg>
          <input
            id="index-input"
            type="text"
            placeholder="github.com/owner/repository"
            autoComplete="off"
            spellCheck={false}
            aria-label="GitHub repository URL"
            aria-describedby="indexHint"
            value={value}
            onChange={(e) => {
              setValue(e.target.value)
              if (isError) {
                setIsError(false)
                setHint(DEFAULT_HINT)
              }
            }}
          />
          <button className="hero-btn" type="submit">
            Index repo
          </button>
        </div>
        <p
          id="indexHint"
          aria-live="polite"
          className={`hero-hint${isError ? ' hero-hint-error' : ''}`}
        >
          {hint}
        </p>
      </form>
    </section>
  )
}
export default Hero
