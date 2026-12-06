import type { ComponentPropsWithRef } from 'react'
import { classNames } from '../../classNames'

export default function Textarea({ className, ...props }: ComponentPropsWithRef<'textarea'>) {
  return (
    <textarea
      {...props}
      className={classNames(
        'min-h-[42px] w-full resize-y rounded-sm border border-solid border-field-border bg-background p-1 text-xs/4 text-foreground outline-none',
        'aria-[invalid=true]:border-danger focus:border-brand focus:outline-1 focus:outline-offset-0 focus:outline-solid focus:outline-brand',
        className,
      )}
    />
  )
}
