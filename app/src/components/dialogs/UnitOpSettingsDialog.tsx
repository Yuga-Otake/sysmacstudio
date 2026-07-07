import { useState } from 'react'
import { Modal } from './Modal'
import { useDialogStore } from '../../state/useDialogStore'
import { mockRackUnitOpSettings, type RackUnitOpParam } from '../../data/mockProject'

// DLG-N-10: ユニット動作設定の編集画面。UC-N06手順9準拠。
// パラメータ一覧＋初期値と異なる値は表示色変化＋［デフォルト値に戻す］ボタン。
export function UnitOpSettingsDialog({ slotId, label }: { slotId?: string; label?: string }) {
  const closeDialog = useDialogStore((s) => s.closeDialog)
  const [rows, setRows] = useState<RackUnitOpParam[]>(() => (slotId ? mockRackUnitOpSettings[slotId] ?? [] : []))

  const updateValue = (id: string, value: string) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, value } : r)))
  }
  const resetAll = () => {
    setRows((prev) => prev.map((r) => ({ ...r, value: r.defaultValue })))
  }

  return (
    <Modal
      id="unitOpSettingsEdit"
      title={`ユニット動作設定の編集（${label ?? ''}）`}
      width={560}
      footer={
        <>
          <button className="ss-dlg-btn" onClick={resetAll}>デフォルト値に戻す</button>
          <button className="ss-dlg-btn" onClick={() => closeDialog('unitOpSettingsEdit')}>キャンセル</button>
          <button className="ss-dlg-btn primary" onClick={() => closeDialog('unitOpSettingsEdit')}>OK</button>
        </>
      }
    >
      {rows.length === 0 ? (
        <div className="ss-output-muted" style={{ padding: 12 }}>このユニットには動作設定パラメータがありません。</div>
      ) : (
        <div className="ss-build-grid-wrap">
          <table className="ss-build-grid">
            <thead>
              <tr>
                <th>パラメータ</th>
                <th>設定値</th>
                <th>初期値</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => {
                const changed = row.value !== row.defaultValue
                return (
                  <tr key={row.id}>
                    <td>{row.label}</td>
                    <td>
                      <input
                        className="ss-cell-input"
                        style={changed ? { color: 'var(--ss-warning)', fontWeight: 600 } : undefined}
                        value={row.value}
                        onChange={(e) => updateValue(row.id, e.target.value)}
                      />
                    </td>
                    <td className="ss-output-muted">{row.defaultValue}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </Modal>
  )
}
