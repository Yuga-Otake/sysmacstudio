import { Modal } from './Modal'
import { useDialogStore } from '../../state/useDialogStore'
import { useAppStore } from '../../state/useAppStore'
import { mockAxes } from '../../data/mockProject'

// DLG-M-10: MC試運転 開始時の安全確認警告ダイアログ。UC-M09手順A-4/5準拠。
// (推測) キャンセルボタンの有無は一次資料未確認だが、安全上の確認ダイアログのため安全側に倒してキャンセルボタンを設ける。
export function McTrialWarningDialog({ axisId }: { axisId?: string }) {
  const closeDialog = useDialogStore((s) => s.closeDialog)
  const startMcTrial = useAppStore((s) => s.startMcTrial)
  const incrementClickCount = useAppStore((s) => s.incrementClickCount)
  const openTab = useAppStore((s) => s.openTab)

  const resolvedAxisId = axisId ?? mockAxes[0]?.id ?? 'axis-0'

  return (
    <Modal
      id="mcTrialWarning"
      title="MC試運転の開始"
      width={480}
      footer={
        <>
          <button className="ss-dlg-btn" onClick={() => closeDialog('mcTrialWarning')}>キャンセル</button>
          <button
            className="ss-dlg-btn primary"
            onClick={() => {
              incrementClickCount()
              startMcTrial(resolvedAxisId)
              closeDialog('mcTrialWarning')
              openTab({ id: 'scr-m-04', label: 'MC試運転', kind: 'axis', editor: 'mcTrial' })
            }}
          >
            OK
          </button>
        </>
      }
    >
      <div className="ss-mode-confirm-body" style={{ alignItems: 'flex-start' }}>
        <span className="ss-mode-confirm-icon">⚠</span>
        <div>
          <p style={{ marginTop: 0 }}>
            MC試運転を開始します。実行中は稼動部が動作します。以下を確認してください。
          </p>
          <ul style={{ margin: 0, paddingLeft: 18 }}>
            <li>稼動部の周囲に人や障害物がないこと</li>
            <li>外部に非常停止装置を設置していること</li>
            <li>EtherCAT通信が確立していること</li>
            <li>運転実行中はツール占有モードとなり、プログラムからのモーション制御命令は無効になること</li>
          </ul>
        </div>
      </div>
    </Modal>
  )
}
