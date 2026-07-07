import { useState } from 'react'
import { Modal } from './Modal'
import { useAppStore } from '../../state/useAppStore'
import { useDialogStore } from '../../state/useDialogStore'
import { mockCompareRows, mockCompareDiffDetail, type CompareRow } from '../../data/mockOfflineCompare'

function rowClass(status: CompareRow['status']): string {
  if (status === 'diff') return 'diff'
  if (status === 'onlyCurrent' || status === 'onlyTarget') return 'onlyone'
  return ''
}

// DLG-B-08: オフライン照合ウィンドウ（+詳細照合画面をインライン切替で内包）
export function OfflineCompareResultDialog() {
  const compareTargetProject = useAppStore((s) => s.compareTargetProject)
  const compareMethod = useAppStore((s) => s.compareMethod)
  const setCompareMethod = useAppStore((s) => s.setCompareMethod)
  const compareStarted = useAppStore((s) => s.compareStarted)
  const runOfflineCompare = useAppStore((s) => s.runOfflineCompare)
  const printDiffEnabled = useAppStore((s) => s.printDiffEnabled)
  const setPrintDiffEnabled = useAppStore((s) => s.setPrintDiffEnabled)
  const incrementClickCount = useAppStore((s) => s.incrementClickCount)
  const openDialog = useDialogStore((s) => s.openDialog)
  const closeDialog = useDialogStore((s) => s.closeDialog)

  const [detailRowId, setDetailRowId] = useState<string | null>(null)
  const [printChecked, setPrintChecked] = useState<Record<string, boolean>>({})

  const togglePrint = (id: string) => setPrintChecked((prev) => ({ ...prev, [id]: !prev[id] }))

  if (detailRowId) {
    const row = mockCompareRows.find((r) => r.id === detailRowId)
    const lines = mockCompareDiffDetail[detailRowId] ?? []
    return (
      <Modal
        id="offlineCompareResult"
        title={`詳細照合（オフライン照合）- ${row?.label ?? ''}`}
        width={760}
        footer={
          <button className="ss-dlg-btn primary" onClick={() => setDetailRowId(null)}>
            照合結果画面へ戻る
          </button>
        }
      >
        <div className="ss-diff-panes">
          <div className="ss-diff-pane">
            <div className="ss-diff-pane-title">現在のプロジェクト</div>
            {lines.map((l) => (
              <div key={l.no} className={`ss-diff-line ${l.kind === 'diff' ? 'diff' : l.kind === 'onlyleft' ? 'onlyleft' : ''}`}>
                {l.no}: {l.currentText}
              </div>
            ))}
          </div>
          <div className="ss-diff-pane">
            <div className="ss-diff-pane-title">選択プロジェクト（{compareTargetProject}）</div>
            {lines.map((l) => (
              <div key={l.no} className={`ss-diff-line ${l.kind === 'diff' ? 'diff' : l.kind === 'onlyright' ? 'onlyright' : ''}`}>
                {l.no}: {l.targetText}
              </div>
            ))}
          </div>
        </div>
      </Modal>
    )
  }

  return (
    <Modal id="offlineCompareResult" title="オフライン照合" width={800}>
      <div className="ss-compare-radio-group">
        <label>
          <input type="radio" checked={compareMethod === 'order'} onChange={() => setCompareMethod('order')} /> データの並び順で照合
        </label>
        <label>
          <input type="radio" checked={compareMethod === 'name'} onChange={() => setCompareMethod('name')} /> 同一名称のデータを照合
        </label>
      </div>

      {!compareStarted ? (
        <>
          <div className="ss-dlg-hint" style={{ marginBottom: 10 }}>
            現在のプロジェクトと「{compareTargetProject}」のコントローラリストからデータを選択し、［照合］を実行してください（モックでは全データ対象）。
          </div>
          <button
            className="ss-dlg-btn primary"
            onClick={() => {
              incrementClickCount()
              runOfflineCompare()
            }}
          >
            照合
          </button>
        </>
      ) : (
        <>
          <div className="ss-compare-panes">
            <div className="ss-compare-pane">
              <div className="ss-compare-pane-title">現在のプロジェクト</div>
              {mockCompareRows.map((row) => (
                <div key={row.id} className={`ss-compare-row ${rowClass(row.status)}`}>
                  {printDiffEnabled && (
                    <input
                      type="checkbox"
                      checked={printChecked[row.id] ?? false}
                      onChange={() => togglePrint(row.id)}
                    />
                  )}
                  <span>{row.label}</span>
                  {row.hasDetail && (
                    <button
                      className="ss-compare-detail-btn"
                      onClick={() => {
                        incrementClickCount()
                        setDetailRowId(row.id)
                      }}
                    >
                      詳細照合
                    </button>
                  )}
                </div>
              ))}
            </div>
            <div className="ss-compare-pane">
              <div className="ss-compare-pane-title">{compareTargetProject}</div>
              {mockCompareRows.map((row) => (
                <div key={row.id} className={`ss-compare-row ${rowClass(row.status)}`}>
                  <span>{row.status === 'onlyCurrent' ? '（存在しない）' : row.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="ss-dlg-check-row" style={{ marginTop: 10 }}>
            <input
              type="checkbox"
              checked={printDiffEnabled}
              onChange={(e) => setPrintDiffEnabled(e.target.checked)}
              id="print-diff-enable"
            />
            <label htmlFor="print-diff-enable" style={{ width: 'auto' }}>
              差分印刷の有効化（ラダープログラムのみ対応）
            </label>
          </div>
          {printDiffEnabled && (
            <button
              className="ss-dlg-btn primary"
              style={{ marginTop: 6 }}
              onClick={() => {
                incrementClickCount()
                openDialog('offlineCompareDetail')
              }}
            >
              印刷
            </button>
          )}
        </>
      )}

      <div className="ss-modal-footer">
        <button className="ss-dlg-btn" onClick={() => closeDialog('offlineCompareResult')}>
          閉じる
        </button>
      </div>
    </Modal>
  )
}
