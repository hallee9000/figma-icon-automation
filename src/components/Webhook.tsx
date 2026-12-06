import type { WebhookSettings } from '../messages'
import Checkbox from './common/Checkbox'
import FormItem from './common/FormItem'
import Input from './common/Input'
import Textarea from './common/Textarea'

export type WebhookDraft = WebhookSettings & { enabled: boolean }

type WebhookProps = {
  draft: WebhookDraft
  disabled: boolean
  onChange: (draft: WebhookDraft) => void
}

export default function Webhook({ draft, disabled, onChange }: WebhookProps) {
  return (
    <>
      <Checkbox
        checked={draft.enabled}
        disabled={disabled}
        onChange={event => onChange({ ...draft, enabled: event.target.checked })}
      >
        Send a message to Slack/Lark
      </Checkbox>
      {draft.enabled && (
        <>
          <FormItem label="Webhook link" htmlFor="webhook-url">
            <Input
              id="webhook-url"
              type="url"
              name="webhookUrl"
              value={draft.webhookUrl}
              disabled={disabled}
              onChange={event => onChange({ ...draft, webhookUrl: event.target.value })}
            />
          </FormItem>
          <FormItem
            label="Message data (JSON)"
            htmlFor="webhook-data"
            message="You can use $prUrl, $version, and $message in the message data."
            messageId="webhook-data-hint"
          >
            <Textarea
              id="webhook-data"
              aria-describedby="webhook-data-hint"
              rows={2}
              name="data"
              value={draft.data}
              disabled={disabled}
              onChange={event => onChange({ ...draft, data: event.target.value })}
            />
          </FormItem>
        </>
      )}
    </>
  )
}
