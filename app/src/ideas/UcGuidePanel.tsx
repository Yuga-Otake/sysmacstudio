import { useEffect, useState } from 'react'
import { ucCases } from '../data/usecases'
import { useAppStore } from '../state/useAppStore'
import { useIdea } from './useIdeaStore'

// UCガイドパネル。画面右側に表示し、UC選択→手順チェックリスト→クリック数メモの順で
// ユーザビリティ評価の被験者タスク進行を支援する。
// ジャーニーマップ（アイデア: journey-map）のUCチップから externalUcSelection 経由で
// 選択状態を外部から更新できる（ucCasesに存在するUC-IDのみ反映。ドメインB以外は
// 手順データが無いため何もしない＝ジャーニー側でツールチップにフォールバックする）。
export function UcGuidePanel() {
  const enabled = useIdea('uc-guide')
  const clickCount = useAppStore((s) => s.clickCount)
  const resetClickCount = useAppStore((s) => s.resetClickCount)
  const externalUcSelection = useAppStore((s) => s.externalUcSelection)

  const [selectedId, setSelectedId] = useState(ucCases[0].id)
  const [doneSteps, setDoneSteps] = useState<Record<string, boolean>>({})
  const [note, setNote] = useState('')

  useEffect(() => {
    if (!externalUcSelection) return
    if (ucCases.some((u) => u.id === externalUcSelection.ucId)) {
      setSelectedId(externalUcSelection.ucId)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalUcSelection?.revision])

  if (!enabled) return null

  const selected = ucCases.find((u) => u.id === selectedId) ?? ucCases[0]

  const toggleStep = (stepKey: string) => setDoneSteps((prev) => ({ ...prev, [stepKey]: !prev[stepKey] }))

  const doneCount = selected.steps.filter((s) => doneSteps[`${selected.id}-${s.no}`]).length

  return (
    <div className="ss-ucguide-panel">
      <select
        className="ss-ucguide-select"
        value={selectedId}
        onChange={(e) => setSelectedId(e.target.value)}
      >
        {ucCases.map((u) => (
          <option key={u.id} value={u.id}>
            {u.title}
          </option>
        ))}
      </select>

      <div className="ss-ucguide-title">
        {selected.title}（{doneCount}/{selected.steps.length} 完了）
      </div>

      <div className="ss-ucguide-steplist">
        {selected.steps.map((step) => {
          const key = `${selected.id}-${step.no}`
          const done = doneSteps[key] ?? false
          return (
            <div
              key={key}
              className={`ss-ucguide-step ${done ? 'done' : ''} ${step.unimplemented ? 'unimplemented' : ''}`}
              onClick={() => toggleStep(key)}
              title={step.unimplemented ? 'この操作・遷移先画面はミラー未実装です（docs/screen-map.md参照）' : undefined}
            >
              <input type="checkbox" checked={done} onChange={() => toggleStep(key)} onClick={(e) => e.stopPropagation()} />
              <span className="ss-ucguide-step-no">{step.no}.</span>
              <span>
                {step.action}
                {step.result !== '—' && <span className="ss-dlg-hint"> → {step.result}</span>}
                {step.unimplemented && <span className="ss-ucguide-unimpl-badge">（ミラー未実装）</span>}
              </span>
            </div>
          )
        })}
      </div>

      <div className="ss-ucguide-footer">
        <div className="ss-ucguide-clickcount">
          <span>実クリック数:</span>
          <input type="text" readOnly value={clickCount} />
          <button className="ss-ucguide-resetbtn" onClick={resetClickCount}>
            リセット
          </button>
        </div>
        <textarea
          className="ss-dlg-row"
          style={{ width: '100%', minHeight: 60, background: 'var(--ss-input-bg)', border: '1px solid var(--ss-input-border)', color: 'var(--ss-input-text)', padding: 6 }}
          placeholder="評価メモ（迷った箇所、気づき等）"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
      </div>
    </div>
  )
}
