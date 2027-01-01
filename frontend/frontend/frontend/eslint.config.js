/**
 * eslint.config.js — ESLint code-mistake checker configuration.
 *
 * Purpose: Catch code mistakes before they ship — unused imports/vars
 *   (useless threads on clothes), wrong React hook usage, unsafe patterns.
 * Working: `npm run lint` reads every .ts/.tsx file, applies rule sets
 *   below, reports file + line + problem. Exit code non-zero on error,
 *   so CI (later task) fails the push automatically.
 * Responsibilities: JavaScript rules, TypeScript rules, React hooks
 *   rules, React Refresh rules. NOT formatting — Prettier owns style.
 * Relations: package.json "lint" script runs this; .prettierrc.json is
 *   the formatting partner; tsconfig*.json owns type checking.
 */

// js: ESLint's own recommended JavaScript rules (no-undef, no-unused-vars...).
import js from '@eslint/js'
// globals: list of browser globals (window, document, localStorage)
// so ESLint does not report them as undefined variables.
import globals from 'globals'
// reactHooks: rules that hooks (useState/useEffect) are called correctly —
// top level only, complete dependency arrays, no stale closures.
import reactHooks from 'eslint-plugin-react-hooks'
// reactRefresh: warns when a file exports non-components, which breaks
// Vite Fast Refresh (hot reload) during development.
import reactRefresh from 'eslint-plugin-react-refresh'
// tseslint: TypeScript parser + recommended TS rules, so ESLint
// understands types, interfaces and .tsx syntax.
import tseslint from 'typescript-eslint'

// Flat config: array of config blocks, applied in order.
export default tseslint.config(
  // Block 1: never lint build output or dependencies.
  { ignores: ['dist', 'node_modules'] },
  {
    // Block 2: apply to all TypeScript source files.
    files: ['**/*.{ts,tsx}'],
    // extends: start from recommended rule sets, then add ours below.
    extends: [
      js.configs.recommended, // base JavaScript mistakes
      ...tseslint.configs.recommended, // TypeScript mistakes
      reactHooks.configs.flat.recommended, // React hooks correctness
      reactRefresh.configs.vite, // Fast Refresh safety
    ],
    languageOptions: {
      // ecmaVersion: modern JavaScript syntax allowed.
      ecmaVersion: 2023,
      // globals: browser environment names are defined.
      globals: globals.browser,
    },
  },
)
