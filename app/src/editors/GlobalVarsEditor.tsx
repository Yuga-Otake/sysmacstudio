import { useState } from 'react'
import { mockGlobalVars, type GlobalVar } from '../data/mockProject'

const NETWORK_OPTIONS = ['公開しない', '公開する（公開のみ）', '公開する（入力）', '公開する（出力）']
const DATATYPE_OPTIONS = ['BOOL', 'INT', 'DINT', 'REAL', 'LREAL', 'WORD', 'DWORD', 'STRING', 'ST_AxisParam', 'ST_AlarmInfo']

type SortKey = keyof GlobalVar
type SortDir = 'asc' | 'desc'

export function GlobalVarsEditor() {
  const [rows, setRows] = useState<GlobalVar[]>(mockGlobalVars)
  const [sortKey, setSortKey] = useState<SortKey | null>(null)
  const [sortDir, setSortDir] = useState<SortDir>('asc')
  const [selectedRow, setSelectedRow] = useState<number | null>(null)

  const updateCell = (idx: number, key: keyof GlobalVar, value: string | boolean) => {
    setRows((prev) => prev.map((r, i) => (i === idx ? { ...r, [key]: value } : r)))
  }

  const addRow = () => {
    const newVar: GlobalVar = {
      name: `NewVar${rows.length}`,
      dataType: 'BOOL',
      initialValue: '',
      assignment: '',
      retain: false,
      constant: false,
      networkPublish: '公開しない',
      comment: '',
    }
    setRows((prev) => [...prev, newVar])
  }

  const deleteSelected = () => {
    if (selectedRow === null) return
    setRows((prev) => prev.filter((_, i) => i !== selectedRow))
    setSelectedRow(null)
  }

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(key)
      setSortDir('asc')
    }
  }

  const displayRows = [...rows]
  if (sortKey) {
    displayRows.sort((a, b) => {
      const av = String(a[sortKey])
      const bv = String(b[sortKey])
      const cmp = av.localeCompare(bv)
      return sortDir === 'asc' ? cmp : -cmp
    })
  }

  return (
    <div className="ss-vartable-editor">
      <div className="ss-vartable-toolbar">
        <button onClick={addRow} title="新規作成（Insert）">＋ 新規作成</button>
        <button onClick={deleteSelected} disabled={selectedRow === null} title="削除（Delete）">
          − 削除
        </button>
      </div>
      <div className="ss-vartable-wrap">
        <table className="ss-vartable">
          <thead>
            <tr>
              {(
                [
                  ['name', '名称'],
                  ['dataType', 'データ型'],
                  ['initialValue', '初期値'],
                  ['assignment', '割付先'],
                  ['retain', '保持'],
                  ['constant', 'コンスタント'],
                  ['networkPublish', 'ネットワーク公開'],
                  ['comment', 'コメント'],
                ] as [SortKey, string][]
              ).map(([key, title]) => (
                <th key={key} onClick={() => toggleSort(key)} className="ss-sortable-th">
                  {title}
                  {sortKey === key && <span className="ss-sort-indicator">{sortDir === 'asc' ? ' ▲' : ' ▼'}</span>}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {displayRows.map((v, idx) => (
              <tr
                key={v.name + idx}
                className={selectedRow === idx ? 'selected' : ''}
                onClick={() => setSelectedRow(idx)}
              >
                <td className="ss-var-name">
                  <input
                    className="ss-cell-input"
                    value={v.name}
                    onChange={(e) => updateCell(idx, 'name', e.target.value)}
                  />
                </td>
                <td>
                  <select
                    className="ss-cell-input"
                    value={v.dataType}
                    onChange={(e) => updateCell(idx, 'dataType', e.target.value)}
                  >
                    {DATATYPE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </td>
                <td>
                  <input
                    className="ss-cell-input"
                    value={v.initialValue}
                    onChange={(e) => updateCell(idx, 'initialValue', e.target.value)}
                  />
                </td>
                <td className={v.assignment ? 'ss-var-mapped' : ''}>
                  <input
                    className="ss-cell-input"
                    value={v.assignment}
                    onChange={(e) => updateCell(idx, 'assignment', e.target.value)}
                  />
                </td>
                <td style={{ textAlign: 'center' }}>
                  <input
                    type="checkbox"
                    checked={v.retain}
                    onChange={(e) => updateCell(idx, 'retain', e.target.checked)}
                  />
                </td>
                <td style={{ textAlign: 'center' }}>
                  <input
                    type="checkbox"
                    checked={v.constant}
                    onChange={(e) => updateCell(idx, 'constant', e.target.checked)}
                  />
                </td>
                <td className={v.networkPublish !== '公開しない' ? 'ss-var-network' : ''}>
                  <select
                    className="ss-cell-input"
                    value={v.networkPublish}
                    onChange={(e) => updateCell(idx, 'networkPublish', e.target.value)}
                  >
                    {NETWORK_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </td>
                <td>
                  <input
                    className="ss-cell-input"
                    value={v.comment}
                    onChange={(e) => updateCell(idx, 'comment', e.target.value)}
                  />
                </td>
              </tr>
            ))}
            <tr className="ss-vartable-newrow" onClick={addRow}>
              <td colSpan={8}>（Insertキー相当: クリックで新規作成）</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}
