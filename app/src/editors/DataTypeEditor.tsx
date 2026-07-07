import { useState } from 'react'

type Tab = 'struct' | 'union' | 'enum'

interface StructRow {
  name: string
  dataType: string
  offsetType: string
  comment: string
  isRoot: boolean
}

interface UnionRow {
  name: string
  dataType: string
  comment: string
  isRoot: boolean
}

interface EnumRow {
  name: string
  value: string
  comment: string
  isRoot: boolean
}

const initialStruct: StructRow[] = [
  { name: 'ST_AxisParam', dataType: 'STRUCT', offsetType: '', comment: '軸パラメータ構造体', isRoot: true },
  { name: '  Speed', dataType: 'REAL', offsetType: 'NJ', comment: '速度', isRoot: false },
  { name: '  Accel', dataType: 'REAL', offsetType: 'NJ', comment: '加速度', isRoot: false },
  { name: '  Decel', dataType: 'REAL', offsetType: 'NJ', comment: '減速度', isRoot: false },
  { name: 'ST_AlarmInfo', dataType: 'STRUCT', offsetType: '', comment: 'アラーム情報構造体', isRoot: true },
  { name: '  Code', dataType: 'INT', offsetType: 'NJ', comment: 'アラームコード', isRoot: false },
  { name: '  Active', dataType: 'BOOL', offsetType: 'NJ', comment: '発生中フラグ', isRoot: false },
]

const initialUnion: UnionRow[] = [
  { name: 'UN_RawValue', dataType: 'UNION', comment: '生値共用体', isRoot: true },
  { name: '  AsDword', dataType: 'DWORD', comment: '32bit表現', isRoot: false },
  { name: '  AsReal', dataType: 'REAL', comment: '実数表現', isRoot: false },
]

const initialEnum: EnumRow[] = [
  { name: 'E_AxisState', value: '', comment: '軸状態列挙型', isRoot: true },
  { name: '  Idle', value: '0', comment: '待機中', isRoot: false },
  { name: '  Moving', value: '1', comment: '動作中', isRoot: false },
  { name: '  Error', value: '2', comment: 'エラー', isRoot: false },
]

export function DataTypeEditor() {
  const [tab, setTab] = useState<Tab>('struct')
  const [structRows, setStructRows] = useState(initialStruct)
  const [unionRows, setUnionRows] = useState(initialUnion)
  const [enumRows, setEnumRows] = useState(initialEnum)

  const updateStruct = (idx: number, key: keyof StructRow, value: string) =>
    setStructRows((prev) => prev.map((r, i) => (i === idx ? { ...r, [key]: value } : r)))
  const updateUnion = (idx: number, key: keyof UnionRow, value: string) =>
    setUnionRows((prev) => prev.map((r, i) => (i === idx ? { ...r, [key]: value } : r)))
  const updateEnum = (idx: number, key: keyof EnumRow, value: string) =>
    setEnumRows((prev) => prev.map((r, i) => (i === idx ? { ...r, [key]: value } : r)))

  return (
    <div className="ss-datatype-editor">
      <div className="ss-datatype-sidetabs">
        <button className={tab === 'struct' ? 'active' : ''} onClick={() => setTab('struct')}>構造体型</button>
        <button className={tab === 'union' ? 'active' : ''} onClick={() => setTab('union')}>共用体型</button>
        <button className={tab === 'enum' ? 'active' : ''} onClick={() => setTab('enum')}>列挙型</button>
      </div>
      <div className="ss-vartable-wrap">
        {tab === 'struct' && (
          <table className="ss-vartable">
            <thead>
              <tr>
                <th>名称</th>
                <th>データ型</th>
                <th>オフセット種別</th>
                <th>コメント</th>
              </tr>
            </thead>
            <tbody>
              {structRows.map((row, i) => (
                <tr key={i}>
                  <td className="ss-var-name">
                    <input className="ss-cell-input" value={row.name} onChange={(e) => updateStruct(i, 'name', e.target.value)} />
                  </td>
                  <td>
                    {row.isRoot ? 'STRUCT' : (
                      <input className="ss-cell-input" value={row.dataType} onChange={(e) => updateStruct(i, 'dataType', e.target.value)} />
                    )}
                  </td>
                  <td>
                    <input className="ss-cell-input" value={row.offsetType} onChange={(e) => updateStruct(i, 'offsetType', e.target.value)} />
                  </td>
                  <td>
                    <input className="ss-cell-input" value={row.comment} onChange={(e) => updateStruct(i, 'comment', e.target.value)} />
                  </td>
                </tr>
              ))}
              <tr className="ss-vartable-newrow">
                <td colSpan={4}>（Insertキー: データ型新規作成 ／ メンバ新規作成）</td>
              </tr>
            </tbody>
          </table>
        )}
        {tab === 'union' && (
          <table className="ss-vartable">
            <thead>
              <tr>
                <th>名称</th>
                <th>データ型</th>
                <th>コメント</th>
              </tr>
            </thead>
            <tbody>
              {unionRows.map((row, i) => (
                <tr key={i}>
                  <td className="ss-var-name">
                    <input className="ss-cell-input" value={row.name} onChange={(e) => updateUnion(i, 'name', e.target.value)} />
                  </td>
                  <td>
                    {row.isRoot ? 'UNION' : (
                      <input className="ss-cell-input" value={row.dataType} onChange={(e) => updateUnion(i, 'dataType', e.target.value)} />
                    )}
                  </td>
                  <td>
                    <input className="ss-cell-input" value={row.comment} onChange={(e) => updateUnion(i, 'comment', e.target.value)} />
                  </td>
                </tr>
              ))}
              <tr className="ss-vartable-newrow">
                <td colSpan={3}>（Insertキー: データ型新規作成 ／ メンバ新規作成）</td>
              </tr>
            </tbody>
          </table>
        )}
        {tab === 'enum' && (
          <table className="ss-vartable">
            <thead>
              <tr>
                <th>名称</th>
                <th>列挙値</th>
                <th>コメント</th>
              </tr>
            </thead>
            <tbody>
              {enumRows.map((row, i) => (
                <tr key={i}>
                  <td className="ss-var-name">
                    <input className="ss-cell-input" value={row.name} onChange={(e) => updateEnum(i, 'name', e.target.value)} />
                  </td>
                  <td>
                    <input className="ss-cell-input" value={row.value} onChange={(e) => updateEnum(i, 'value', e.target.value)} />
                  </td>
                  <td>
                    <input className="ss-cell-input" value={row.comment} onChange={(e) => updateEnum(i, 'comment', e.target.value)} />
                  </td>
                </tr>
              ))}
              <tr className="ss-vartable-newrow">
                <td colSpan={3}>（Insertキー: データ型新規作成 ／ 列挙子新規作成）</td>
              </tr>
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
