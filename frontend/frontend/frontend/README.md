# RepoLens Frontend

The web interface for RepoLens: paste a public GitHub repository, get it
indexed, then ask questions about the codebase and receive answers with
citations that link back to the exact lines on GitHub.

This folder is a standalone React + TypeScript app. It talks to the
RepoLens Python backend over HTTP; it contains no backend logic of its
own.

## Current status

Early build, in small tasks. What exists today:

- Vite + React + TypeScript scaffold (`index.html` → `src/main.tsx` →
  `src/App.tsx`).
- Tailwind CSS styling with design tokens (colours/fonts defined once in
  `src/index.css`, used as utility classes in components).
- App shell: topbar with the neon cat logo, Gallery / About / GitHub
  links, and a dark/light theme toggle (dark by default, choice saved
  in `localStorage`, no wrong-theme flash on reload).
- Quality checks: ESLint, Prettier, and TypeScript typechecking.

Not built yet: home page (hero, add-repo input, gallery), repository
page, asking questions, and wiring to the backend API. The card shown
under the topbar is a placeholder proving the shell and theme work.

## Tech stack

| Piece      | What it does here                                             |
| ---------- | ------------------------------------------------------------- |
| React      | UI components (topbar, pages, cards)                          |
| TypeScript | Type safety: wrong props/data are caught before the code runs |
| Vite       | Dev server with hot reload, and the production bundler        |
| Tailwind   | Utility-class styling plus the shared design tokens           |
| ESLint     | Catches code mistakes (unused code, wrong React hooks)        |
| Prettier   | Keeps formatting consistent across every file                 |

GSAP is planned for animation work once the pages exist; it is not
installed yet.

## Running locally

Prerequisite: Node.js and npm installed.

```bash
cd frontend
npm install     # once, and again whenever dependencies change
npm run dev     # dev server at http://localhost:5173
```

`npm run dev` is for coding: it converts TypeScript on the fly and hot
reloads the page when a file is saved. No build is needed before it.

## Scripts

| Command                | What it does                                         |
| ---------------------- | ---------------------------------------------------- |
| `npm run dev`          | Start the local dev server (localhost:5173)          |
| `npm run build`        | Typecheck, then bundle production files into `dist/` |
| `npm run preview`      | Serve the built `dist/` locally to check it          |
| `npm run lint`         | ESLint: report code mistakes                         |
| `npm run format`       | Prettier: auto-format all files                      |
| `npm run format:check` | Prettier: verify formatting without changing files   |
| `npm run typecheck`    | TypeScript: check types only, no files written       |

`npm run build` is only for deployment (and for CI to prove the
production bundle can be created). Hosting serves the generated
`dist/` folder, never `src/` directly.

## Project structure

```text
frontend/
├── index.html              # Page shell; sets saved theme before React loads
├── public/
│   └── favicon.png         # Neon cat browser-tab icon
├── src/
│   ├── main.tsx            # Entry point: renders <App /> into #root
│   ├── App.tsx             # Root component: owns theme state, renders shell
│   ├── theme.ts            # Dark/light helpers (read, apply, persist)
│   ├── index.css           # Tailwind import + design tokens, both themes
│   ├── assets/
│   │   └── logo-cat-neon.png
│   └── components/
│       └── Topbar.tsx      # Logo, name, links, theme toggle button
├── eslint.config.js        # ESLint rules (TypeScript + React hooks)
├── .prettierrc.json        # Prettier style settings
├── vite.config.ts          # Vite plugins: React + Tailwind
└── package.json            # Dependencies and the scripts above
```

## How the theme works

1. `index.html` reads the saved theme from `localStorage` and sets
   `data-theme="dark"` or `"light"` on `<html>` before React loads, so
   there is no flash of the wrong theme.
2. `src/App.tsx` owns the theme in React state, starting from
   `getInitialTheme()` in `src/theme.ts` (dark when nothing is saved).
3. Clicking the topbar toggle flips the state; an effect calls
   `applyTheme()`, which updates `data-theme` and saves the choice.
4. `src/index.css` defines colour tokens per theme. Components use
   token utilities such as `bg-page`, `text-ink`, and `border-line`,
   so the whole page recolours when the attribute flips — no component
   needs to know which theme is active.

## Styling rules

- Style with Tailwind utility classes in the component, not separate
  CSS files per component.
- Colours come from the design tokens in `src/index.css`. Do not
  hardcode hex values in components.
- No blue anywhere in the UI; the neon cat logo is the one exception.
- Dark theme is the default; light theme must keep working for every
  new component.

## Code quality

Before committing, all four checks should pass:

```bash
npm run lint
npm run format:check
npm run typecheck
npm run build
```

CI will run the same commands on every push once it is set up, so
running them locally first keeps pushes green.

## Local docs

Personal study notes and the frontend implementation record live in
`frontend/docs/` on the developer's machine. That folder is listed in
`.gitignore` and is not part of the pushed repository.
