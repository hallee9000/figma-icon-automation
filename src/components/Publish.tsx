import { useEffect, useState, type FormEvent } from 'react'
import { createBranch, createPullRequest, getPackage, updatePackage, type PackageInfo } from '../../api/github'
import { sendNotification } from '../../api/webhook'
import { sendToPlugin, type GithubSettings } from '../messages'
import { Button, ButtonRow, ErrorText, Field, Form, Input, PrimaryButton, Success, TextArea } from '../styles'
import Webhook, { type WebhookDraft } from './Webhook'

type PublishProps = {
  githubData: GithubSettings
  webhook: WebhookDraft
  onWebhookChange: (draft: WebhookDraft) => void
  busy: boolean
  onBusyChange: (busy: boolean) => void
}

function versionValue(version: string) {
  const [major, minor, patch] = version.split('.').map(Number)
  return major * 10000 + minor * 100 + patch
}

export default function Publish({ githubData, webhook, onWebhookChange, busy, onBusyChange }: PublishProps) {
  const [packageInfo, setPackageInfo] = useState<PackageInfo | null>(null)
  const [packageError, setPackageError] = useState('')
  const [loadAttempt, setLoadAttempt] = useState(0)
  const [version, setVersion] = useState('')
  const [message, setMessage] = useState('')
  const [versionError, setVersionError] = useState('')
  const [messageError, setMessageError] = useState('')
  const [publishError, setPublishError] = useState('')
  const [prUrl, setPrUrl] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    getPackage(githubData, controller.signal).then(
      result => {
        if (!controller.signal.aborted) setPackageInfo(result)
      },
      error => {
        if (!controller.signal.aborted) {
          setPackageError(`Could not load the current version. ${error.message}`)
        }
      },
    )
    return () => controller.abort()
  }, [githubData, loadAttempt])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy || !packageInfo) return

    let versionWarning = ''
    if (!version) {
      versionWarning = 'Version is required.'
    } else if (!/^[0-9]\d?(\.(0|[1-9]\d?)){2}$/.test(version)) {
      versionWarning = 'Enter a version like 1.17.2.'
    } else if (versionValue(version) <= versionValue(packageInfo.contents.version)) {
      versionWarning = 'The new version must be greater than the current version.'
    }

    const messageWarning = message.trim() ? '' : 'Commit message is required.'
    setVersionError(versionWarning)
    setMessageError(messageWarning)
    if (versionWarning || messageWarning) return

    setPublishError('')
    onBusyChange(true)
    try {
      const branch = await createBranch(githubData)
      await updatePackage(githubData, branch, packageInfo, version, message)
      const url = await createPullRequest(githubData, branch, version, message)
      setPrUrl(url)

      if (webhook.enabled && webhook.webhookUrl && webhook.data) {
        try {
          await sendNotification(webhook, url, version, message)
        } catch {
          setPublishError('Could not send the Slack/Lark notification.')
        }
      }
    } catch (error) {
      const detail = error instanceof Error ? ` ${error.message}` : ''
      setPublishError(`Could not create the pull request.${detail}`)
    } finally {
      onBusyChange(false)
    }
  }

  function close() {
    sendToPlugin({ type: 'cancel' })
  }

  if (prUrl) {
    return (
      <>
        <Success>
          Pull request created. Merge it on GitHub to publish your icons to NPM.{' '}
          <a href={prUrl} target="_blank" rel="noreferrer">Open pull request</a>
          {busy && <p>Sending notification…</p>}
        </Success>
        {publishError && <ErrorText>{publishError}</ErrorText>}
        <Button type="button" onClick={close} disabled={busy}>Close</Button>
      </>
    )
  }

  return (
    <Form onSubmit={handleSubmit}>
      {packageInfo && <p>Current version <strong>{packageInfo.contents.version}</strong></p>}
      {!packageInfo && !packageError && <p role="status">Loading current version…</p>}
      {packageError && (
        <>
          <ErrorText>{packageError}</ErrorText>
          <Button type="button" onClick={() => {
            setPackageError('')
            setLoadAttempt(attempt => attempt + 1)
          }}>Retry</Button>
        </>
      )}
      <Field>
        New version
        <Input
          name="version"
          placeholder="1.17.2"
          value={version}
          disabled={busy}
          aria-invalid={Boolean(versionError)}
          aria-describedby={versionError ? 'version-error' : undefined}
          onChange={event => setVersion(event.target.value)}
        />
        {versionError && <ErrorText as="span" id="version-error">{versionError}</ErrorText>}
      </Field>
      <Field>
        Commit message
        <TextArea
          name="message"
          rows={2}
          value={message}
          disabled={busy}
          aria-invalid={Boolean(messageError)}
          aria-describedby={messageError ? 'message-error' : undefined}
          onChange={event => setMessage(event.target.value)}
        />
        {messageError && <ErrorText as="span" id="message-error">{messageError}</ErrorText>}
      </Field>
      <Webhook draft={webhook} disabled={busy} onChange={onWebhookChange} />
      {publishError && <ErrorText>{publishError}</ErrorText>}
      <ButtonRow>
        <PrimaryButton type="submit" disabled={busy || !packageInfo}>
          {busy ? 'Pushing…' : 'Push to GitHub'}
        </PrimaryButton>
        <Button type="button" onClick={close} disabled={busy}>Close</Button>
      </ButtonRow>
    </Form>
  )
}
