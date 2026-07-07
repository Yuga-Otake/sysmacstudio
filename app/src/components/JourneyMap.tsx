import { useState } from 'react'
import {
  journeyStages,
  journeyPersonas,
  journeyUcs,
  getUcsByStage,
  getStageDetail,
  reachStats,
  type JourneyUc,
  type ReachStatus,
} from '../data/journey'
import { configTree, programmingTree, type TreeNode } from '../data/mockProject'
import { ucCases } from '../data/usecases'
import { useAppStore } from '../state/useAppStore'
import { useIdeaStore } from '../ideas/useIdeaStore'

// ミラー内インタラクティブジャーニーマップ（指示書08b）。
// エディットペインの特殊タブとして開く。journeyTabOpen フラグで表示制御する
// （通常のTreeNode由来タブとは別経路のため、EditPane側で分岐している）。

function findNodeById(root: TreeNode, id: string): TreeNode | null {
  if (root.id === id) return root
  if (!root.children) return null
  for (const child of root.children) {
    const found = findNodeById(child, id)
    if (found) return found
  }
  return null
}

function findNode(id: string): TreeNode | null {
  return findNodeById(configTree, id) ?? findNodeById(programmingTree, id)
}

const reachLabel: Record<ReachStatus, string> = {
  reachable: '辿れる',
  partial: '一部',
  unreachable: '未対応',
}
const reachColorVar: Record<ReachStatus, string> = {
  reachable: 'var(--ss-reach-ok)',
  partial: 'var(--ss-reach-partial)',
  unreachable: 'var(--ss-reach-ng)',
}

function ReachBadge({ reach }: { reach: ReachStatus }) {
  return (
    <span className="ss-jm-reach-badge" style={{ background: reachColorVar[reach] }}>
      {reachLabel[reach]}
    </span>
  )
}

function PersonaDot({ personaId }: { personaId: string }) {
  const persona = journeyPersonas.find((p) => p.id === personaId)
  if (!persona) return null
  return (
    <span
      className="ss-jm-persona-dot"
      style={{ background: `var(${persona.colorVar})` }}
      title={`${persona.id}: ${persona.name}`}
    />
  )
}

function UcChip({ uc, onSelect }: { uc: JourneyUc; onSelect: (uc: JourneyUc) => void }) {
  const [showTip, setShowTip] = useState(false)
  const hasEditorTarget = !!uc.editorKind
  const hasUcGuideSteps = ucCases.some((c) => c.id === uc.id)
  const noTarget = !hasEditorTarget && !hasUcGuideSteps

  return (
    <div className="ss-jm-ucchip-wrap">
      <button
        className={`ss-jm-ucchip reach-${uc.reach}`}
        onClick={() => {
          if (noTarget) {
            setShowTip(true)
            window.setTimeout(() => setShowTip(false), 1800)
            return
          }
          onSelect(uc)
        }}
      >
        <span className="ss-jm-ucchip-personas">
          {uc.personaIds.map((pid) => (
            <PersonaDot key={pid} personaId={pid} />
          ))}
        </span>
        <span className="ss-jm-ucchip-id">{uc.id}</span>
        <span className="ss-jm-ucchip-title">{uc.title}</span>
        <ReachBadge reach={uc.reach} />
      </button>
      {showTip && <div className="ss-jm-tooltip">未実装（バッチ2以降）</div>}
    </div>
  )
}

function StageCard({
  stageId,
  active,
  onClick,
}: {
  stageId: string
  active: boolean
  onClick: () => void
}) {
  const stage = journeyStages.find((s) => s.id === stageId)!
  const stats = reachStats(stageId)
  const pct = stats.total > 0 ? Math.round((stats.reachable / stats.total) * 100) : 0

  return (
    <div className={`ss-jm-stagecard ${active ? 'active' : ''}`} onClick={onClick}>
      <div className="ss-jm-stagecard-head">
        <span className="ss-jm-stagecard-id">{stage.id}</span>
        <span className="ss-jm-stagecard-name">{stage.name}</span>
      </div>
      <div className="ss-jm-stagecard-purpose">{stage.purpose}</div>
      <div className="ss-jm-stagecard-badges">
        <span className="ss-jm-badge">UC {stats.total}件</span>
        <span className="ss-jm-badge">辿れる率 {pct}%</span>
      </div>
    </div>
  )
}

function PersonaLane({ personaId }: { personaId: string }) {
  const persona = journeyPersonas.find((p) => p.id === personaId)!
  return (
    <div className="ss-jm-lane-row">
      <div className="ss-jm-lane-label">
        <span className="ss-jm-persona-dot" style={{ background: `var(${persona.colorVar})` }} />
        {persona.id} {persona.name}
      </div>
      <div className="ss-jm-lane-cells">
        {journeyStages.map((stage) => {
          const involved = getUcsByStage(stage.id).some((u) => u.personaIds.includes(personaId))
          return <div key={stage.id} className={`ss-jm-lane-cell ${involved ? 'active' : ''}`} />
        })}
      </div>
    </div>
  )
}

function StageDetailPanel({ stageId, onSelectUc }: { stageId: string; onSelectUc: (uc: JourneyUc) => void }) {
  const stage = journeyStages.find((s) => s.id === stageId)!
  const detail = getStageDetail(stageId)
  const ucs = getUcsByStage(stageId)

  return (
    <div className="ss-jm-detail">
      <div className="ss-jm-detail-title">
        {stage.id}: {stage.name}
      </div>
      <div className="ss-jm-detail-purpose">{stage.purpose}</div>

      <div className="ss-jm-detail-section-title">ユースケース（{ucs.length}件）</div>
      <div className="ss-jm-ucchip-list">
        {ucs.map((uc) => (
          <UcChip key={uc.id} uc={uc} onSelect={onSelectUc} />
        ))}
      </div>

      {detail && (
        <>
          <div className="ss-jm-detail-section-title">ペインポイント（{detail.painPoints.length}件）</div>
          <ul className="ss-jm-list">
            {detail.painPoints.map((p, idx) => (
              <li key={idx}>
                {p.text} <span className="ss-jm-list-source">({p.ucId})</span>
              </li>
            ))}
          </ul>

          <div className="ss-jm-detail-section-title">改善アイデア（{detail.ideas.length}件）</div>
          <ul className="ss-jm-list">
            {detail.ideas.map((idea) => (
              <li key={idea.id}>
                <span className="ss-jm-list-source">{idea.id}</span> {idea.summary}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}

export function JourneyMap() {
  const [selectedStageId, setSelectedStageId] = useState<string>('S1')
  const openTab = useAppStore((s) => s.openTab)
  const selectExternalUc = useAppStore((s) => s.selectExternalUc)
  const setIdeaEnabled = useIdeaStore((s) => s.setIdeaEnabled)

  const handleSelectUc = (uc: JourneyUc) => {
    // (a) 主要画面が実装済み/部分実装ならエディタタブを開く
    if (uc.editorKind && uc.nodeId) {
      const node = findNode(uc.nodeId)
      if (node) {
        openTab(node)
      }
    }
    // (b) UCガイドに手順データ（ucCases）があればUCガイドパネルを開いてそのUCを選択状態にする
    if (ucCases.some((c) => c.id === uc.id)) {
      setIdeaEnabled('uc-guide', true)
      selectExternalUc(uc.id)
    }
  }

  const totalUcCount = journeyUcs.length

  return (
    <div className="ss-journeymap">
      <div className="ss-jm-header">
        <div className="ss-jm-header-title">カスタマージャーニーマップ</div>
        <div className="ss-jm-header-sub">
          6ステージ × 4ペルソナ / 全{totalUcCount}UC — ステージカードをクリックすると詳細が表示されます
        </div>
      </div>

      <div className="ss-jm-body">
        <div className="ss-jm-stagecards-row">
          {journeyStages.map((stage) => (
            <StageCard
              key={stage.id}
              stageId={stage.id}
              active={selectedStageId === stage.id}
              onClick={() => setSelectedStageId(stage.id)}
            />
          ))}
        </div>

        <div className="ss-jm-lanes">
          {journeyPersonas.map((p) => (
            <PersonaLane key={p.id} personaId={p.id} />
          ))}
          <div className="ss-jm-lane-row ss-jm-lane-stagenames">
            <div className="ss-jm-lane-label" />
            <div className="ss-jm-lane-cells">
              {journeyStages.map((stage) => (
                <div key={stage.id} className="ss-jm-lane-cell ss-jm-lane-stagename">
                  {stage.id}
                </div>
              ))}
            </div>
          </div>
        </div>

        <StageDetailPanel stageId={selectedStageId} onSelectUc={handleSelectUc} />
      </div>
    </div>
  )
}
