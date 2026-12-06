import { classNames } from '../../classNames'

type Menu = {
  key: string
  label: string
}

type ButtonGroupProps = {
  menus: Menu[]
  marginBottom?: number | string
  selectedKey: string
  onSelect: (key: string) => void
}

export default function ButtonGroup({ menus, marginBottom, selectedKey, onSelect }: ButtonGroupProps) {
  return (
    <div className="flex items-center gap-1 rounded-lg bg-field p-1" style={{ marginBottom }}>
      {menus.map(({ key, label }) => (
        <div
          key={key}
          className={classNames('flex-1 cursor-pointer rounded-sm p-1 text-center', selectedKey === key && 'bg-background shadow-xs')}
          onClick={() => onSelect(key)}
        >
          {label}
        </div>
      ))}
    </div>
  )
}
