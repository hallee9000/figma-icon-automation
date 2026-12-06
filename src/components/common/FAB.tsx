import type { ComponentPropsWithRef } from 'react'
import { classNames } from '../../classNames'

export default function FAB({ className, ...props }: ComponentPropsWithRef<'button'>) {
  return (
    <button
      {...props}
      className={classNames(
        'fixed bottom-4 left-4 size-7 cursor-pointer rounded-full border border-solid border-brand bg-brand p-1 text-on-brand',
        'disabled:cursor-not-allowed disabled:opacity-32',
        className,
      )}
    />
  )
}
