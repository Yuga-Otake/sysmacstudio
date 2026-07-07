import { useEffect, useState } from 'react'
import { Modal } from './Modal'
import { useAppStore } from '../../state/useAppStore'
import { useDialogStore } from '../../state/useDialogStore'
import { mockSyncTree, type SyncDiffStatus } from '../../data/mockSyncData'

function rowClass(status: SyncDiffStatus): string {
  if (status === 'diff') return 'ss-sync-row-diff'
  if (status === 'onlyPc' || status === 'onlyController') return 'ss-sync-row-onlyone'
  if (status === 'disabled') return 'ss-sync-row-gray'
  return ''
}

// DLG-SYNC: 同期ウィンドウ。UC-B08準拠。他ドメイン(M08,N0x,O0x,P01等)からも同一コンポーネントを再利用する想定。
export function SyncDialog() {
  const runSyncTransfer = useAppStore((s) => s.runSyncTransfer)
  const lastSyncDirection = useAppStore((s) => s.lastSyncDirection)
  const lastSyncAt = useAppStore((s) => s.lastSyncAt)
  const incrementClickCount = useAppStore((s) => s.incrementClickCount)
  const openDialog = useDialogStore((s) => s.openDialog)
  const closeDialog = useDialogStore((s) => s.closeDialog)

  const [checking, setChecking] = useState(true)
  const [checked, setChecked] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {}
    mockSyncTree.forEach((r) => {
      init[r.id] = r.status !== 'disabled'
    })
    return init
  })
  const [opt1, setOpt1] = useState(false)
  const [opt2, setOpt2] = useState(false)
  const [opt3, setOpt3] = useState(true)
  const [opt4, setOpt4] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setChecking(false), 500)
    return () => clearTimeout(t)
  }, [])

  const toggleRow = (id: string) => setChecked((prev) => ({ ...prev, [id]: !prev[id] }))

  return (
    <Modal id="sync" title="同期" width={860}>
      <div className="ss-sync-body">
        {checking ? (
          <div className="ss-sync-status-msg">パソコンとコントローラのデータを自動照合しています...</div>
        ) : (
          <>
            <div className="ss-sync-toolbar">
              <div className="ss-sync-options">
                <label>
                  <input type="checkbox" checked={opt1} onChange={(e) => setOpt1(e.target.checked)} /> 保持変数の現在値を初期化する
                </label>
                <label>
                  <input type="checkbox" checked={opt2} onChange={(e) => setOpt2(e.target.checked)} /> POUプログラムのソースを転送しない
                </label>
                <label>
                  <input type="checkbox" checked={opt3} onChange={(e) => setOpt3(e.target.checked)} /> CJ高機能ユニット等のパラメータを転送しない
                </label>
                <label>
                  <input type="checkbox" checked={opt4} onChange={(e) => setOpt4(e.target.checked)} /> EtherNet/IPコネクション設定を転送しない
                </label>
              </div>
            </div>

            <div className="ss-sync-legend">
              <span className="ss-sync-legend-item" style={{ color: '#ff8a80' }}>■ 相違あり</span>
              <span className="ss-sync-legend-item" style={{ color: '#7fd88f' }}>■ 片側のみ存在</span>
              <span className="ss-sync-legend-item" style={{ color: 'var(--ss-text-muted)' }}>■ 対象外/ビルド未完了</span>
            </div>

            <div className="ss-sync-table-wrap">
              <table className="ss-sync-table">
                <thead>
                  <tr>
                    <th style={{ width: 24 }}></th>
                    <th>パソコン：データ名</th>
                    <th>パソコン：更新日時</th>
                    <th>コントローラ：データ名</th>
                    <th>コントローラ：更新日時</th>
                    <th>詳細照合</th>
                  </tr>
                </thead>
                <tbody>
                  {mockSyncTree.map((row) => (
                    <tr key={row.id} className={rowClass(row.status)}>
                      <td>
                        <input
                          type="checkbox"
                          checked={checked[row.id] ?? false}
                          disabled={row.status === 'disabled'}
                          onChange={() => toggleRow(row.id)}
                        />
                      </td>
                      <td>{row.pcName}</td>
                      <td>{row.pcUpdatedAt}</td>
                      <td>{row.ctrlName}</td>
                      <td>{row.ctrlUpdatedAt}</td>
                      <td>
                        {row.hasDetail && (
                          <button
                            className="ss-sync-detail-link"
                            onClick={() => {
                              incrementClickCount()
                              openDialog('syncDetail', { rowId: row.id, label: row.label })
                            }}
                          >
                            詳細照合
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {lastSyncDirection && (
              <div className="ss-sync-status-msg">
                {lastSyncDirection === 'toController' ? '転送［パソコン→コントローラ］' : '転送［コントローラ→パソコン］'} が完了しました（{lastSyncAt}）
              </div>
            )}
          </>
        )}
      </div>
      <div className="ss-modal-footer">
        <button
          className="ss-dlg-btn"
          onClick={() => {
            incrementClickCount()
            setChecking(true)
            setTimeout(() => setChecking(false), 400)
          }}
        >
          再照合
        </button>
        <button
          className="ss-dlg-btn primary"
          disabled={checking}
          onClick={() => {
            incrementClickCount()
            runSyncTransfer('toController')
          }}
        >
          転送［パソコン→コントローラ］
        </button>
        <button
          className="ss-dlg-btn primary"
          disabled={checking}
          onClick={() => {
            incrementClickCount()
            runSyncTransfer('toPC')
          }}
        >
          転送［コントローラ→パソコン］
        </button>
        <button className="ss-dlg-btn" onClick={() => closeDialog('sync')}>
          閉じる
        </button>
      </div>
    </Modal>
  )
}
