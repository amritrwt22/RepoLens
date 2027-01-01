/**
 * theme.ts — Dark/light theme state helpers.
 *
 * Purpose:
 *   Own everything about WHICH theme is active, so components do not
 *   each invent their own way of reading or saving the choice.
 *
 * Working:
 *   1. getInitialTheme() reads the saved choice from localStorage
 *      (browser storage that survives reloads). No saved choice, or a
 *      broken/unexpected value, means the default: dark, matching the
 *      prototype.
 *   2. App keeps the current theme in React state and calls
 *      applyTheme(theme) whenever it changes.
 *   3. applyTheme() writes data-theme="dark" or data-theme="light" on
 *      the <html> element. index.css listens for that attribute and
 *      swaps the colour token values, so every component using token
 *      utilities (bg-page, text-ink, border-line, ...) recolours at
 *      once without knowing the theme exists.
 *   4. applyTheme() also saves the choice back to localStorage, so a
 *      reload restores the same theme.
 *
 * Responsibilities:
 *   - Define the Theme type ("dark" | "light", nothing else is valid).
 *   - Read the saved theme once at startup, defaulting to dark.
 *   - Apply a theme to the page and persist it.
 *
 * Relations:
 *   App.tsx owns the React state and calls these helpers.
 *   Topbar.tsx only shows a toggle button and reports clicks upward;
 *   it never touches localStorage or the <html> attribute itself.
 *   index.css defines what each theme's token values actually are.
 *   index.html has a tiny inline script using the same storage key so
 *   the correct theme is set before React even loads (no flash of the
 *   wrong theme). Keep the key below in sync with that script.
 */

// Theme type: TypeScript union. A variable of this type can ONLY hold
// the string "dark" or the string "light". Typing "Dark" or "blue"
// anywhere a Theme is expected is a compile-time error, caught before
// the code ever runs in a browser.
export type Theme = 'dark' | 'light'

// localStorage key under which the choice is saved. Namespaced with
// "repolens-" so it cannot collide with other sites/apps on the same
// origin that might also store a plain "theme" key.
const STORAGE_KEY = 'repolens-theme'

/**
 * getInitialTheme — decide the theme for first render.
 *
 * Input: none. Reads localStorage directly.
 * Output: the saved Theme if it is exactly "dark" or "light",
 *   otherwise "dark" (the prototype default).
 *
 * Important tasks:
 *   - Validate the stored value instead of trusting it blindly, since
 *     localStorage is plain text anyone/anything could have written.
 *   - Survive localStorage throwing (private browsing modes and some
 *     browser settings can block storage access entirely).
 */
export function getInitialTheme(): Theme {
  try {
    // localStorage.getItem returns the saved string, or null when the
    // key was never saved (first visit).
    const saved = window.localStorage.getItem(STORAGE_KEY)

    // Only the two known values are accepted; anything else (null,
    // stale values from an older version, manual edits) falls through
    // to the dark default below.
    if (saved === 'dark' || saved === 'light') {
      return saved
    }
  } catch {
    // Storage blocked/unavailable: ignore the error and use the
    // default. The app must still work without persistence.
  }

  // Default theme: dark, like the prototype.
  return 'dark'
}

/**
 * applyTheme — make a theme visible and remember it.
 *
 * Input: theme — the Theme to activate ("dark" or "light").
 * Output: none. Side effects only (page attribute + storage).
 *
 * Important tasks:
 *   - Set data-theme on <html>; index.css token overrides key off
 *     this attribute, which is what actually recolours the page.
 *   - Save the choice so the next reload starts in the same theme.
 */
export function applyTheme(theme: Theme): void {
  // document.documentElement is the <html> element. Setting
  // dataset.theme writes the attribute data-theme="<theme>" on it.
  document.documentElement.dataset.theme = theme

  try {
    // Persist for the next visit. Wrapped in try/catch for the same
    // storage-blocked cases as getInitialTheme: failing to save must
    // never break the visible theme switch above.
    window.localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    // Ignore: theme still applied for this session, it just will not
    // be remembered after reload.
  }
}
