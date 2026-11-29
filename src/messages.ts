export type GithubSettings = {
  owner: string
  name: string
  githubToken: string
}

export type WebhookSettings = {
  webhookUrl: string
  data: string
}

export type PluginSettings = {
  githubData: GithubSettings | null
  webhookData: WebhookSettings | null
}

export type UIMessage =
  | { type: 'loadSettings' }
  | { type: 'setGithubData'; githubData: GithubSettings }
  | { type: 'setWebhookData'; webhookData: WebhookSettings | null }
  | { type: 'cancel' }

export type PluginMessage =
  | { type: 'settingsLoaded'; settings: PluginSettings }
  | { type: 'settingsError' }

export function sendToPlugin(pluginMessage: UIMessage) {
  parent.postMessage({ pluginMessage }, '*')
}
