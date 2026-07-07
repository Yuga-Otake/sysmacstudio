import { useState } from 'react'
import { Modal } from './Modal'
import { useDialogStore } from '../../state/useDialogStore'
import { useAppStore } from '../../state/useAppStore'
import { mockControllerFaults, mockControllerEventLog, configTree, type TreeNode } from '../../data/mockProject'

type TabId = 'faults' | 'eventlog' | 'userfaults' | 'usereventlog'

function findNode(node: TreeNode, id: string): TreeNode | null {
  if (node.id === id) return node
  for (const c of node.children ?? []) {
    const found = findNode(c, id)
    if (found) return found
  }
  return null
}

// DLG-S-01: トラブルシュート・イベントログ。UC-S01/S02準拠。
// タブ構成: コントローラ異常／コントローライベントログ／ユーザ異常／ユーザイベントログ（本実装ではコントローラ異常とイベントログのみモックデータを持つ）
export function TroubleshootDialog() {
  const closeDialog = useDialogStore((s) => s.closeDialog)
  const connectionState = useAppStore((s) => s.connectionState)
  const selectedFaultId = useAppStore((s) => s.selectedFaultId)
  const selectFault = useAppStore((s) => s.selectFault)
  const resolvedFaultIds = useAppStore((s) => s.resolvedFaultIds)
  const resolveAllFaults = useAppStore((s) => s.resolveAllFaults)
  const incrementClickCount = useAppStore((s) => s.incrementClickCount)
  const openTab = useAppStore((s) => s.openTab)
  const goOffline = useAppStore((s) => s.goOffline)

  const [tab, setTab] = useState<TabId>('faults')
  const [showActions, setShowActions] = useState(false)

  const isOnline = connectionState !== 'offline'
  const allResolved = resolvedFaultIds.has('__all__')
  const faults = allResolved ? [] : mockControllerFaults
  const selected = faults.find((f) => f.id === selectedFaultId) ?? null

  const handleErrJump = () => {
    if (!selected?.errJumpTarget) return
    incrementClickCount()
    const node = findNode(configTree, selected.errJumpTarget.nodeId)
    if (node) {
      openTab(node)
      goOffline()
    }
    closeDialog('troubleshoot')
  }

  return (
    <Modal id="troubleshoot" title="トラブルシュート・イベントログ" width={860}>
      <div className="ss-ts-tabbar">
        <button className={tab === 'faults' ? 'active' : ''} onClick={() => setTab('faults')}>コントローラ異常</button>
        <button className={tab === 'eventlog' ? 'active' : ''} onClick={() => setTab('eventlog')}>コントローライベントログ</button>
        <button className={tab === 'userfaults' ? 'active' : ''} onClick={() => setTab('userfaults')}>ユーザ異常</button>
        <button className={tab === 'usereventlog' ? 'active' : ''} onClick={() => setTab('usereventlog')}>ユーザイベントログ</button>
      </div>

      {!isOnline && (
        <div className="ss-sync-status-msg" style={{ marginTop: 8 }}>
          オフラインのため異常情報は取得できません（表示中の内容は最後にオンライン接続した際のモックデータです）。
        </div>
      )}

      {tab === 'faults' && (
        <div className="ss-ts-faults">
          <div className="ss-build-grid-wrap" style={{ maxHeight: 180 }}>
            <table className="ss-build-grid">
              <thead>
                <tr>
                  <th>重要度</th>
                  <th>発生源</th>
                  <th>発生源詳細</th>
                  <th>イベント名</th>
                  <th>イベントコード</th>
                </tr>
              </thead>
              <tbody>
                {faults.length === 0 && (
                  <tr>
                    <td colSpan={5} className="ss-output-muted">現在発生中の異常はありません。</td>
                  </tr>
                )}
                {faults.map((f) => (
                  <tr
                    key={f.id}
                    className={selectedFaultId === f.id ? 'selected' : ''}
                    onClick={() => {
                      incrementClickCount()
                      selectFault(f.id)
                    }}
                  >
                    <td>{f.severity}</td>
                    <td>{f.source}</td>
                    <td>{f.sourceDetail}</td>
                    <td>{f.eventName}</td>
                    <td>{f.eventCode}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="ss-ts-detail">
            <div className="ss-ts-detail-toolbar">
              <button className="ss-dlg-btn" onClick={() => setShowActions((v) => !v)}>
                {showActions ? '詳細情報／付属情報表示へ切替' : '処置・対策表示へ切替'}
              </button>
              <button className="ss-dlg-btn" disabled={!selected?.errJumpTarget} onClick={handleErrJump}>
                ERRジャンプ
              </button>
              <button className="ss-dlg-btn" disabled={!selected}>ERRヘルプ</button>
              <div style={{ flex: 1 }} />
              <button className="ss-dlg-btn primary" disabled={faults.length === 0} onClick={resolveAllFaults}>
                全解除
              </button>
            </div>
            {selected ? (
              showActions ? (
                <div className="ss-ts-detail-body">
                  <div className="ss-form-row"><label>処置・対策</label></div>
                  <ul style={{ margin: '4px 0 0 18px', padding: 0 }}>
                    {selected.actionItems.map((a, i) => (
                      <li key={i} style={{ marginBottom: 4 }}>{a}</li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div className="ss-ts-detail-body">
                  <div className="ss-form-row"><label>詳細情報</label><span>{selected.detail}</span></div>
                  <div className="ss-form-row"><label>付属情報1</label><span>{selected.attached1}</span></div>
                </div>
              )
            ) : (
              <div className="ss-output-muted" style={{ padding: 8 }}>異常一覧から行を選択してください。</div>
            )}
          </div>
        </div>
      )}

      {tab === 'eventlog' && (
        <div className="ss-build-grid-wrap" style={{ maxHeight: 320 }}>
          <table className="ss-build-grid">
            <thead>
              <tr>
                <th>エントリ</th>
                <th>日時</th>
                <th>重要度</th>
                <th>発生源</th>
                <th>発生源詳細</th>
                <th>イベント名</th>
                <th>イベントコード</th>
                <th>ユーザ名</th>
              </tr>
            </thead>
            <tbody>
              {mockControllerEventLog.map((row) => (
                <tr key={row.id}>
                  <td>{row.entry}</td>
                  <td>{row.datetime}</td>
                  <td>{row.severity}</td>
                  <td>{row.source}</td>
                  <td>{row.sourceDetail}</td>
                  <td>{row.eventName}</td>
                  <td>{row.eventCode}</td>
                  <td>{row.userName}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'userfaults' && (
        <div className="ss-output-muted" style={{ padding: 12 }}>ユーザ異常は登録されていません。</div>
      )}
      {tab === 'usereventlog' && (
        <div className="ss-output-muted" style={{ padding: 12 }}>ユーザイベントログは記録されていません。</div>
      )}

      <div className="ss-modal-footer">
        <button className="ss-dlg-btn">更新</button>
        <button className="ss-dlg-btn">印刷</button>
        <button className="ss-dlg-btn">保存</button>
        <button className="ss-dlg-btn" onClick={() => closeDialog('troubleshoot')}>閉じる</button>
      </div>
    </Modal>
  )
}
