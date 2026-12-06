import type { ComponentPropsWithRef } from 'react'
import { classNames } from '../../classNames'

export default function ErrorText({ className, ...props }: ComponentPropsWithRef<'p'>) {
  return <p {...props} role="alert" className={classNames('font-normal wrap-anywhere text-danger', className)} />
}
