import type { WebhookSettings } from '../messages'
import { CheckboxLabel, Field, Hint, Input, TextArea } from '../styles'

export type WebhookDraft = WebhookSettings & { enabled: boolean }

type WebhookProps = {
  draft: WebhookDraft
  disabled: boolean
  onChange: (draft: WebhookDraft) => void
}

export default function Webhook({ draft, disabled, onChange }: WebhookProps) {
  return (
    <>
      <CheckboxLabel>
        <input
          type="checkbox"
          checked={draft.enabled}
          disabled={disabled}
          onChange={event => onChange({ ...draft, enabled: event.target.checked })}
        />
        Send a message to Slack/Lark
      </CheckboxLabel>
      {draft.enabled && (
        <>
          <Field>
            Webhook link
            <Input
              type="url"
              name="webhookUrl"
              value={draft.webhookUrl}
              disabled={disabled}
              onChange={event => onChange({ ...draft, webhookUrl: event.target.value })}
            />
          </Field>
          <Field>
            Message data (JSON)
            <TextArea
              rows={2}
              name="data"
              value={draft.data}
              disabled={disabled}
              onChange={event => onChange({ ...draft, data: event.target.value })}
            />
            <Hint>You can use $prUrl, $version, and $message in the message data.</Hint>
          </Field>
        </>
      )}
    </>
  )
}
