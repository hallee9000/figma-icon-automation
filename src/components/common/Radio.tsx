import type { ComponentPropsWithRef } from 'react'
import { classNames } from '../../classNames'

type RadioProps = Omit<ComponentPropsWithRef<'input'>, 'type'>

export default function Radio({ children, className, name = '', checked = false, ...props }: RadioProps) {
  return (
    <label className={classNames('relative flex cursor-pointer items-center gap-1 py-1 text-xs/4 text-foreground', className)}>
      <input {...props} type="radio" checked={checked} name={name} className="peer sr-only" />
      <span
        aria-hidden="true"
        className={classNames(
          'grid size-4 shrink-0 place-items-center rounded-full border border-solid border-field-border',
          'peer-checked:border-brand peer-checked:bg-brand peer-checked:after:bg-on-brand',
          'peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-solid peer-focus-visible:outline-brand',
          'after:size-1.5 after:rounded-full',
        )}
      />
      {children}
    </label>
  )
}
