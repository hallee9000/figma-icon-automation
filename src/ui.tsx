import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import Publish from './components/Publish'
import Settings from './components/Settings'
import type { WebhookDraft } from './components/Webhook'
import { sendToPlugin, type GithubSettings, type PluginMessage, type PluginSettings } from './messages'
import { Button, ErrorText, GlobalStyle, Main, Navigation, NavigationButton } from './styles'

type View = 'settings' | 'publish'

function Plugin({ settings }: { settings: PluginSettings }) {
  const [githubData, setGithubData] = useState(settings.githubData)
  const [view, setView] = useState<View>(githubData ? 'publish' : 'settings')
  const [publishRevision, setPublishRevision] = useState(0)
  const [busy, setBusy] = useState(false)
  const [webhook, setWebhook] = useState<WebhookDraft>({
    enabled: Boolean(settings.webhookData),
    webhookUrl: settings.webhookData?.webhookUrl ?? '',
    data: settings.webhookData?.data ?? '',
  })

  function saveGithub(next: GithubSettings) {
    sendToPlugin({ type: 'setGithubData', githubData: next })
    setGithubData(next)
    setPublishRevision(revision => revision + 1)
    setView('publish')
  }

  function changeWebhook(next: WebhookDraft) {
    setWebhook(next)

    if (!next.enabled) {
      sendToPlugin({ type: 'setWebhookData', webhookData: null })
    } else if (next.webhookUrl && next.data) {
      const { webhookUrl, data } = next
      sendToPlugin({ type: 'setWebhookData', webhookData: { webhookUrl, data } })
    }
  }

  return (
    <>
      {githubData && (
        <Navigation aria-label="Plugin pages">
          <NavigationButton aria-pressed={view === 'settings'} disabled={busy} onClick={() => setView('settings')}>
            Settings
          </NavigationButton>
          <NavigationButton aria-pressed={view === 'publish'} disabled={busy} onClick={() => setView('publish')}>
            Publish
          </NavigationButton>
        </Navigation>
      )}
      <Main>
        {view === 'settings' && <Settings githubData={githubData} onSave={saveGithub} />}
        {githubData && (
          <section hidden={view !== 'publish'} aria-label="Publish">
            <Publish
              key={publishRevision}
              githubData={githubData}
              webhook={webhook}
              onWebhookChange={changeWebhook}
              busy={busy}
              onBusyChange={setBusy}
            />
          </section>
        )}
      </Main>
    </>
  )
}

function App() {
  const [message, setMessage] = useState<PluginMessage | null>(null)

  function requestSettings() {
    setMessage(null)
    sendToPlugin({ type: 'loadSettings' })
  }

  useEffect(() => {
    function handleMessage(event: MessageEvent<{ pluginMessage?: PluginMessage }>) {
      const pluginMessage = event.data?.pluginMessage
      if (pluginMessage?.type === 'settingsLoaded' || pluginMessage?.type === 'settingsError') {
        setMessage(pluginMessage)
      }
    }

    window.addEventListener('message', handleMessage)
    sendToPlugin({ type: 'loadSettings' })
    return () => window.removeEventListener('message', handleMessage)
  }, [])

  if (message?.type === 'settingsLoaded') {
    return <Plugin settings={message.settings} />
  }

  return (
    <Main>
      {message?.type === 'settingsError' ? (
        <>
          <ErrorText>Could not load plugin settings.</ErrorText>
          <Button onClick={requestSettings}>Retry</Button>
        </>
      ) : (
        <p role="status">Loading settings…</p>
      )}
    </Main>
  )
}

const root = document.getElementById('react-page')
if (!root) {
  throw new Error('Missing plugin UI root.')
}

createRoot(root).render(
  <>
    <GlobalStyle />
    <App />
  </>,
)
