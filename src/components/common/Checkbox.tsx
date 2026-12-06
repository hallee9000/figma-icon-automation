import type { ComponentPropsWithRef } from 'react'
import { classNames } from '../../classNames'

type CheckboxProps = Omit<ComponentPropsWithRef<'input'>, 'type'> & {
  reversed?: boolean
  indeterminate?: boolean
}

export default function Checkbox({ children, className, reversed, indeterminate = false, ...props }: CheckboxProps) {
  return (
    <label className={classNames(
      'relative flex cursor-pointer items-center gap-1 py-1 text-xs/4 text-foreground has-[:disabled]:cursor-not-allowed',
      reversed && 'flex-row-reverse',
      className,
    )}>
      <input
        {...props}
        type="checkbox"
        className="peer sr-only"
        aria-checked={indeterminate ? 'mixed' : undefined}
      />
      <span aria-hidden="true" className={classNames(
        'grid size-4 shrink-0 place-items-center rounded-sm border border-solid peer-disabled:opacity-55',
        'peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-solid peer-focus-visible:outline-brand',
        indeterminate
          ? 'border-brand bg-brand text-on-brand'
          : 'border-field-border text-transparent peer-checked:border-brand peer-checked:bg-brand peer-checked:text-on-brand',
      )}>
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d={indeterminate ? 'M4.5 8h7' : 'm4.5 8.5 2 2 5-5'} />
        </svg>
      </span>
      {children}
    </label>
  )
}
