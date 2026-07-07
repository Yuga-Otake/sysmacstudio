import { Modal } from './Modal'
import { useDialogStore } from '../../state/useDialogStore'
import { mockSyncDiffDetail } from '../../data/mockSyncData'

// DLG-B-05: 詳細照合ウィンドウ（同期）
export function SyncDetailDialog({ rowId, label }: { rowId: string; label: string }) {
  const closeDialog = useDialogStore((s) => s.closeDialog)
  const lines = mockSyncDiffDetail[rowId] ?? []

  return (
    <Modal
      id="syncDetail"
      title={`詳細照合 - ${label}`}
      width={720}
      footer={
        <button className="ss-dlg-btn primary" onClick={() => closeDialog('syncDetail')}>
          戻る
        </button>
      }
    >
      <div className="ss-diff-body">
        <div className="ss-diff-panes">
          <div className="ss-diff-pane">
            <div className="ss-diff-pane-title">パソコン側</div>
            {lines.map((l) => (
              <div key={l.no} className={`ss-diff-line ${l.kind === 'diff' ? 'diff' : l.kind === 'onlyleft' ? 'onlyleft' : ''}`}>
                {l.no}: {l.pcText}
              </div>
            ))}
            {lines.length === 0 && <div className="ss-output-muted">相違はありません</div>}
          </div>
          <div className="ss-diff-pane">
            <div className="ss-diff-pane-title">コントローラ側</div>
            {lines.map((l) => (
              <div key={l.no} className={`ss-diff-line ${l.kind === 'diff' ? 'diff' : l.kind === 'onlyright' ? 'onlyright' : ''}`}>
                {l.no}: {l.ctrlText}
              </div>
            ))}
            {lines.length === 0 && <div className="ss-output-muted">相違はありません</div>}
          </div>
        </div>
        <div className="ss-dlg-hint">背景色: 赤=内容相違 / 緑=パソコン側のみ存在 / 青=コントローラ側のみ存在</div>
      </div>
    </Modal>
  )
}
