import { getAllIdeas, useIdeaStore } from './useIdeaStore'
import type { IdeaCategory } from './types'

const categoryOrder: IdeaCategory[] = ['UI', 'エディタ', 'SoftPLC', 'ワークフロー']

export function IdeaPanelButton() {
  const panelOpen = useIdeaStore((s) => s.panelOpen)
  const togglePanel = useIdeaStore((s) => s.togglePanel)
  return (
    <button
      className={`ss-tool-btn ss-idea-toggle-btn ${panelOpen ? 'active' : ''}`}
      title="改善アイデア"
      onClick={togglePanel}
    >
      💡
    </button>
  )
}

export function IdeaPanel() {
  const panelOpen = useIdeaStore((s) => s.panelOpen)
  const enabledMap = useIdeaStore((s) => s.enabledMap)
  const toggleIdea = useIdeaStore((s) => s.toggleIdea)
  const setPanelOpen = useIdeaStore((s) => s.setPanelOpen)

  if (!panelOpen) return null

  const ideas = getAllIdeas()

  return (
    <div className="ss-idea-panel">
      <div className="ss-panel-header ss-idea-panel-header">
        <span>改善アイデア</span>
        <button className="ss-idea-panel-close" onClick={() => setPanelOpen(false)} title="閉じる">
          ✕
        </button>
      </div>
      <div className="ss-idea-panel-body">
        {categoryOrder.map((cat) => {
          const items = ideas.filter((i) => i.category === cat)
          if (items.length === 0) return null
          return (
            <div key={cat} className="ss-idea-category-group">
              <div className="ss-idea-category-label">{cat}</div>
              {items.map((idea) => (
                <div key={idea.id} className="ss-idea-card">
                  <div className="ss-idea-card-head">
                    <span className="ss-idea-card-title">{idea.title}</span>
                    <label className="ss-idea-switch">
                      <input
                        type="checkbox"
                        checked={enabledMap[idea.id] ?? false}
                        onChange={() => toggleIdea(idea.id)}
                      />
                      <span className="ss-idea-switch-track">
                        <span className="ss-idea-switch-thumb" />
                      </span>
                    </label>
                  </div>
                  <div className="ss-idea-card-desc">{idea.description}</div>
                </div>
              ))}
            </div>
          )
        })}
      </div>
    </div>
  )
}
