import type { ComponentPropsWithRef } from 'react'
import { classNames } from '../../classNames'

export default function Switch({ children, ...props }: Omit<ComponentPropsWithRef<'input'>, 'type'>) {
  return (
    <label className="relative cursor-pointer">
      <input {...props} type="checkbox" className={classNames('peer sr-only', props.className)} />
      <span
        aria-hidden="true"
        className={classNames(
          'flex h-3.5 w-[22px] items-center rounded-lg bg-field-disabled p-0.5',
          'after:size-2.5 after:rounded-full after:bg-background peer-checked:justify-end peer-checked:bg-brand',
          'peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-solid peer-focus-visible:outline-brand',
        )}
      />
      {children}
    </label>
  )
}
