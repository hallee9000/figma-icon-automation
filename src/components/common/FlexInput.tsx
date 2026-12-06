import type { ChangeEventHandler, MouseEventHandler } from 'react'
import { classNames } from '../../classNames'
import CloseIcon from './CloseIcon'

type FlexInputProps = {
  value: string
  full?: boolean
  onChange?: ChangeEventHandler<HTMLInputElement>
  onDelete?: MouseEventHandler<HTMLDivElement>
}

export default function FlexInput({ value, full, onChange, onDelete }: FlexInputProps) {
  return (
    <div className={classNames('group relative inline-flex h-7 px-2 py-1', full && 'w-full')}>
      <span aria-hidden="true" className="inline-block min-w-0.5 text-[12px] text-[blueviolet]">{value}</span>
      <input
        className={classNames(
          'peer absolute top-0 left-0 h-7 w-full rounded-sm border-0 bg-field px-2 py-1 text-[12px] text-foreground outline-none',
          'hover:bg-field-hover focus:outline-2 focus:outline-offset-0 focus:outline-solid focus:outline-brand',
        )}
        value={value}
        onChange={onChange}
      />
      <div
        className="absolute -top-1 -right-1 z-1 hidden cursor-pointer rounded-[10px] bg-field p-0.5 group-hover:block hover:bg-field-hover peer-focus:hidden"
        onClick={onDelete}
      >
        <CloseIcon size={14} />
      </div>
    </div>
  )
}
