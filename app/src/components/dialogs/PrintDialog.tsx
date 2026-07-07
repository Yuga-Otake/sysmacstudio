import { Modal } from './Modal'
import { useDialogStore } from '../../state/useDialogStore'

// DLG-B-09: 印刷ダイアログ（オフライン照合結果）。OS標準の印刷ダイアログ相当のモック。
export function PrintDialog() {
  const closeDialog = useDialogStore((s) => s.closeDialog)

  return (
    <Modal
      id="offlineCompareDetail"
      title="印刷"
      width={360}
      footer={
        <>
          <button className="ss-dlg-btn" onClick={() => closeDialog('offlineCompareDetail')}>
            キャンセル
          </button>
          <button className="ss-dlg-btn primary" onClick={() => closeDialog('offlineCompareDetail')}>
            印刷
          </button>
        </>
      }
    >
      <div className="ss-dlg-row">
        <label>プリンタ</label>
        <select defaultValue="default">
          <option value="default">Microsoft Print to PDF</option>
          <option value="p1">Office_3F_Printer</option>
        </select>
      </div>
      <div className="ss-dlg-hint">
        差異がある回路部品はピンク色背景で印刷され、現在プロジェクトの回路が上段、照合対象プロジェクトの回路が下段に印刷されます（モック、実際の印刷は行いません）。
      </div>
    </Modal>
  )
}
