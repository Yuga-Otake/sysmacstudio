import { useState } from 'react'
import { PanelHeader } from '../components/PanelHeader'
import { useDialogStore } from '../state/useDialogStore'
import { useAppStore } from '../state/useAppStore'

// SCR-RACK: CPU・増設ラック構成編集画面（簡易実装）
// マニュアル一次資料の詳細レイアウトは未確認のため、EtherCatEditor.tsxと同様の
// 「スロット一覧＋選択ユニットのパラメータ表示」という構成で仮実装する。(推測)
interface RackSlot {
  id: string
  label: string
  model: string
  kind: 'cpu' | 'unit' | 'empty'
}

const mockRackSlots: RackSlot[] = [
  { id: 'slot-cpu', label: 'CPU', model: 'NX102-9000', kind: 'cpu' },
  { id: 'slot-1', label: 'スロット1', model: 'NX-ID3317 (16点入力)', kind: 'unit' },
  { id: 'slot-2', label: 'スロット2', model: 'NX-OD3317 (16点出力)', kind: 'unit' },
  { id: 'slot-3', label: 'スロット3', model: '（未装着）', kind: 'empty' },
  { id: 'slot-4', label: 'スロット4', model: '（未装着）', kind: 'empty' },
]

export function RackEditor({ label }: { nodeId: string; label: string }) {
  const [selectedId, setSelectedId] = useState<string>(mockRackSlots[0].id)
  const selected = mockRackSlots.find((s) => s.id === selectedId) ?? null
  const openDialog = useDialogStore((s) => s.openDialog)
  const incrementClickCount = useAppStore((s) => s.incrementClickCount)

  const openIoAssign = () => {
    if (!selected) return
    incrementClickCount()
    openDialog('ioAssignEdit', { slotId: selected.id, label: selected.label })
  }
  const openUnitOpSettings = () => {
    if (!selected) return
    incrementClickCount()
    openDialog('unitOpSettingsEdit', { slotId: selected.id, label: selected.label })
  }

  return (
    <div className="ss-rack-editor">
      <div className="ss-rack-visual">
        <PanelHeader title={`CPU・増設ラック構成 (${label})`} />
        <div style={{ padding: '14px 4px', color: 'var(--ss-text-muted)', fontSize: 11 }}>
          ラック上のユニットをクリックすると右側にパラメータが表示されます。ユニットをダブルクリックすると［ユニット動作設定の編集］が開きます。
        </div>
        <div className="ss-rack-slots">
          {mockRackSlots.map((slot) => (
            <div
              key={slot.id}
              className={`ss-rack-slot ${selectedId === slot.id ? 'selected' : ''} ${slot.kind === 'empty' ? 'empty' : ''}`}
              onClick={() => setSelectedId(slot.id)}
              onDoubleClick={() => {
                if (slot.kind === 'empty') return
                setSelectedId(slot.id)
                incrementClickCount()
                openDialog('unitOpSettingsEdit', { slotId: slot.id, label: slot.label })
              }}
            >
              <span className="ss-rack-slot-icon">{slot.kind === 'cpu' ? '🖳' : slot.kind === 'unit' ? '▥' : '—'}</span>
              <span>{slot.label}</span>
              <span>{slot.model}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="ss-rack-detail-pane">
        <PanelHeader title="ユニット情報" />
        <div className="ss-rack-detail-body">
          {selected && selected.kind !== 'empty' ? (
            <>
              <div className="ss-rack-detail-row">
                <span>スロット</span>
                <span>{selected.label}</span>
              </div>
              <div className="ss-rack-detail-row">
                <span>形式</span>
                <span>{selected.model}</span>
              </div>
              <div className="ss-rack-detail-row">
                <span>割付タスク</span>
                <span>プライマリ定周期タスク</span>
              </div>
              <div style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 6 }}>
                <button className="ss-dlg-btn" onClick={openIoAssign}>I/O割付設定の編集</button>
                <button className="ss-dlg-btn" onClick={openUnitOpSettings}>ユニット動作設定の編集</button>
              </div>
            </>
          ) : (
            <div className="ss-output-muted">スロットが未装着です。ツールボックスからユニットを追加してください（未実装、モック表示のみ）。</div>
          )}
        </div>
      </div>
    </div>
  )
}
