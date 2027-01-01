/**
 * theme.test.ts — Tests for the theme helpers in theme.ts.
 *
 * Purpose:
 *   Prove the dark/light theme memory works: correct default,
 *   saved choice restored, junk values ignored, applying a theme
 *   updates the page attribute and persists the choice.
 *
 * Working:
 *   Vitest runs these tests in jsdom (fake browser), so
 *   window.localStorage and document.documentElement behave like
 *   a real browser's. Each test starts from a clean storage and
 *   a clean <html> attribute (beforeEach below), arranges a
 *   starting state, calls the helper, then asserts the result
 *   with expect(...). This arrange → act → assert shape is the
 *   standard structure of a unit test.
 *
 * Responsibilities:
 *   - getInitialTheme: dark default, saved light/dark restored,
 *     invalid saved value falls back to dark.
 *   - applyTheme: sets data-theme on <html>, saves to
 *     localStorage under the same key getInitialTheme reads.
 *
 * Relations:
 *   theme.ts is the code under test.
 *   App.test.tsx covers the full click-to-recolour flow;
 *   these tests cover the helpers in isolation.
 */

// Vitest test functions, imported explicitly (globals: false in
// vitest.config.ts). describe groups related tests, test is one
// case, expect makes assertions, beforeEach runs setup before
// every test in this file.
import { beforeEach, describe, expect, test } from 'vitest'

// The helpers being tested.
import { applyTheme, getInitialTheme } from './theme'

// The localStorage key theme.ts uses. Duplicated here on purpose:
// if someone renames the key in theme.ts, these tests should fail
// loudly instead of silently following, because index.html's
// pre-paint script must be renamed too.
const STORAGE_KEY = 'repolens-theme'

// Reset fake-browser state before every test so tests cannot
// influence each other through leftover storage or attributes.
beforeEach(() => {
  window.localStorage.clear()
  delete document.documentElement.dataset.theme
})

describe('getInitialTheme', () => {
  test('defaults to dark on first visit (nothing saved)', () => {
    // Arrange: storage is empty (beforeEach cleared it).
    // Act + assert: no saved choice means the dark default.
    expect(getInitialTheme()).toBe('dark')
  })

  test('restores a saved light theme', () => {
    // Arrange: pretend a previous visit saved "light".
    window.localStorage.setItem(STORAGE_KEY, 'light')

    // Act + assert: the saved choice wins over the default.
    expect(getInitialTheme()).toBe('light')
  })

  test('restores a saved dark theme', () => {
    window.localStorage.setItem(STORAGE_KEY, 'dark')

    expect(getInitialTheme()).toBe('dark')
  })

  test('ignores an invalid saved value and defaults to dark', () => {
    // localStorage is plain text; an old version or a manual edit
    // could leave anything there. Junk must never become a theme.
    window.localStorage.setItem(STORAGE_KEY, 'blue')

    expect(getInitialTheme()).toBe('dark')
  })
})

describe('applyTheme', () => {
  test('sets data-theme on the <html> element', () => {
    // Act: apply light. index.css keys its token overrides off
    // this attribute, so this is what recolours the page.
    applyTheme('light')

    // Assert: <html data-theme="light">.
    expect(document.documentElement.dataset.theme).toBe('light')
  })

  test('saves the choice to localStorage for the next reload', () => {
    applyTheme('light')

    expect(window.localStorage.getItem(STORAGE_KEY)).toBe('light')
  })

  test('round-trip: applied theme is what the next visit reads', () => {
    // The real user story: pick light, reload, still light.
    // applyTheme writes; getInitialTheme (next visit) reads.
    applyTheme('light')

    expect(getInitialTheme()).toBe('light')
  })
})
