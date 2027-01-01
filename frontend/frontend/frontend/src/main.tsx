/**
 * main.tsx — Entry point of the RepoLens frontend.
 *
 * Purpose:
 *   This is the first TypeScript file the browser runs. Its only job is to
 *   start React and place the App component on the page.
 *
 * Working:
 *   Browser loads index.html -> index.html loads this file ->
 *   this file finds <div id="root"> -> React renders <App /> inside it.
 *
 * Responsibilities:
 *   - Import global CSS so styles apply to whole app.
 *   - Create React root attached to #root div.
 *   - Render App inside StrictMode (development checks).
 *
 * Relations:
 *   index.html provides #root and loads this file.
 *   App.tsx provides the actual screen component.
 *   index.css provides global styles.
 */

// StrictMode: React development helper. It double-checks some work in
// development to catch bugs early. It does not change production UI.
import { StrictMode } from 'react'

// createRoot: connects React to a real DOM element in browser page.
import { createRoot } from 'react-dom/client'

// Global CSS. Importing here makes styles available to every component.
import './index.css'

// App: root component, the whole screen tree starts from here.
import App from './App.tsx'

// document.getElementById('root') finds <div id="root"> in index.html.
// The trailing ! is TypeScript: "trust me, this element exists".
// createRoot(...).render(...) tells React: draw App inside that div.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
