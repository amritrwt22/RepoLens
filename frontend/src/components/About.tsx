/**
 * About.tsx — Home About section (Task 9), prototype-exact.
 *
 * Purpose: Explain RepoLens business value below the gallery:
 *   problem, three benefits, how to use it, example questions,
 *   use cases, why not generic AI, who it is made for, honest
 *   FAQ scope, open-source proof, and final CTA.
 * Working: Static presentational content copied from the approved
 *   prototype source (wording, order, spacing classes in
 *   index.css). No API/search here. The only behaviour is the CTA
 *   button, which reports up via onIndexFirstRepo (optional);
 *   App scrolls to the hero and focuses the URL input, matching
 *   prototype behaviour. FAQ uses native <details>/<summary>, so
 *   expand/collapse works with keyboard and no JavaScript state.
 * Responsibilities: Render the About section only.
 * Relations: App.tsx renders <About /> below <Gallery />.
 *   index.css .about* classes hold prototype-exact values.
 *   Topbar/Footer About links scroll to id="about" here.
 */

// Props: optional CTA callback. Optional because tests/previews can
// render About alone; App supplies the scroll+focus behaviour.
import type { ReactNode } from 'react'

type AboutProps = {
  onIndexFirstRepo?: () => void
}

// Small inline SVG icons, copied from prototype paths. currentColor
// means the CSS class colour (coral/pink/violet/mint) paints them.
function Icon({ d }: { d: ReactNode }) {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {d}
    </svg>
  )
}

export default function About({ onIndexFirstRepo }: AboutProps) {
  return (
    <section className="about" id="about" aria-labelledby="about-title">
      {/* Intro (sticky left) + three numbered benefits (right). */}
      <div className="about-grid">
        <div className="about-intro">
          <h2 id="about-title">
            New codebase?
            <br />
            <span className="about-grad">Start asking in minutes.</span>
          </h2>
          <p>
            Joining an unfamiliar project usually means <b>days of reading code</b>, docs that are
            already out of date, and AI answers you have no way to check.
          </p>
          <p>
            RepoLens turns a public GitHub repository into <b>something you can simply ask</b> — how
            it works, where things live, why it behaves the way it does.
          </p>
        </div>
        <ul className="benefits">
          <li>
            <span className="b-num">01</span>
            <h3>Understand faster</h3>
            <p>
              Start asking in minutes instead of tracing files by hand for days — and get to your
              first real contribution sooner.
            </p>
          </li>
          <li>
            <span className="b-num">02</span>
            <h3>Trust every answer</h3>
            <p>
              Every answer links to the <b>exact lines on GitHub</b> it came from. One click and you
              can see for yourself — no taking the AI's word for it.
            </p>
          </li>
          <li>
            <span className="b-num">03</span>
            <h3>Honest when it doesn't know</h3>
            <p>
              Ask about something the project doesn't have, and RepoLens <b>says it doesn't know</b>{' '}
              rather than guessing. And because every claim links to its source, you can always
              check.
            </p>
          </li>
        </ul>
      </div>

      {/* How: three steps on a gradient line with coloured dots. */}
      <div className="how">
        <div className="how-head">
          <h3>How to use it</h3>
          <p>Three steps. That's the whole thing.</p>
        </div>
        <ol className="use-steps">
          <li className="use-line" aria-hidden="true" />
          <li>
            <span className="u-dot" aria-hidden="true" />
            <h4>
              <span className="u-n">1</span>Paste a repo URL
            </h4>
            <p>Drop in a public GitHub repository link above.</p>
          </li>
          <li>
            <span className="u-dot" aria-hidden="true" />
            <h4>
              <span className="u-n">2</span>Ask in plain English
            </h4>
            <p>“How does login work here?” — no special syntax, no digging.</p>
          </li>
          <li>
            <span className="u-dot" aria-hidden="true" />
            <h4>
              <span className="u-n">3</span>Verify on GitHub
            </h4>
            <p>Follow the links in the answer straight to the source lines.</p>
          </li>
        </ol>
      </div>

      {/* Example questions people actually ask. */}
      <div className="about-block">
        <div className="about-block-head">
          <h3>Questions people actually ask</h3>
          <p>Plain English. No digging through folders first.</p>
        </div>
        <ul className="example-qs">
          {[
            'Where is authentication handled?',
            'How does the retry logic decide when to give up?',
            'What happens when a payment fails halfway?',
            'Which files would I touch to add a new API endpoint?',
            'Why is this data cached, and when does it expire?',
            'Does this project support webhooks?',
          ].map((q) => (
            <li key={q}>
              <span className="q-mark">?</span>
              {q}
            </li>
          ))}
        </ul>
      </div>

      {/* Use cases: onboarding, open source, legacy, interview prep. */}
      <div className="about-block">
        <div className="about-block-head">
          <h3>Where it earns its keep</h3>
          <p>The moments a codebase is hardest to read cold.</p>
        </div>
        <ul className="use-cases">
          <li>
            <span className="uc-icon">
              <Icon
                d={
                  <>
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M19 8v6M22 11h-6" />
                  </>
                }
              />
            </span>
            <h4>Onboarding</h4>
            <p>
              Week one on a new team: ask how things work instead of waiting for someone to walk you
              through every folder.
            </p>
          </li>
          <li>
            <span className="uc-icon">
              <Icon
                d={
                  <>
                    <circle cx="6" cy="6" r="3" />
                    <circle cx="6" cy="18" r="3" />
                    <circle cx="18" cy="8" r="3" />
                    <path d="M6 9v6M18 11a9 9 0 0 1-9 9" />
                  </>
                }
              />
            </span>
            <h4>Open-source contribution</h4>
            <p>
              Found a project you like? Understand where a fix belongs before you open your first
              pull request.
            </p>
          </li>
          <li>
            <span className="uc-icon">
              <Icon
                d={
                  <>
                    <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                    <path d="M3 3v5h5M12 7v5l3 3" />
                  </>
                }
              />
            </span>
            <h4>Legacy code</h4>
            <p>
              No docs, original authors gone. Ask the code itself what it does — and see the lines
              behind every answer.
            </p>
          </li>
          <li>
            <span className="uc-icon">
              <Icon
                d={
                  <>
                    <circle cx="12" cy="12" r="9" />
                    <circle cx="12" cy="12" r="5" />
                    <circle cx="12" cy="12" r="1" />
                  </>
                }
              />
            </span>
            <h4>Interview prep</h4>
            <p>
              Studying a well-known project before an interview? Ask how its hardest parts work,
              then verify in the source.
            </p>
          </li>
        </ul>
      </div>

      {/* Versus generic AI: no/yes columns, prototype wording. */}
      <div className="about-block">
        <div className="about-block-head">
          <h3>Why not just ask a generic AI?</h3>
          <p>Because it has never seen your repository.</p>
        </div>
        <div className="versus">
          <div className="versus-col">
            <h4>Generic AI chat</h4>
            <ul>
              <li>
                <span className="v-mark v-no">×</span>
                <span>
                  Answers from <b>training data</b> — it guesses what code like yours usually does.
                </span>
              </li>
              <li>
                <span className="v-mark v-no">×</span>
                <span>
                  Can't see <b>this repo, this commit</b>, or the change merged yesterday.
                </span>
              </li>
              <li>
                <span className="v-mark v-no">×</span>
                <span>
                  Sounds confident either way. <b>Nothing to click, nothing to verify.</b>
                </span>
              </li>
            </ul>
          </div>
          <div className="versus-col rl">
            <h4>
              <span className="about-grad">RepoLens</span>
            </h4>
            <ul>
              <li>
                <span className="v-mark v-yes">✓</span>
                <span>
                  Reads <b>the actual repository</b> you gave it before answering.
                </span>
              </li>
              <li>
                <span className="v-mark v-yes">✓</span>
                <span>
                  Every claim <b>cites the exact lines</b> on GitHub it came from.
                </span>
              </li>
              <li>
                <span className="v-mark v-yes">✓</span>
                <span>
                  When the code can't answer, it <b>says so</b> — and you can check that too.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Who it is made for. */}
      <div className="who">
        <h3>Made for</h3>
        <ul>
          <li>
            <span className="w-dot" aria-hidden="true" />
            <span>
              <b>New joiners</b> getting up to speed
            </span>
          </li>
          <li>
            <span className="w-dot" aria-hidden="true" />
            <span>
              <b>Open-source contributors</b> exploring a project
            </span>
          </li>
          <li>
            <span className="w-dot" aria-hidden="true" />
            <span>
              <b>Reviewers</b> checking unfamiliar code
            </span>
          </li>
        </ul>
      </div>

      {/* Honest FAQ scope + open-source proof. */}
      <div className="about-block">
        <div className="about-block-head">
          <h3>Honest scope, straight answers</h3>
          <p>What it does today — and what it doesn't yet.</p>
        </div>
        <div className="faq">
          {[
            [
              'Which repositories can I index?',
              <>
                <b>Public GitHub repositories.</b> Paste the URL above and RepoLens reads that repo
                at its current commit. Very large repositories may take longer to index.
              </>,
            ],
            [
              'What about private repositories?',
              <>
                <b>Not yet.</b> Private-repo support is on the roadmap, but today RepoLens only
                works with public code — nothing of yours is uploaded or shared.
              </>,
            ],
            [
              'Which languages does it understand?',
              <>
                The languages most projects are written in:
                <span className="lang-chips">
                  {[
                    'Python',
                    'JavaScript',
                    'TypeScript',
                    'Java',
                    'Go',
                    'Rust',
                    'C',
                    'C++',
                    'Ruby',
                    'PHP',
                    'C#',
                    'SQL',
                    'Markdown',
                  ].map((l) => (
                    <span key={l}>{l}</span>
                  ))}
                </span>
              </>,
            ],
            [
              'How fresh are the answers?',
              <>
                Answers are tied to the <b>commit that was indexed</b>, so citations always match
                the code they point at. When the project moves on, <b>re-index</b> and answers
                update to the new code — old answers don't quietly go stale.
              </>,
            ],
            [
              'Can it be wrong?',
              <>
                Yes — like any AI, it can misread code. That's exactly why every answer{' '}
                <b>links to its source lines</b> and why RepoLens <b>says when it doesn't know</b>{' '}
                instead of filling the gap. Treat it as a fast guide, then verify in one click.
              </>,
            ],
            [
              'Does it replace reading the code?',
              <>
                No — it tells you <b>where to read</b>. Instead of opening fifty files hoping one
                matters, you start at the handful of lines that answer your question.
              </>,
            ],
          ].map(([q, a]) => (
            <details key={q as string}>
              <summary>
                {q}
                <span className="f-plus" aria-hidden="true">
                  +
                </span>
              </summary>
              <div className="f-body">{a}</div>
            </details>
          ))}
        </div>
        <div className="proof">
          <span className="p-dot" aria-hidden="true" />
          <p>
            <b>Open source, built in public.</b> RepoLens itself is a public repository — index it
            above and ask it how it works.
          </p>
          <a
            href="https://github.com/amritrwt22/RepoLens"
            target="_blank"
            rel="noopener noreferrer"
          >
            View on GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      {/* Final CTA: scrolls back to hero input via callback. */}
      <div className="about-next">
        <p>
          Your next repo,
          <br />
          <span className="about-grad">already explained.</span>
        </p>
        <button className="about-cta" type="button" onClick={onIndexFirstRepo}>
          Index your first repo <span aria-hidden="true">↑</span>
        </button>
      </div>
    </section>
  )
}
