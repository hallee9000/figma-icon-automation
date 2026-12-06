import type { WebhookSettings } from '../src/messages'

export async function sendNotification({ webhookUrl, data }: WebhookSettings, prUrl: string, version: string, message: string) {
  const response = await fetch(`https://figma-handoff-cors.herokuapp.com/${webhookUrl}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: data
      .replace(/\$prUrl/g, () => prUrl)
      .replace(/\$version/g, () => version)
      .replace(/\$message/g, () => message),
  })
  if (!response.ok) {
    throw new Error(`Notification failed (HTTP ${response.status}).`)
  }
}
