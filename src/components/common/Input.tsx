import type { ComponentPropsWithRef } from 'react'
import { classNames } from '../../classNames'

type InputProps = ComponentPropsWithRef<'input'> & { full?: boolean }

export default function Input({ full, className, ...props }: InputProps) {
  return (
    <input
      {...props}
      data-form-control=""
      className={classNames(
        'h-7 rounded-sm border-0 bg-field px-2 py-1 text-xs/4 text-foreground outline-none',
        'placeholder:text-muted-foreground hover:bg-field-hover',
        'focus:outline-2 focus:outline-offset-0 focus:outline-solid focus:outline-brand',
        'aria-[invalid=true]:inset-ring-1 aria-[invalid=true]:inset-ring-danger',
        full ? 'w-full' : 'w-auto',
        className,
      )}
    />
  )
}
