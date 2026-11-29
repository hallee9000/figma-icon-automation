import type { GithubSettings } from '../src/messages'

type PackageContents = Record<string, unknown> & { version: string }

export type PackageInfo = {
  sha: string
  contents: PackageContents
}

const base = 'https://api.github.com'
const publishBranch = 'master'

async function request<T>(githubData: GithubSettings, path: string, options: RequestInit = {}): Promise<T> {
  const { owner, name, githubToken } = githubData
  const response = await fetch(`${base}/repos/${owner}/${name}/${path}`, {
    ...options,
    headers: {
      'content-type': 'application/json',
      Authorization: `token ${githubToken}`,
    },
  })
  if (!response.ok) {
    throw new Error(`GitHub request failed (HTTP ${response.status}).`)
  }
  return response.json()
}

export async function getPackage(githubData: GithubSettings, signal: AbortSignal): Promise<PackageInfo> {
  const { sha, content } = await request<{ sha: string; content: string }>(
    githubData,
    `contents/package.json?ref=${publishBranch}`,
    { signal },
  )
  const bytes = Uint8Array.from(atob(content), character => character.charCodeAt(0))
  const contents = JSON.parse(new TextDecoder().decode(bytes)) as PackageContents
  if (!sha || typeof contents?.version !== 'string') {
    throw new Error('The repository package.json is missing a version.')
  }
  return { sha, contents }
}

export async function createBranch(githubData: GithubSettings) {
  const { sha } = await request<{ sha: string }>(githubData, `commits/refs/heads/${publishBranch}`)
  const branch = `figma-update-${Date.now()}`
  await request(githubData, 'git/refs', {
    method: 'POST',
    body: JSON.stringify({ ref: `refs/heads/${branch}`, sha }),
  })
  return branch
}

export async function updatePackage(
  githubData: GithubSettings,
  branch: string,
  { sha, contents }: PackageInfo,
  version: string,
  message: string,
) {
  const bytes = new TextEncoder().encode(JSON.stringify({ ...contents, version }, null, 2))
  const content = btoa(Array.from(bytes, byte => String.fromCharCode(byte)).join(''))
  await request(githubData, 'contents/package.json', {
    method: 'PUT',
    body: JSON.stringify({ branch, sha, content, message }),
  })
}

export async function createPullRequest(githubData: GithubSettings, branch: string, version: string, message: string) {
  const { html_url } = await request<{ html_url: string }>(githubData, 'pulls', {
    method: 'POST',
    body: JSON.stringify({
      title: `[figma]:update to ${version}`,
      body: message,
      head: `${githubData.owner}:${branch}`,
      base: publishBranch,
    }),
  })
  return html_url
}
