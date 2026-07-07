import { useState } from 'react'
import { useAppStore } from '../state/useAppStore'
import { PanelHeader } from './PanelHeader'

interface ToolboxItem {
  label: string
  glyph: string
}

interface ToolboxCategory {
  id: string
  label: string
  items: ToolboxItem[]
}

// ラダー編集時の部品リスト。実機の命令グループ風の折りたたみカテゴリバー形式。
// 既存のa接点/コイル等の部品は先頭の専用カテゴリ「回路部品」にまとめる。
const ladderCategories: ToolboxCategory[] = [
  {
    id: 'basic',
    label: '回路部品',
    items: [
      { label: 'a接点', glyph: '─┤├─' },
      { label: 'b接点', glyph: '─┤/├─' },
      { label: 'コイル', glyph: '─( )─' },
      { label: '否定コイル', glyph: '─(/)─' },
      { label: 'ファンクション', glyph: '[FUN]' },
      { label: 'ファンクションブロック', glyph: '[FB]' },
      { label: 'インラインST', glyph: '{ST}' },
      { label: 'ジャンプ', glyph: '↷JMP' },
      { label: 'ジャンプラベル', glyph: '◇LBL' },
    ],
  },
  { id: 'bcd', label: 'BCD変換', items: [] },
  { id: 'fcs', label: 'FCS', items: [] },
  { id: 'sttools', label: 'STツール', items: [] },
  { id: 'analog', label: 'アナログ制御', items: [] },
  { id: 'counter', label: 'カウンタ', items: [] },
  { id: 'seqout', label: 'シーケンス出力', items: [] },
  { id: 'seqctrl', label: 'シーケンス制御', items: [] },
  { id: 'seqin', label: 'シーケンス入力', items: [] },
  { id: 'sysctrl', label: 'システム制御', items: [] },
  { id: 'shift', label: 'シフト', items: [] },
  { id: 'sim', label: 'シミュレーション', items: [] },
  { id: 'stacktable', label: 'スタックテーブル', items: [] },
  { id: 'other', label: 'その他', items: [] },
  { id: 'timer', label: 'タイマ', items: [] },
  { id: 'timestamp', label: 'タイムスタンプ', items: [] },
  { id: 'datatypeconv', label: 'データ型変換', items: [] },
  { id: 'datatransfer', label: 'データ転送', items: [] },
  { id: 'dataconv', label: 'データ変換', items: [] },
]

const stCategories: ToolboxCategory[] = [
  {
    id: 'st-basic',
    label: 'STツール',
    items: ['IF', 'CASE', 'FOR', 'WHILE', 'REPEAT'].map((l) => ({ label: l, glyph: l })),
  },
]

const ethercatCategories: ToolboxCategory[] = [
  {
    id: 'ecat-devices',
    label: 'EtherCAT デバイス',
    items: [
      { label: 'GX-ID1611', glyph: '▤' },
      { label: 'GX-OC1611', glyph: '▤' },
      { label: 'R88D-1SN□-ECT', glyph: '▤' },
    ],
  },
]

function categoriesFor(editor: string | undefined): ToolboxCategory[] {
  switch (editor) {
    case 'ladder':
      return ladderCategories
    case 'st':
      return stCategories
    case 'ethercat':
      return ethercatCategories
    default:
      return []
  }
}

function matchesFilter(item: ToolboxItem, query: string): boolean {
  if (!query) return true
  return item.label.toLowerCase().includes(query.toLowerCase())
}

export function Toolbox() {
  const activeTabId = useAppStore((s) => s.activeTabId)
  const openTabs = useAppStore((s) => s.openTabs)
  const activeTab = openTabs.find((t) => t.id === activeTabId)
  const categories = categoriesFor(activeTab?.editor)

  const [query, setQuery] = useState('')
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({})

  const toggleCategory = (id: string) => {
    setCollapsed((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <div className="ss-toolbox">
      <PanelHeader title="ツールボックス" />
      <div className="ss-toolbox-search">
        <input
          className="ss-toolbox-search-input"
          placeholder="<検索>"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <div className="ss-toolbox-list">
        {categories.length === 0 && <div className="ss-toolbox-empty">対応する部品はありません</div>}
        {categories.map((cat) => {
          const filteredItems = cat.items.filter((item) => matchesFilter(item, query))
          const isCollapsed = collapsed[cat.id] ?? false
          return (
            <div key={cat.id} className="ss-toolbox-category">
              <div className="ss-toolbox-cat-bar" onClick={() => toggleCategory(cat.id)}>
                <span className="ss-toolbox-cat-arrow">{isCollapsed ? '▶' : '▼'}</span>
                <span className="ss-toolbox-cat-label">{cat.label}</span>
              </div>
              {!isCollapsed && (
                <div className="ss-toolbox-cat-items">
                  {filteredItems.length === 0 && (
                    <div className="ss-toolbox-empty">（部品なし）</div>
                  )}
                  {filteredItems.map((item) => (
                    <div
                      className="ss-toolbox-item"
                      key={item.label}
                      draggable
                      onDragStart={(e) => e.dataTransfer.setData('text/plain', item.label)}
                    >
                      <span className="ss-toolbox-glyph">{item.glyph}</span>
                      <span className="ss-toolbox-label">{item.label}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
