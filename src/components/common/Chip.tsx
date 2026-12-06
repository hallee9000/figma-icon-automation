import type { ComponentPropsWithRef } from 'react'
import { classNames } from '../../classNames'

type ChipProps = ComponentPropsWithRef<'div'> & { isSelected?: boolean }

export default function Chip({ isSelected, className, ...props }: ChipProps) {
  return (
    <div
      {...props}
      className={classNames(
        'inline-flex h-6 cursor-pointer items-center gap-1 rounded-full px-2 py-0.5 text-[12px]',
        isSelected ? 'bg-inverse text-on-inverse' : 'bg-field text-foreground hover:bg-field-hover',
        className,
      )}
    />
  )
}
