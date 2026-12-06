import { useState, type FormEvent } from 'react'
import type { GithubSettings } from '../messages'
import Button from './common/Button'
import ErrorText from './common/ErrorText'
import Form from './common/Form'
import FormItem from './common/FormItem'
import Input from './common/Input'

type SettingsProps = {
  githubData: GithubSettings | null
  onSave: (settings: GithubSettings) => void
}

function parseRepository(input: string) {
  const address = input
    .replace(/^git@github\.com:/i, 'https://github.com/')
    .replace(/^github:/i, '')
    .replace(/^(?=(?:www\.)?github\.com\/)/i, 'https://')

  let url: URL
  try {
    url = new URL(address, 'https://github.com')
  } catch {
    return null
  }

  const isApi = url.hostname === 'api.github.com'
  if (!isApi && url.hostname !== 'github.com' && url.hostname !== 'www.github.com') {
    return null
  }

  const segments = url.pathname.split('/').filter(Boolean)
  const [owner, repository] = isApi && segments[0] === 'repos' ? segments.slice(1) : segments
  const name = repository?.replace(/\.git$/i, '')
  if (!owner || !/^[a-z0-9-]+$/i.test(owner) || !name || !/^[\w.-]+$/.test(name)) {
    return null
  }

  return { owner, name }
}

export default function Settings({ githubData, onSave }: SettingsProps) {
  const [githubRepo, setGithubRepo] = useState(
    githubData ? `https://github.com/${githubData.owner}/${githubData.name}` : '',
  )
  const [githubToken, setGithubToken] = useState(githubData?.githubToken ?? '')
  const [warning, setWarning] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const repo = parseRepository(githubRepo.trim())
    if (!githubRepo.trim()) {
      setWarning('GitHub repository is required.')
    } else if (!repo) {
      setWarning('GitHub repository URL is invalid.')
    } else if (!githubToken.trim()) {
      setWarning('GitHub token is required.')
    } else {
      onSave({ ...repo, githubToken: githubToken.trim() })
    }
  }

  return (
    <Form onSubmit={handleSubmit}>
      <p>
        Connect the GitHub repository that publishes your icon package.{' '}
        <a href="https://github.com/leadream/figma-icon-automation" target="_blank" rel="noreferrer">Setup guide</a>
      </p>
      {warning && <ErrorText>{warning}</ErrorText>}
      <FormItem label="GitHub repository URL" htmlFor="github-repo">
        <Input
          id="github-repo"
          name="githubRepo"
          placeholder="https://github.com/owner/repo"
          value={githubRepo}
          onChange={event => setGithubRepo(event.target.value)}
        />
      </FormItem>
      <FormItem label="GitHub token" htmlFor="github-token">
        <Input
          id="github-token"
          type="password"
          name="githubToken"
          autoComplete="off"
          value={githubToken}
          onChange={event => setGithubToken(event.target.value)}
        />
      </FormItem>
      <Button type="submit">{githubData ? 'Update' : 'Go'}</Button>
    </Form>
  )
}
