/**
 * vitest.config.ts — Vitest test-runner configuration.
 *
 * Purpose:
 *   Tell Vitest (the test runner: discovers test files, runs them,
 *   reports pass/fail) how to run this project's tests.
 *
 * Working:
 *   `npm test` starts Vitest, which reads this file, finds every
 *   *.test.ts / *.test.tsx file under src/, and runs each test
 *   inside a fake browser environment (jsdom) instead of a real
 *   browser window. React Testing Library then renders components
 *   into that fake browser so tests can click buttons and read
 *   text exactly like a user would.
 *
 * Responsibilities:
 *   - React plugin, so .tsx test files and components compile the
 *     same way they do in the real app.
 *   - jsdom environment: provides window, document, localStorage
 *     and DOM APIs that theme.ts and components rely on. Without
 *     it, tests run in plain Node and `window` does not exist.
 *   - Setup file: runs once before every test file to register
 *     extra assertions (jest-dom) and automatic cleanup.
 *   - globals: false — tests import describe/test/expect from
 *     'vitest' explicitly. Explicit imports are clearer for a
 *     beginner than magic global names, and TypeScript/ESLint can
 *     see where every name comes from.
 *
 * Relations:
 *   package.json "test" script runs `vitest run` (run once, exit —
 *   the mode CI needs; plain `vitest` would watch forever).
 *   src/test/setup.ts holds the per-file setup.
 *   vite.config.ts stays separate: it configures dev/build, this
 *   file configures tests. Vitest reuses Vite's pipeline under the
 *   hood, which is why TypeScript/JSX/image imports just work.
 */

// react plugin: same React/TSX support the app build uses, needed
// so test files can render .tsx components.
import react from '@vitejs/plugin-react'
// defineConfig from 'vitest/config' (not 'vite'): adds TypeScript
// checking/autocomplete for the `test` block below.
import { defineConfig } from 'vitest/config'

export default defineConfig({
  // plugins: react() = JSX transform + Fast Refresh support.
  // Tailwind plugin is deliberately absent: tests check behaviour
  // and text, not visual styling, so generating CSS is wasted work.
  plugins: [react()],
  test: {
    // environment: 'jsdom' = fake browser in Node. Gives tests
    // window, document, localStorage, DOM events (clicks).
    environment: 'jsdom',
    // setupFiles: run this file before every test file. It imports
    // jest-dom assertions (toBeInTheDocument etc.) and registers
    // cleanup so each test starts with an empty fake page.
    setupFiles: ['./src/test/setup.ts'],
    // globals: false = no magic describe/test/expect globals;
    // every test file imports them from 'vitest' explicitly.
    globals: false,
    // include: only look for tests inside src/, next to the code
    // they test (theme.test.ts beside theme.ts). Keeping tests
    // beside their code makes them impossible to forget when the
    // code changes.
    include: ['src/**/*.test.{ts,tsx}'],
  },
})
