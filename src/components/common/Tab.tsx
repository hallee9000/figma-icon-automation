import type { ComponentPropsWithRef } from 'react'
import { classNames } from '../../classNames'

type TabItemProps = ComponentPropsWithRef<'button'> & { active?: boolean }

export function TabItem({ active, className, ...props }: TabItemProps) {
  return (
    <button
      {...props}
      aria-pressed={active ?? props['aria-pressed']}
      className={classNames(
        'flex cursor-pointer items-center gap-1 whitespace-nowrap border-0 bg-transparent px-1.5 py-1 text-[12px] font-semibold text-muted-foreground',
        'transition-all duration-200 aria-pressed:inset-shadow-[0_-2px_var(--figma-color-bg-brand,#0d99ff)] aria-pressed:text-foreground',
        'enabled:hover:text-foreground focus-visible:-outline-offset-2 disabled:cursor-default disabled:opacity-65',
        className,
      )}
    />
  )
}

type TabProps = ComponentPropsWithRef<'nav'> & { height?: string }

export function Tab({ height = '36px', className, style, ...props }: TabProps) {
  return (
    <nav
      {...props}
      className={classNames('flex shrink-0 overflow-auto border-x-0 border-t-0 border-b border-solid border-border', className)}
      style={{ height, ...style }}
    />
  )
}

export function StickyTab({ className, ...props }: TabProps) {
  return <Tab {...props} className={classNames('sticky top-0 z-1 bg-background px-3', className)} />
}

export default Tab
