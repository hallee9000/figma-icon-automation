import type { ComponentPropsWithRef } from 'react'
import { classNames } from '../../classNames'

export default function Main({ className, ...props }: ComponentPropsWithRef<'main'>) {
  return <main {...props} className={classNames('px-5 pt-4 pb-5', className)} />
}
