import { Modal } from './Modal'
import { useDialogStore } from '../../state/useDialogStore'

// 共通パターン3: 確認/警告ダイアログ（メッセージ＋OK/キャンセル）。
// バッチ3aで汎用化。DialogHostからは 'confirm' 固定IDで呼び出し、
// props.message / props.onConfirm / props.title 等を渡す形で使う。
export interface ConfirmDialogProps {
  title?: string
  message: string
  detail?: string
  okLabel?: string
  cancelLabel?: string
  onConfirm?: () => void
  hideCancel?: boolean
}

export function ConfirmDialog({
  title = '確認',
  message,
  detail,
  okLabel = 'OK',
  cancelLabel = 'キャンセル',
  onConfirm,
  hideCancel,
}: ConfirmDialogProps) {
  const closeDialog = useDialogStore((s) => s.closeDialog)

  return (
    <Modal
      id="confirm"
      title={title}
      width={420}
      footer={
        <>
          {!hideCancel && (
            <button className="ss-dlg-btn" onClick={() => closeDialog('confirm')}>
              {cancelLabel}
            </button>
          )}
          <button
            className="ss-dlg-btn primary"
            onClick={() => {
              onConfirm?.()
              closeDialog('confirm')
            }}
          >
            {okLabel}
          </button>
        </>
      }
    >
      <div className="ss-dlg-confirm-message">{message}</div>
      {detail && <div className="ss-dlg-hint" style={{ marginTop: 6 }}>{detail}</div>}
    </Modal>
  )
}
