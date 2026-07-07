import { useState } from 'react'
import { Modal } from './Modal'
import { useDialogStore } from '../../state/useDialogStore'
import { mockRackIoAssign, type RackIoAssignRow } from '../../data/mockProject'

// DLG-N-09: I/O割付設定の編集画面。UC-N06手順8準拠。
// (推測) 列構成は一次資料未確認のため、I/OマップエディタSCR-IOMAPと同様の構成で仮実装する。
export function IoAssignDialog({ slotId, label }: { slotId?: string; label?: string }) {
  const closeDialog = useDialogStore((s) => s.closeDialog)
  const [rows, setRows] = useState<RackIoAssignRow[]>(() => (slotId ? mockRackIoAssign[slotId] ?? [] : []))

  const updateVar = (id: string, value: string) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, variable: value } : r)))
  }

  return (
    <Modal
      id="ioAssignEdit"
      title={`I/O割付設定の編集（${label ?? ''}）`}
      width={620}
      footer={
        <>
          <button className="ss-dlg-btn" onClick={() => closeDialog('ioAssignEdit')}>キャンセル</button>
          <button className="ss-dlg-btn primary" onClick={() => closeDialog('ioAssignEdit')}>OK</button>
        </>
      }
    >
      {rows.length === 0 ? (
        <div className="ss-output-muted" style={{ padding: 12 }}>このユニットにはI/Oポートがありません。</div>
      ) : (
        <div className="ss-build-grid-wrap">
          <table className="ss-build-grid">
            <thead>
              <tr>
                <th>ポート名</th>
                <th style={{ width: 60 }}>属性</th>
                <th>変数名</th>
                <th>コメント</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id}>
                  <td>{row.portName}</td>
                  <td>{row.rwAttr}</td>
                  <td>
                    <input
                      className="ss-cell-input"
                      value={row.variable}
                      onChange={(e) => updateVar(row.id, e.target.value)}
                      placeholder="変数名を入力"
                    />
                  </td>
                  <td>{row.comment}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Modal>
  )
}
