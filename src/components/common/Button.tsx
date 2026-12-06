import type { ComponentPropsWithRef } from 'react'
import { classNames } from '../../classNames'

const variants = {
  default: 'border-brand bg-brand text-on-brand',
  outline: 'border-brand bg-transparent text-brand',
  ghost: 'border-transparent bg-transparent text-brand',
}

const sizes = {
  normal: 'h-7 px-3 py-1 leading-4',
  small: 'h-6 px-1.5 py-0.5 leading-5',
}

type ButtonProps = ComponentPropsWithRef<'button'> & {
  full?: boolean
  size?: keyof typeof sizes
  variant?: keyof typeof variants
}

export default function Button({ full, size = 'normal', variant = 'default', className, ...props }: ButtonProps) {
  return (
    <button
      {...props}
      className={classNames(
        'relative flex cursor-pointer items-center justify-center gap-1 rounded-sm border border-solid text-[12px] no-underline disabled:cursor-not-allowed disabled:opacity-32',
        full ? 'w-full' : 'w-auto',
        sizes[size],
        variants[variant],
        className,
      )}
    />
  )
}
