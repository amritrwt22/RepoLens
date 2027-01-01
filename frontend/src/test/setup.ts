/**
 * setup.ts — Shared test setup, run before every test file.
 *
 * Purpose:
 *   One place for test-wide wiring so individual test files stay
 *   focused on the behaviour they check.
 *
 * Working:
 *   vitest.config.ts points `setupFiles` at this file, so Vitest
 *   executes it once before each test file. Two jobs:
 *   1. Import jest-dom matchers — extra, readable assertions like
 *      expect(element).toBeInTheDocument() that plain Vitest does
 *      not provide.
 *   2. Register automatic cleanup after every test, unmounting
 *      whatever React Testing Library rendered, so one test's
 *      leftover DOM can never leak into the next test.
 *
 * Responsibilities:
 *   - jest-dom assertion registration (the /vitest entry point is
 *     the Vitest-specific build; it also teaches TypeScript the
 *     new matcher names).
 *   - afterEach cleanup of rendered components.
 *
 * Relations:
 *   vitest.config.ts references this file.
 *   Every *.test.ts(x) file benefits without importing it directly.
 */

// cleanup: unmounts components rendered by React Testing Library.
import { cleanup } from '@testing-library/react'
// Side-effect import: registers jest-dom matchers on Vitest's
// expect(). The '/vitest' path is required — the default entry
// point targets Jest, a different test runner.
import '@testing-library/jest-dom/vitest'
// afterEach: Vitest hook that runs a function after every test.
import { afterEach } from 'vitest'

// After each test, remove its rendered DOM. Without this, a second
// test rendering <Topbar /> would find TWO theme buttons on the
// fake page (its own plus the previous test's) and queries like
// getByRole would fail with "multiple elements found".
afterEach(() => {
  cleanup()
})
