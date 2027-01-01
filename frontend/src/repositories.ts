/**
 * repositories.ts — Repository type + sample gallery data (Task 8).
 *
 * Purpose: Define the shape one gallery card needs, and provide
 *   sample repositories so the gallery can be built and judged
 *   visually before API wiring (a later task).
 * Working: Repository mirrors the real gallery API response
 *   (GET /v1/repositories: owner, repo, file_count, total_lines,
 *   indexed_at, languages) converted to camelCase, plus the two
 *   prototype card fields the API does not return yet
 *   (description, stars) marked optional. When API wiring lands,
 *   fetch replaces sampleRepositories and this type stays.
 * Responsibilities: type definition + sample data only, no fetching.
 * Relations: Gallery.tsx/RepoCard.tsx consume Repository;
 *   App.tsx passes sampleRepositories into Gallery for now.
 */

/** One language slice from the API: name + line count. */
export type RepositoryLanguage = {
  language: string
  lineCount: number
}

/** One indexed repository, gallery-card shape. */
export type Repository = {
  owner: string
  repo: string
  fileCount: number
  totalLines: number
  indexedAt: string
  languages: RepositoryLanguage[]
  // Prototype card fields, not in API response yet — optional so
  // real API data without them still typechecks; card hides them.
  description?: string
  stars?: string
}

/**
 * Sample data matching the prototype's two indexed repos exactly
 * (owner/name/description/stars copied from prototype source).
 * Replaced by GET /v1/repositories in the API-wiring task.
 */
export const sampleRepositories: Repository[] = [
  {
    owner: 'amritrwt22',
    repo: 'repolens',
    fileCount: 49,
    totalLines: 11046,
    indexedAt: '2026-09-18T00:00:00Z',
    languages: [{ language: 'Python', lineCount: 11046 }],
    description:
      'Ask questions about a codebase and get answers cited to the exact file and line range they came from.',
    stars: '24',
  },
  {
    owner: 'amritrwt22',
    repo: 'WorkWave-main',
    fileCount: 153,
    totalLines: 14808,
    indexedAt: '2026-09-18T00:00:00Z',
    languages: [{ language: 'JavaScript', lineCount: 14808 }],
    description:
      'Indexed JavaScript repository. Ask anything about how it is put together and verify every answer against the source.',
    stars: '9',
  },
]
