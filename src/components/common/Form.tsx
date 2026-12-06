import type { ComponentPropsWithRef } from 'react'
import { classNames } from '../../classNames'

export default function Form({ className, ...props }: ComponentPropsWithRef<'form'>) {
  return <form {...props} className={classNames('grid gap-2.5', className)} />
}

export function ButtonRow({ className, ...props }: ComponentPropsWithRef<'div'>) {
  return <div {...props} className={classNames('flex gap-2', className)} />
}
