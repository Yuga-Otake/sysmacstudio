import { useMemo, useState } from 'react'
import { mockCamProfiles, type CamNode, type CamProfile } from '../data/mockProject'
import { PanelHeader } from '../components/PanelHeader'
import { useDialogStore } from '../state/useDialogStore'
import { useAppStore } from '../state/useAppStore'

const CURVE_OPTIONS = [
  '直線', '等加速度', '変形等速度', '変形台形', '変形正弦', 'サイクロイド',
  'トラペクロイド', '逆トラペクロイド', '単弦', '複弦', '逆複弦', 'NC2曲線', '3次曲線', '5次曲線', '自由曲線',
]

const GRAPH_W = 520
const GRAPH_H = 220
const PAD_L = 40
const PAD_B = 24
const PAD_T = 12
const PAD_R = 12

function buildPath(nodes: CamNode[], cycle: number): string {
  if (nodes.length === 0) return ''
  const w = GRAPH_W - PAD_L - PAD_R
  const h = GRAPH_H - PAD_T - PAD_B
  const pts = nodes.map((n) => {
    const x = PAD_L + (n.master / cycle) * w
    const y = PAD_T + h - (n.slave / 100) * h
    return `${x},${y}`
  })
  return `M ${pts.join(' L ')}`
}

export function CamDataEditor({ nodeId, label }: { nodeId: string; label: string }) {
  const initial = mockCamProfiles[nodeId]
  const [profile, setProfile] = useState<CamProfile | undefined>(initial)
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null)
  const openDialog = useDialogStore((s) => s.openDialog)
  const incrementClickCount = useAppStore((s) => s.incrementClickCount)

  const path = useMemo(() => (profile ? buildPath(profile.nodes, profile.cycleTime) : ''), [profile])

  if (!profile) {
    return <div className="ss-editor-placeholder-sub" style={{ padding: 12 }}>カムデータがありません — 対象: {label}</div>
  }

  const updateProp = (key: keyof CamProfile, value: string | number) => {
    setProfile((prev) => (prev ? { ...prev, [key]: value } : prev))
  }

  const updateNode = (id: string, key: keyof CamNode, value: string | number) => {
    setProfile((prev) =>
      prev ? { ...prev, nodes: prev.nodes.map((n) => (n.id === id ? { ...n, [key]: value } : n)) } : prev,
    )
  }

  const addNode = () => {
    setProfile((prev) => {
      if (!prev) return prev
      const id = `n-new-${Date.now()}`
      const last = prev.nodes[prev.nodes.length - 1]
      const newNode: CamNode = {
        id,
        master: Math.min(prev.cycleTime, (last?.master ?? 0) + 30),
        slave: 0,
        curve: '直線',
      }
      return { ...prev, nodes: [...prev.nodes, newNode] }
    })
  }

  const w = GRAPH_W - PAD_L - PAD_R
  const h = GRAPH_H - PAD_T - PAD_B

  return (
    <div className="ss-camdata-editor">
      <div className="ss-camdata-props">
        <PanelHeader title="カムテーブルのプロパティ" />
        <div className="ss-camdata-props-body">
          <div className="ss-form-row">
            <label>主軸単位</label>
            <input className="ss-cell-input" value={profile.masterUnit} onChange={(e) => updateProp('masterUnit', e.target.value)} />
          </div>
          <div className="ss-form-row">
            <label>従軸単位</label>
            <input className="ss-cell-input" value={profile.slaveUnit} onChange={(e) => updateProp('slaveUnit', e.target.value)} />
          </div>
          <div className="ss-form-row">
            <label>カムサイクル時間</label>
            <input
              className="ss-cell-input"
              type="number"
              value={profile.cycleTime}
              onChange={(e) => updateProp('cycleTime', Number(e.target.value))}
            />
          </div>
          <div className="ss-form-row">
            <label>最大速度</label>
            <input
              className="ss-cell-input"
              type="number"
              value={profile.maxVelocity}
              onChange={(e) => updateProp('maxVelocity', Number(e.target.value))}
            />
          </div>
          <div className="ss-form-row">
            <label>最大加速度</label>
            <input
              className="ss-cell-input"
              type="number"
              value={profile.maxAcceleration}
              onChange={(e) => updateProp('maxAcceleration', Number(e.target.value))}
            />
          </div>
          <div className="ss-form-row">
            <label>最大ジャーク</label>
            <input
              className="ss-cell-input"
              type="number"
              value={profile.maxJerk}
              onChange={(e) => updateProp('maxJerk', Number(e.target.value))}
            />
          </div>
          <div className="ss-form-row">
            <label></label>
            <button
              className="ss-dlg-btn"
              onClick={() => {
                incrementClickCount()
                openDialog('camDefEdit')
              }}
              title="UC-M08 F節: 対象のカムプロファイルを右クリック→［カム定義の作成］の代替として、ここから直接カム定義編集画面（SCR-M-03）を開く"
            >
              カム定義の作成/編集
            </button>
          </div>
        </div>
      </div>
      <div className="ss-camdata-main">
        <div className="ss-camdata-graph-wrap">
          <PanelHeader title="グラフ表示（位置）" />
          <svg width={GRAPH_W} height={GRAPH_H} className="ss-camdata-graph">
            {/* グリッド */}
            {Array.from({ length: 5 }, (_, i) => i).map((i) => (
              <line
                key={`gy-${i}`}
                x1={PAD_L}
                y1={PAD_T + (h / 4) * i}
                x2={PAD_L + w}
                y2={PAD_T + (h / 4) * i}
                stroke="#e0e0e0"
              />
            ))}
            {Array.from({ length: 5 }, (_, i) => i).map((i) => (
              <line
                key={`gx-${i}`}
                x1={PAD_L + (w / 4) * i}
                y1={PAD_T}
                x2={PAD_L + (w / 4) * i}
                y2={PAD_T + h}
                stroke="#e0e0e0"
              />
            ))}
            {/* 軸 */}
            <line x1={PAD_L} y1={PAD_T} x2={PAD_L} y2={PAD_T + h} stroke="#888" />
            <line x1={PAD_L} y1={PAD_T + h} x2={PAD_L + w} y2={PAD_T + h} stroke="#888" />
            <text x={4} y={PAD_T + 4} fontSize={9} fill="var(--ss-text-muted)">100%</text>
            <text x={4} y={PAD_T + h} fontSize={9} fill="var(--ss-text-muted)">0%</text>
            <text x={PAD_L} y={GRAPH_H - 6} fontSize={9} fill="var(--ss-text-muted)">0°</text>
            <text x={PAD_L + w - 20} y={GRAPH_H - 6} fontSize={9} fill="var(--ss-text-muted)">{profile.cycleTime}°</text>
            {/* 折れ線 */}
            <path d={path} fill="none" stroke="var(--ss-accent)" strokeWidth={2} />
            {/* ノードポイント */}
            {profile.nodes.map((n) => {
              const x = PAD_L + (n.master / profile.cycleTime) * w
              const y = PAD_T + h - (n.slave / 100) * h
              return (
                <circle
                  key={n.id}
                  cx={x}
                  cy={y}
                  r={selectedNodeId === n.id ? 6 : 4}
                  fill={selectedNodeId === n.id ? 'var(--ss-error)' : 'var(--ss-accent)'}
                  stroke="#fff"
                  strokeWidth={1}
                  style={{ cursor: 'pointer' }}
                  onClick={() => setSelectedNodeId(n.id)}
                />
              )
            })}
          </svg>
        </div>
        <div className="ss-camdata-nodes">
          <PanelHeader title="カムノード" />
          <div className="ss-vartable-wrap">
            <table className="ss-vartable">
              <thead>
                <tr>
                  <th>主軸（位相）</th>
                  <th>従軸（変位）</th>
                  <th>カム曲線</th>
                </tr>
              </thead>
              <tbody>
                {profile.nodes.map((n) => (
                  <tr
                    key={n.id}
                    className={selectedNodeId === n.id ? 'selected' : ''}
                    onClick={() => setSelectedNodeId(n.id)}
                  >
                    <td>
                      <input
                        className="ss-cell-input"
                        type="number"
                        value={n.master}
                        onChange={(e) => updateNode(n.id, 'master', Number(e.target.value))}
                      />
                    </td>
                    <td>
                      <input
                        className="ss-cell-input"
                        type="number"
                        value={n.slave}
                        onChange={(e) => updateNode(n.id, 'slave', Number(e.target.value))}
                      />
                    </td>
                    <td>
                      <select
                        className="ss-cell-input"
                        value={n.curve}
                        onChange={(e) => updateNode(n.id, 'curve', e.target.value)}
                      >
                        {CURVE_OPTIONS.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
                <tr className="ss-vartable-newrow" onClick={addNode}>
                  <td colSpan={3}>（クリックでノードポイント追加、最大360点）</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
