import type { PluginMessage, UIMessage } from './messages'

figma.showUI(__html__, { width: 320, height: 436, themeColors: true })

let pendingSave = Promise.resolve()

function saveSetting(key: string, value: unknown) {
  pendingSave = pendingSave
    .then(() => figma.clientStorage.setAsync(key, value))
    .catch(() => {
      figma.notify('Could not save plugin settings.', { error: true })
    })
}

async function loadSettings() {
  try {
    const [githubData, webhookData] = await Promise.all([
      figma.clientStorage.getAsync('githubData'),
      figma.clientStorage.getAsync('webhookData'),
    ])
    const message: PluginMessage = {
      type: 'settingsLoaded',
      settings: {
        githubData: githubData || null,
        webhookData: webhookData || null,
      },
    }
    figma.ui.postMessage(message)
  } catch {
    const message: PluginMessage = { type: 'settingsError' }
    figma.ui.postMessage(message)
  }
}

figma.ui.onmessage = async (message: UIMessage) => {
  switch (message.type) {
    case 'loadSettings':
      await loadSettings()
      break
    case 'setGithubData':
      saveSetting('githubData', message.githubData)
      break
    case 'setWebhookData':
      saveSetting('webhookData', message.webhookData ?? '')
      break
    case 'cancel':
      await pendingSave
      figma.closePlugin()
      break
  }
}
