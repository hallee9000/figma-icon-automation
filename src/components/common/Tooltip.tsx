import type { CSSProperties, PropsWithChildren, ReactNode } from 'react'
import { classNames } from '../../classNames'

const positions = {
  up: 'bottom-full left-1/2 -translate-x-1/2',
  down: 'top-full left-1/2 -translate-x-1/2',
  left: 'top-1/2 right-full -translate-y-1/2',
  right: 'top-1/2 left-full -translate-y-1/2',
}

type TooltipProps = {
  content: ReactNode
  direction?: keyof typeof positions
  isOpen?: boolean
  padding?: string | number
  zIndex?: number
  className?: string
  styles?: CSSProperties
  tipContentClassName?: string
}

export default function Tooltip({
  content,
  children,
  direction = 'up',
  isOpen,
  padding = '6px 8px',
  zIndex = 9999,
  className,
  styles,
  tipContentClassName,
}: PropsWithChildren<TooltipProps>) {
  return (
    <div className={classNames('group/tooltip relative inline-flex', className)} style={styles}>
      {children}
      <div
        className={classNames(
          'absolute w-max max-w-[min(200px,90vw)] rounded-sm bg-inverse text-[11px]/3 text-on-inverse',
          positions[direction],
          isOpen ? 'visible' : 'invisible',
          isOpen === undefined && 'group-hover/tooltip:visible group-focus-within/tooltip:visible',
          tipContentClassName,
        )}
        style={{ padding, zIndex }}
        role="tooltip"
      >
        {content}
      </div>
    </div>
  )
}
