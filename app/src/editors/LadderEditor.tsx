import { useMemo, useState } from 'react'
import { mockLadderPrograms, type LadderElement, type LadderRung } from '../data/mockProject'
import { useAppStore } from '../state/useAppStore'

// ---- 描画定数 ----
const COL_W = 68 // 1部品分の幅
const ROW_H = 44 // OR分岐1段の高さ
const LEFT_RAIL_X = 30
const RUNGNO_W = 32
const RAIL_TOP_PAD = 14
const RAIL_BOTTOM_PAD = 14
const ELEM_W = 56 // 接点/コイル本体の幅
const ELEM_H = 28

function maxCols(rung: LadderRung): number {
  const elemMax = rung.elements.reduce((m, e) => Math.max(m, e.col), -1)
  const coilCol = rung.coil ? rung.coil.col : elemMax + 1
  return Math.max(elemMax, coilCol) + 1
}

function ContactGlyph({
  el,
  x,
  y,
  selected,
  onClick,
}: {
  el: LadderElement
  x: number
  y: number
  selected: boolean
  onClick: () => void
}) {
  const isB = el.kind === 'contact_b'
  return (
    <g
      className="ss-ladder-elem"
      transform={`translate(${x}, ${y})`}
      onClick={(e) => {
        e.stopPropagation()
        onClick()
      }}
      style={{ cursor: 'pointer' }}
    >
      {selected && (
        <rect x={-4} y={-ELEM_H / 2 - 4} width={ELEM_W + 8} height={ELEM_H + 8} fill="none" stroke="var(--ss-accent)" strokeWidth={1.5} strokeDasharray="3,2" />
      )}
      {/* 左右の接続線分 */}
      <line x1={0} y1={0} x2={ELEM_W / 2 - 8} y2={0} stroke="var(--ss-ladder-rail)" strokeWidth={1.5} />
      <line x1={ELEM_W / 2 + 8} y1={0} x2={ELEM_W} y2={0} stroke="var(--ss-ladder-rail)" strokeWidth={1.5} />
      {/* 接点の縦棒2本 */}
      <line x1={ELEM_W / 2 - 8} y1={-10} x2={ELEM_W / 2 - 8} y2={10} stroke="var(--ss-ladder-rail)" strokeWidth={1.5} />
      <line x1={ELEM_W / 2 + 8} y1={-10} x2={ELEM_W / 2 + 8} y2={10} stroke="var(--ss-ladder-rail)" strokeWidth={1.5} />
      {isB && (
        <line x1={ELEM_W / 2 - 9} y1={10} x2={ELEM_W / 2 + 9} y2={-10} stroke="var(--ss-ladder-rail)" strokeWidth={1.5} />
      )}
      <text x={ELEM_W / 2} y={-16} textAnchor="middle" fontSize={10} className="ss-ladder-varname" fill="var(--ss-var-global)">
        {el.varName}
      </text>
      {el.comment && (
        <text x={ELEM_W / 2} y={22} textAnchor="middle" fontSize={9} fill="var(--ss-text-muted)">
          {el.comment}
        </text>
      )}
    </g>
  )
}

function CoilGlyph({
  el,
  x,
  y,
  selected,
  onClick,
}: {
  el: LadderElement
  x: number
  y: number
  selected: boolean
  onClick: () => void
}) {
  const isNot = el.kind === 'coil_not'
  return (
    <g
      transform={`translate(${x}, ${y})`}
      onClick={(e) => {
        e.stopPropagation()
        onClick()
      }}
      style={{ cursor: 'pointer' }}
    >
      {selected && (
        <rect x={-4} y={-ELEM_H / 2 - 4} width={ELEM_W + 8} height={ELEM_H + 8} fill="none" stroke="var(--ss-accent)" strokeWidth={1.5} strokeDasharray="3,2" />
      )}
      <line x1={0} y1={0} x2={ELEM_W / 2 - 9} y2={0} stroke="var(--ss-ladder-rail)" strokeWidth={1.5} />
      <line x1={ELEM_W / 2 + 9} y1={0} x2={ELEM_W} y2={0} stroke="var(--ss-ladder-rail)" strokeWidth={1.5} />
      <circle cx={ELEM_W / 2 - 4} cy={0} r={9} fill="none" stroke="var(--ss-ladder-rail)" strokeWidth={1.5} />
      <circle cx={ELEM_W / 2 + 4} cy={0} r={9} fill="none" stroke="var(--ss-ladder-rail)" strokeWidth={1.5} />
      {isNot && (
        <line x1={ELEM_W / 2 - 10} y1={9} x2={ELEM_W / 2 + 10} y2={-9} stroke="var(--ss-ladder-rail)" strokeWidth={1.5} />
      )}
      <text x={ELEM_W / 2} y={-16} textAnchor="middle" fontSize={10} className="ss-ladder-varname" fill="var(--ss-var-global)">
        {el.varName}
      </text>
      {el.comment && (
        <text x={ELEM_W / 2} y={22} textAnchor="middle" fontSize={9} fill="var(--ss-text-muted)">
          {el.comment}
        </text>
      )}
    </g>
  )
}

function FbGlyph({
  el,
  x,
  y,
  selected,
  onClick,
}: {
  el: LadderElement
  x: number
  y: number
  selected: boolean
  onClick: () => void
}) {
  const w = ELEM_W + 20
  const h = 60
  const ins = el.fbInputs ?? []
  const outs = el.fbOutputs ?? []
  return (
    <g
      transform={`translate(${x}, ${y})`}
      onClick={(e) => {
        e.stopPropagation()
        onClick()
      }}
      style={{ cursor: 'pointer' }}
    >
      {selected && (
        <rect x={-4} y={-h / 2 - 4} width={w + 8} height={h + 8} fill="none" stroke="var(--ss-accent)" strokeWidth={1.5} strokeDasharray="3,2" />
      )}
      <line x1={-16} y1={0} x2={0} y2={0} stroke="var(--ss-ladder-rail)" strokeWidth={1.5} />
      <line x1={w} y1={0} x2={w + 16} y2={0} stroke="var(--ss-ladder-rail)" strokeWidth={1.5} />
      <rect x={0} y={-h / 2} width={w} height={h} fill="var(--ss-panel-bg)" stroke="var(--ss-ladder-rail)" strokeWidth={1.5} />
      <text x={w / 2} y={-h / 2 - 6} textAnchor="middle" fontSize={10} fill="var(--ss-var-local)">
        {el.varName}
      </text>
      <text x={w / 2} y={-h / 2 + 12} textAnchor="middle" fontSize={10} fontWeight={700} fill="var(--ss-text)">
        {el.fbName}
      </text>
      {ins.map((label, i) => (
        <text key={label} x={4} y={-h / 2 + 26 + i * 12} fontSize={8} fill="var(--ss-text-muted)">
          {label}
        </text>
      ))}
      {outs.map((label, i) => (
        <text key={label} x={w - 4} y={-h / 2 + 26 + i * 12} fontSize={8} textAnchor="end" fill="var(--ss-text-muted)">
          {label}
        </text>
      ))}
    </g>
  )
}

function RungSvg({
  rung,
  selectedId,
  onSelect,
}: {
  rung: LadderRung
  selectedId: string | null
  onSelect: (id: string) => void
}) {
  const cols = maxCols(rung)
  const width = LEFT_RAIL_X + RUNGNO_W + cols * COL_W + 60
  const height = RAIL_TOP_PAD + rung.rows * ROW_H + RAIL_BOTTOM_PAD
  const baseRowY = RAIL_TOP_PAD + ROW_H / 2
  const railX = LEFT_RAIL_X + RUNGNO_W
  const rightRailX = width - 30

  // 各要素の座標
  const elemAt = (col: number, row: number) => ({
    x: railX + col * COL_W,
    y: baseRowY + row * ROW_H,
  })

  const grouped = new Map<number, LadderElement[]>()
  rung.elements.forEach((e) => {
    if (!grouped.has(e.row)) grouped.set(e.row, [])
    grouped.get(e.row)!.push(e)
  })

  return (
    <div className={`ss-ladder-rung-block ${rung.hasError ? 'has-error' : ''}`}>
      <svg width={width} height={height} className="ss-ladder-svg">
        {/* エラー表示: 左母線と回路番号の間の赤線 */}
        {rung.hasError && (
          <rect x={LEFT_RAIL_X + RUNGNO_W - 6} y={0} width={3} height={height} fill="var(--ss-error)" />
        )}
        {/* 回路番号 */}
        <text x={LEFT_RAIL_X} y={baseRowY + 4} fontSize={11} fill="var(--ss-text-muted)" className="ss-ladder-rungno-text">
          {String(rung.no).padStart(4, '0')}
        </text>
        {/* 左母線・右母線 */}
        <line x1={railX} y1={0} x2={railX} y2={height} stroke="var(--ss-ladder-rail)" strokeWidth={2} />
        <line x1={rightRailX} y1={0} x2={rightRailX} y2={height} stroke="var(--ss-ladder-rail)" strokeWidth={2} />

        {/* 主行(row 0)の横接続線: 左母線からコイルまで */}
        <line x1={railX} y1={baseRowY} x2={rightRailX} y2={baseRowY} stroke="var(--ss-ladder-rail)" strokeWidth={1.5} />

        {/* OR分岐: row>0 は縦線で主行に接続 */}
        {rung.rows > 1 &&
          Array.from({ length: rung.rows - 1 }, (_, i) => i + 1).map((row) => {
            const rowElems = grouped.get(row) ?? []
            const rowMaxCol = rowElems.reduce((m, e) => Math.max(m, e.col), 0)
            const y = baseRowY + row * ROW_H
            const endX = railX + (rowMaxCol + 1) * COL_W
            return (
              <g key={`or-${row}`}>
                <line x1={railX} y1={baseRowY} x2={railX} y2={y} stroke="var(--ss-ladder-rail)" strokeWidth={1.5} />
                <line x1={railX} y1={y} x2={endX} y2={y} stroke="var(--ss-ladder-rail)" strokeWidth={1.5} />
                <line x1={endX} y1={y} x2={endX} y2={baseRowY} stroke="var(--ss-ladder-rail)" strokeWidth={1.5} />
              </g>
            )
          })}

        {/* 部品描画 */}
        {rung.elements.map((el) => {
          const { x, y } = elemAt(el.col, el.row)
          const commonProps = {
            el,
            x,
            y,
            selected: selectedId === el.id,
            onClick: () => onSelect(el.id),
          }
          if (el.kind === 'fb') return <FbGlyph key={el.id} {...commonProps} />
          return <ContactGlyph key={el.id} {...commonProps} />
        })}

        {/* コイル(右母線直前) */}
        {rung.coil &&
          (() => {
            const { x, y } = elemAt(rung.coil.col, rung.coil.row)
            const commonProps = {
              el: rung.coil,
              x,
              y,
              selected: selectedId === rung.coil.id,
              onClick: () => onSelect(rung.coil!.id),
            }
            return rung.coil.kind === 'fb' ? <FbGlyph key={rung.coil.id} {...commonProps} /> : <CoilGlyph key={rung.coil.id} {...commonProps} />
          })()}
      </svg>
      {rung.comment && <div className="ss-ladder-rung-comment">// {rung.comment}</div>}
    </div>
  )
}

export function LadderEditor({ nodeId, label }: { nodeId: string; label: string }) {
  const program = mockLadderPrograms[nodeId]
  const [activeSectionId, setActiveSectionId] = useState(program?.sections[0]?.id)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const simState = useAppStore((s) => s.simState)

  const activeSection = useMemo(
    () => program?.sections.find((s) => s.id === activeSectionId) ?? program?.sections[0],
    [program, activeSectionId],
  )

  if (!program) {
    return (
      <div className="ss-ladder-editor">
        <div className="ss-ladder-placeholder-note">ラダープログラムデータがありません — 対象: {label}</div>
      </div>
    )
  }

  return (
    <div className="ss-ladder-editor" onClick={() => setSelectedId(null)}>
      <div className="ss-ladder-section-tabs">
        {program.sections.map((sec) => (
          <button
            key={sec.id}
            className={`ss-ladder-section-tab ${sec.id === activeSection?.id ? 'active' : ''}`}
            onClick={(e) => {
              e.stopPropagation()
              setActiveSectionId(sec.id)
            }}
          >
            {sec.label}
          </button>
        ))}
      </div>
      <div className={`ss-ladder-canvas ${simState === 'running' ? 'monitoring' : ''}`}>
        {activeSection?.rungs.map((rung) => (
          <RungSvg key={rung.id} rung={rung} selectedId={selectedId} onSelect={setSelectedId} />
        ))}
        {activeSection?.rungs.length === 0 && (
          <div className="ss-ladder-placeholder-note">回路がありません</div>
        )}
      </div>
    </div>
  )
}
