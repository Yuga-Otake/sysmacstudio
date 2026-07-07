import { Modal } from './Modal'
import { useAppStore, type OperatingMode } from '../../state/useAppStore'
import { useDialogStore } from '../../state/useDialogStore'

// DLG-MODE: 運転モード切替確認ダイアログ（RUN/PRGボタン押下時）
export function ModeConfirmDialog({ targetMode }: { targetMode: OperatingMode }) {
  const applyModeChange = useAppStore((s) => s.applyModeChange)
  const incrementClickCount = useAppStore((s) => s.incrementClickCount)
  const closeDialog = useDialogStore((s) => s.closeDialog)

  const modeLabel = targetMode === 'RUN' ? '運転モード' : 'プログラムモード'

  return (
    <Modal
      id="modeConfirm"
      title="動作モードの切替"
      width={380}
      footer={
        <>
          <button className="ss-dlg-btn" onClick={() => closeDialog('modeConfirm')}>
            キャンセル
          </button>
          <button
            className="ss-dlg-btn primary"
            onClick={() => {
              incrementClickCount()
              applyModeChange(targetMode)
              closeDialog('modeConfirm')
            }}
          >
            はい
          </button>
        </>
      }
    >
      <div className="ss-mode-confirm-body">
        <span className="ss-mode-confirm-icon">⚠</span>
        <span>コントローラの動作モードを「{modeLabel}」に切り替えます。よろしいですか？</span>
      </div>
    </Modal>
  )
}
