import { useId, type PropsWithChildren } from 'react'
import { createPortal } from 'react-dom'
import { classNames } from '../../classNames'
import CloseIcon from './CloseIcon'
import IconButton from './IconButton'

type ModalProps = {
  title: string
  isOpen: boolean
  onClose?: () => void
  closableByMask?: boolean
  width?: string
  zIndex?: number
}

export default function Modal({
  title,
  isOpen,
  onClose,
  closableByMask = true,
  width = '296px',
  zIndex = 1004,
  children,
}: PropsWithChildren<ModalProps>) {
  const titleId = useId()
  const fade = classNames(
    'transition-[opacity,visibility] duration-[240ms] ease-out motion-reduce:transition-none',
    isOpen ? 'visible opacity-100' : 'invisible opacity-0',
  )

  return createPortal(
    <>
      <div
        className={classNames('pointer-events-none fixed inset-0 flex items-center justify-center', fade)}
        style={{ zIndex }}
        inert={!isOpen}
      >
        <div
          className={classNames('relative max-h-full min-h-12 overflow-auto rounded-lg bg-background p-3', isOpen && 'pointer-events-auto')}
          style={{ width }}
          role="dialog"
          aria-labelledby={titleId}
        >
          <div className="mb-1 flex items-center justify-between text-[13px] font-semibold text-foreground">
            <span id={titleId}>{title}</span>
            <IconButton type="button" aria-label="Close" onClick={onClose}>
              <CloseIcon size={16} />
            </IconButton>
          </div>
          {children}
        </div>
      </div>
      <div
        className={classNames('fixed inset-0 bg-overlay', fade, !isOpen && 'pointer-events-none')}
        style={{ zIndex: zIndex - 1 }}
        aria-hidden="true"
        onClick={closableByMask ? onClose : undefined}
      />
    </>,
    document.body,
  )
}
