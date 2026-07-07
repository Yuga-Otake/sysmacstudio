import { useEffect } from 'react'
import type { ReactNode } from 'react'
import { useDialogStore, type DialogId } from '../../state/useDialogStore'

interface ModalProps {
  id: DialogId
  title: string
  children: ReactNode
  width?: number
  footer?: ReactNode
  onClose?: () => void
}

// 共通モーダルダイアログ。タイトルバー・閉じる×・ESCで閉じる・モーダルスタック対応。
// Sysmacダーク配色は theme.css の --ss-panel-header-* 等の変数を再利用する。
export function Modal({ id, title, children, width = 480, footer, onClose }: ModalProps) {
  const closeDialog = useDialogStore((s) => s.closeDialog)
  const stack = useDialogStore((s) => s.stack)

  const handleClose = () => {
    onClose?.()
    closeDialog(id)
  }

  // ESCで閉じるのは、このモーダルがスタックの最上位のときだけ
  const isTop = stack.length > 0 && stack[stack.length - 1].id === id

  useEffect(() => {
    if (!isTop) return
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        handleClose()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isTop])

  const zIndexBase = 1000 + stack.findIndex((e) => e.id === id) * 10

  return (
    <div className="ss-modal-overlay" style={{ zIndex: zIndexBase }} onMouseDown={handleClose}>
      <div
        className="ss-modal-window"
        style={{ width }}
        onMouseDown={(e) => e.stopPropagation()}
        role="dialog"
        aria-label={title}
      >
        <div className="ss-modal-titlebar">
          <span className="ss-modal-title">{title}</span>
          <button className="ss-modal-close" onClick={handleClose} title="閉じる" aria-label="閉じる">
            ✕
          </button>
        </div>
        <div className="ss-modal-body">{children}</div>
        {footer && <div className="ss-modal-footer">{footer}</div>}
      </div>
    </div>
  )
}
