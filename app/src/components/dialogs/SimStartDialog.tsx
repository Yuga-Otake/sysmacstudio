import { useState } from 'react'
import { Modal } from './Modal'
import { useAppStore } from '../../state/useAppStore'
import { useDialogStore } from '../../state/useDialogStore'
import { mockTasks } from '../../data/mockProject'

// DLG-SIMSTART: シミュレーション開始ダイアログ（開始前確認）。UC-B07 / UC-O11。
export function SimStartDialog() {
  const startSimulation = useAppStore((s) => s.startSimulation)
  const incrementClickCount = useAppStore((s) => s.incrementClickCount)
  const closeDialog = useDialogStore((s) => s.closeDialog)

  const [checkedTasks, setCheckedTasks] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {}
    mockTasks.forEach((t) => {
      init[t.id] = true
    })
    return init
  })
  const [programMode, setProgramMode] = useState(false)

  const toggle = (id: string) => setCheckedTasks((prev) => ({ ...prev, [id]: !prev[id] }))

  return (
    <Modal
      id="simstart"
      title="シミュレーション開始"
      width={480}
      footer={
        <>
          <button className="ss-dlg-btn" onClick={() => closeDialog('simstart')}>
            キャンセル
          </button>
          <button
            className="ss-dlg-btn primary"
            onClick={() => {
              incrementClickCount()
              startSimulation()
              closeDialog('simstart')
            }}
          >
            実行
          </button>
        </>
      }
    >
      <div className="ss-dlg-hint" style={{ marginBottom: 10 }}>
        シミュレーション対象のタスクを選択してください（デフォルトは全てチェック済み）。
      </div>
      <div className="ss-simstart-tasklist">
        {mockTasks.map((t) => (
          <div key={t.id} className="ss-simstart-task-row">
            <input type="checkbox" checked={checkedTasks[t.id] ?? false} onChange={() => toggle(t.id)} id={`sim-${t.id}`} />
            <label htmlFor={`sim-${t.id}`} style={{ width: 'auto' }}>
              {t.name} ({t.type})
            </label>
          </div>
        ))}
      </div>
      <div className="ss-dlg-check-row" style={{ marginTop: 10 }}>
        <input type="checkbox" checked={programMode} onChange={(e) => setProgramMode(e.target.checked)} id="sim-progmode" />
        <label htmlFor="sim-progmode" style={{ width: 'auto' }}>
          プログラムモードで実行する
        </label>
      </div>
    </Modal>
  )
}
