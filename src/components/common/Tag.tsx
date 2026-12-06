import type { ComponentPropsWithRef } from 'react'
import { classNames } from '../../classNames'

export default function Tag({ className, ...props }: ComponentPropsWithRef<'div'>) {
  return (
    <div
      {...props}
      className={classNames(
        'inline-flex h-4.5 shrink-0 items-center gap-0.5 overflow-hidden rounded-sm bg-field-hover px-1.5 py-0.5 text-foreground',
        className,
      )}
    />
  )
}
