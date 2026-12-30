/**
 * vite.config.ts — Vite build/dev-server configuration.
 *
 * Purpose: Tell Vite how to run and build this frontend.
 * Working: `npm run dev` starts dev server, converts TSX to JS, hot
 *   reloads. `npm run build` bundles production files into dist/.
 * Responsibilities: React plugin (TSX/Fast Refresh) and Tailwind
 *   plugin (utility classes become CSS).
 * Relations: package.json scripts call Vite; src/index.css imports
 *   Tailwind which this plugin processes.
 */
// react plugin: teaches Vite React syntax and fast refresh.
import react from '@vitejs/plugin-react'
// tailwindcss plugin: scans components for classes like p-6 and
// generates only the CSS actually used.
import tailwindcss from '@tailwindcss/vite'
// defineConfig: TypeScript checking/autocomplete for this config.
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // plugins: react() = React support, tailwindcss() = utility CSS.
  plugins: [react(), tailwindcss()],
})
