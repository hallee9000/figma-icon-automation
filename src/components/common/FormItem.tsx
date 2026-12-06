import type { PropsWithChildren, ReactNode } from 'react'
import { classNames } from '../../classNames'
import ErrorText from './ErrorText'

type FormItemProps = {
  layout?: 'vertical' | 'horizontal'
  label?: ReactNode
  htmlFor?: string
  message?: string
  messageId?: string
  hasError?: boolean
  marginBottom?: number
  gap?: number
}

export default function FormItem({
  layout = 'vertical',
  label,
  htmlFor,
  message = '',
  messageId,
  hasError = false,
  marginBottom = 0,
  gap = 2,
  children,
}: PropsWithChildren<FormItemProps>) {
  return (
    <div
      className={classNames('flex [&_[data-form-control]]:w-full', layout === 'vertical' && 'flex-col')}
      style={{ gap, marginBottom }}
    >
      {typeof label === 'string' ? <label className="mb-1 text-[12px] font-semibold" htmlFor={htmlFor}>{label}</label> : label}
      {children}
      {message && (hasError
        ? <ErrorText id={messageId}>{message}</ErrorText>
        : <p className="wrap-anywhere text-muted-foreground" id={messageId}>{message}</p>)}
    </div>
  )
}
