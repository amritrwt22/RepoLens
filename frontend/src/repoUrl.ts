/**
 * repoUrl.ts — GitHub repo URL parsing for the hero input.
 * Purpose: validate pasted URL with prototype error messages.
 * Relations: Hero.tsx calls parseRepoInput on submit.
 */
/**
 * Parse a pasted GitHub repo URL.
 * Input: raw string. Output: {owner, repo} or {error} message.
 * Accepts github.com/owner/repo with optional https://, www., .git.
 */
export function parseRepoInput(
  rawInput: string,
): { owner: string; repo: string } | { error: string } {
  const raw = rawInput.trim()
  if (!raw)
    return { error: 'Paste a GitHub repository URL first — for example github.com/owner/repo.' }
  if (/\s/.test(raw))
    return {
      error: 'That has spaces in it — paste just the repository URL, like github.com/owner/repo.',
    }
  const cleaned = raw
    .replace(/^https?:\/\//i, '')
    .replace(/^www\./i, '')
    .replace(/\.git$/i, '')
    .replace(/\/$/, '')
  const parts = cleaned.split('/')
  if (parts[0].toLowerCase() !== 'github.com') {
    return {
      error:
        'RepoLens only indexes public GitHub repositories for now — paste a github.com/owner/repo link.',
    }
  }
  if (parts.length === 2)
    return {
      error:
        'That GitHub link is missing the repository name — it should look like github.com/owner/repo.',
    }
  if (parts.length !== 3 || !parts[1] || !parts[2]) {
    return {
      error:
        "That doesn't look like a repository — try github.com/owner/repo, with the owner and repo name.",
    }
  }
  return { owner: parts[1], repo: parts[2] }
}
