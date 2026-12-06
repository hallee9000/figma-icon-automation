import type { ComponentPropsWithRef } from 'react'
import { classNames } from '../../classNames'

const variants = {
  default: 'bg-muted text-foreground',
  warning: 'bg-warning-muted text-warning',
  primary: 'bg-brand-muted text-brand',
  success: 'mb-2.5 rounded-sm border border-solid border-success-border bg-success-muted px-2.5 text-success',
}

type TipProps = ComponentPropsWithRef<'div'> & { variant?: keyof typeof variants }

export default function Tip({ variant = 'default', className, ...props }: TipProps) {
  return (
    <div
      {...props}
      className={classNames(
        'py-2 [&_a]:underline',
        variant !== 'success' && 'rounded-md px-3',
        variants[variant],
        className,
      )}
    />
  )
}

export function SuccessTip(props: ComponentPropsWithRef<'div'>) {
  return <Tip {...props} variant="success" role="status" />
}
