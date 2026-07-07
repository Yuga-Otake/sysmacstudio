import { useState } from 'react'
import { mockIoMap, type IoMapRow } from '../data/mockProject'
import { useDialogStore } from '../state/useDialogStore'

export function IoMapEditor() {
  const [rows, setRows] = useState<IoMapRow[]>(mockIoMap)
  const openDialog = useDialogStore((s) => s.openDialog)

  const updateVar = (id: string, value: string) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, variable: value } : r)))
  }

  // DLG-N-12: 接頭語を指定してデバイス変数生成。UC-N08準拠。
  const generateVarWithPrefix = (id: string, prefix: string, overwrite: boolean) => {
    setRows((prev) =>
      prev.map((r) => {
        if (r.id !== id) return r
        if (r.variable && !overwrite) return r
        const auto = `${prefix}${r.deviceName.split(' ')[0].replace(/[^A-Za-z0-9]/g, '')}_${r.portName.replace(/[^A-Za-z0-9]/g, '')}`
        return { ...r, variable: auto, variableKind: 'グローバル' }
      }),
    )
  }

  const generateVar = (id: string) => {
    openDialog('deviceVarGenPrefix', {
      onGenerate: (prefix: string, overwrite: boolean) => generateVarWithPrefix(id, prefix, overwrite),
    })
  }

  const unassign = (id: string) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, variable: '', variableComment: '', variableKind: '' } : r)))
  }

  return (
    <div className="ss-vartable-wrap">
      <table className="ss-vartable ss-iomap-table">
        <thead>
          <tr>
            <th>デバイス名</th>
            <th>I/Oポート名</th>
            <th>位置</th>
            <th>ポートの説明</th>
            <th>R/W属性</th>
            <th>データ型</th>
            <th>変数</th>
            <th>変数コメント</th>
            <th>変数種別</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id}>
              <td>{r.deviceName}</td>
              <td>{r.portName}</td>
              <td>{r.position}</td>
              <td>{r.portDescription}</td>
              <td>{r.rwAttr}</td>
              <td>{r.dataType}</td>
              <td className={r.variable ? 'ss-var-mapped' : ''}>
                <input
                  className="ss-cell-input"
                  value={r.variable}
                  placeholder="（未割付）"
                  onChange={(e) => updateVar(r.id, e.target.value)}
                />
              </td>
              <td>{r.variableComment}</td>
              <td>{r.variableKind}</td>
              <td>
                {r.variable ? (
                  <button className="ss-iomap-btn" onClick={() => unassign(r.id)}>割付解除</button>
                ) : (
                  <button className="ss-iomap-btn" onClick={() => generateVar(r.id)}>デバイス変数生成</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
