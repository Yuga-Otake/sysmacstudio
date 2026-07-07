import { useState } from 'react'
import { Modal } from './Modal'
import { useDialogStore } from '../../state/useDialogStore'

const scopeItems = [
  'グローバル変数テーブル',
  'MainTask_Program (LD)',
  'ConveyorControl (LD)',
  'FUN_CalcSpeed (ST)',
  'FB_AlarmMonitor (ST)',
  'FB_AxisJog (LD)',
  'FB_SensorFilter (LD)',
]

// DLG-B-06: 検索／置換範囲の選択ダイアログ
export function SearchScopeDialog() {
  const closeDialog = useDialogStore((s) => s.closeDialog)
  const [checked, setChecked] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {}
    scopeItems.forEach((s) => {
      init[s] = true
    })
    return init
  })

  const toggle = (item: string) => setChecked((prev) => ({ ...prev, [item]: !prev[item] }))

  return (
    <Modal
      id="searchReplaceScope"
      title="検索／置換範囲の選択"
      width={400}
      footer={
        <button className="ss-dlg-btn primary" onClick={() => closeDialog('searchReplaceScope')}>
          OK
        </button>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {scopeItems.map((item) => (
          <label key={item} className="ss-dlg-check-row" style={{ margin: 0 }}>
            <input type="checkbox" checked={checked[item] ?? false} onChange={() => toggle(item)} />
            <span style={{ width: 'auto' }}>{item}</span>
          </label>
        ))}
      </div>
    </Modal>
  )
}
