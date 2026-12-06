import type { ComponentPropsWithRef } from 'react'
import { classNames } from '../../classNames'

type SelectProps = Omit<ComponentPropsWithRef<'select'>, 'size'> & {
  size?: 'small' | 'normal'
  hasError?: boolean
}

export default function Select({ children, size, className, hasError, ...props }: SelectProps) {
  return (
    <div
      data-form-control=""
      className={classNames(
        'relative text-xs/4 text-foreground after:pointer-events-none after:absolute after:top-1/2 after:right-2',
        'after:size-0 after:-translate-y-1/2 after:border-4 after:border-b-0 after:border-solid after:border-transparent after:border-t-foreground',
        className,
      )}
    >
      <select
        {...props}
        className={classNames(
          'w-full appearance-none rounded-sm border border-solid bg-field px-2 py-0.5 text-[12px] text-foreground',
          'transition-all duration-[240ms] hover:bg-field-hover disabled:text-subtle-foreground',
          'focus:border-brand focus:outline-1 focus:outline-offset-0 focus:outline-solid focus:outline-brand',
          size === 'small' ? 'h-6' : 'h-7',
          hasError ? 'border-danger outline-1 outline-solid outline-danger' : 'border-transparent outline-none',
        )}
      >
        {children}
      </select>
    </div>
  )
}
