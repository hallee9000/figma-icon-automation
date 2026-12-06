import type { ComponentPropsWithRef } from 'react'
import { classNames } from '../../classNames'

type IconButtonProps = ComponentPropsWithRef<'button'> & {
  size?: 'small' | 'normal'
  isSelected?: boolean
}

export default function IconButton({ size, isSelected, className, ...props }: IconButtonProps) {
  return (
    <button
      {...props}
      className={classNames(
        'relative flex cursor-pointer items-center justify-center rounded-sm border-0 text-center text-xs/4 text-foreground no-underline',
        'hover:bg-field active:bg-field-hover disabled:cursor-not-allowed disabled:opacity-32',
        size === 'small' ? 'p-0.5' : 'p-1',
        isSelected ? 'bg-field-hover' : 'bg-transparent',
        className,
      )}
    />
  )
}
