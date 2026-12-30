/**
 * App.tsx — Root component (Task 2 Tailwind proof card).
 *
 * Purpose: Prove Tailwind works. NOT home page yet. One centred
 *   card styled only with Tailwind utility classes.
 * Working: main.tsx renders <App />. Each className utility
 *   (p-6, rounded-2xl, bg-card) becomes CSS via Tailwind plugin.
 *   Read classes left to right; no App.css needed.
 * Responsibilities: render proof card with tokens.
 * Relations: index.css defines bg-card/text-muted/border-line.
 *   Later tasks replace this with real home components.
 */

// App component: function returning TSX describing screen.
function App() {
  return (
    // main: min-h-screen full height, flex centre both ways,
    // bg-page token background, p-6 padding.
    <main className="flex min-h-screen items-center justify-center bg-page p-6">
      {/* Card: w-full max-w-md width, rounded-2xl corners,
          border-line hairline, bg-card token, p-6, text-ink. */}
      <div className="w-full max-w-md rounded-2xl border border-line bg-card p-6 text-ink">
        {/* Heading: text-2xl large, font-semibold. */}
        <h1 className="text-2xl font-semibold">RepoLens</h1>
        {/* mt-2 margin top, text-muted secondary colour. */}
        <p className="mt-2 text-muted">
          Tailwind is working. This proof card uses utility classes
          and design tokens only.
        </p>
        {/* Accent dots: flex row gap-2, h-3 w-3, rounded-full. */}
        <div className="mt-4 flex gap-2">
          <span className="h-3 w-3 rounded-full bg-coral" />
          <span className="h-3 w-3 rounded-full bg-pink" />
          <span className="h-3 w-3 rounded-full bg-violet" />
        </div>
      </div>
    </main>
  )
}

// Export so main.tsx can import App.
export default App
