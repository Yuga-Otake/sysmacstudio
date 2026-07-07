import { useEffect, useMemo, useRef, useState } from 'react'
import { useIdea } from './useIdeaStore'
import { useAppStore } from '../state/useAppStore'
import { configTree, programmingTree, type TreeNode } from '../data/mockProject'
import { menuData, type MenuItem } from '../components/menuData'

interface PaletteEntry {
  id: string
  kind: 'tree' | 'menu'
  label: string
  breadcrumb: string
  /** ツリー項目の場合のノード、メニューの場合はaction文字列 */
  node?: TreeNode
  action?: string
}

function flattenTree(node: TreeNode, breadcrumb: string[], out: PaletteEntry[]) {
  const crumb = [...breadcrumb, node.label]
  if (node.editor) {
    out.push({
      id: `tree-${node.id}`,
      kind: 'tree',
      label: node.label,
      breadcrumb: crumb.join(' / '),
      node,
    })
  }
  node.children?.forEach((child) => flattenTree(child, crumb, out))
}

function flattenMenu(items: MenuItem[], breadcrumb: string[], out: PaletteEntry[]) {
  items.forEach((item) => {
    const crumb = [...breadcrumb, item.label]
    if (item.action) {
      out.push({
        id: `menu-${crumb.join('>')}`,
        kind: 'menu',
        label: item.label,
        breadcrumb: crumb.join(' / '),
        action: item.action,
      })
    }
    if (item.submenu) flattenMenu(item.submenu, crumb, out)
  })
}

function buildEntries(): PaletteEntry[] {
  const out: PaletteEntry[] = []
  flattenTree(configTree, [], out)
  flattenTree(programmingTree, [], out)
  menuData.forEach((menu) => flattenMenu(menu.items, [menu.label], out))
  return out
}

// 簡易あいまい検索: 入力文字列の各文字が順序通り含まれていればマッチ。スコアは連続度で加点。
function fuzzyScore(text: string, query: string): number {
  if (!query) return 1
  const t = text.toLowerCase()
  const q = query.toLowerCase()
  let ti = 0
  let score = 0
  let lastMatch = -2
  for (let qi = 0; qi < q.length; qi++) {
    const ch = q[qi]
    const idx = t.indexOf(ch, ti)
    if (idx === -1) return -1
    score += idx === lastMatch + 1 ? 3 : 1
    lastMatch = idx
    ti = idx + 1
  }
  return score
}

function expandAncestors(nodeId: string) {
  const store = useAppStore.getState()
  const ids = new Set(store.expandedNodeIds)
  function findAndExpand(node: TreeNode, path: string[]): boolean {
    if (node.id === nodeId) {
      path.forEach((id) => ids.add(id))
      return true
    }
    if (!node.children) return false
    for (const child of node.children) {
      if (findAndExpand(child, [...path, node.id])) return true
    }
    return false
  }
  findAndExpand(configTree, [])
  findAndExpand(programmingTree, [])
  useAppStore.setState({ expandedNodeIds: ids })
}

function runMenuAction(action: string) {
  const store = useAppStore.getState()
  if (action.startsWith('toggle:')) {
    store.togglePane(action.split(':')[1] as keyof typeof store.panes)
  } else if (action.startsWith('showBottomTab:')) {
    if (!store.panes.bottomPane) store.togglePane('bottomPane')
    store.setActiveBottomTab(action.split(':')[1] as 'output' | 'build' | 'watch')
  } else if (action === 'build') {
    store.runBuild()
  } else if (action === 'simRun' || action === 'goOnline') {
    store.startSimulation()
  } else if (action === 'simStop' || action === 'goOffline') {
    store.stopSimulation()
  }
}

export function CommandPalette() {
  const enabled = useIdea('command-palette')
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const allEntries = useMemo(() => buildEntries(), [])

  useEffect(() => {
    if (!enabled) {
      setOpen(false)
      return
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.ctrlKey && e.shiftKey && (e.key === 'P' || e.key === 'p')) {
        e.preventDefault()
        setOpen((o) => !o)
      } else if (e.key === 'Escape') {
        setOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [enabled])

  useEffect(() => {
    if (open) {
      setQuery('')
      setActiveIndex(0)
      // 開いた直後にフォーカス
      requestAnimationFrame(() => inputRef.current?.focus())
    }
  }, [open])

  const results = useMemo(() => {
    const scored = allEntries
      .map((entry) => ({ entry, score: fuzzyScore(`${entry.label} ${entry.breadcrumb}`, query) }))
      .filter((s) => s.score >= 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 30)
    return scored.map((s) => s.entry)
  }, [allEntries, query])

  useEffect(() => {
    setActiveIndex(0)
  }, [query])

  if (!enabled || !open) return null

  function commit(entry: PaletteEntry) {
    if (entry.kind === 'tree' && entry.node) {
      const store = useAppStore.getState()
      store.selectNode(entry.node.id)
      expandAncestors(entry.node.id)
      if (entry.node.editor) store.openTab(entry.node)
    } else if (entry.kind === 'menu' && entry.action) {
      runMenuAction(entry.action)
    }
    setOpen(false)
  }

  return (
    <div className="ss-cmdpalette-overlay" onMouseDown={() => setOpen(false)}>
      <div className="ss-cmdpalette" onMouseDown={(e) => e.stopPropagation()}>
        <input
          ref={inputRef}
          className="ss-cmdpalette-input"
          placeholder="コマンド・ツリー項目を検索... (Escで閉じる)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') {
              e.preventDefault()
              setActiveIndex((i) => Math.min(results.length - 1, i + 1))
            } else if (e.key === 'ArrowUp') {
              e.preventDefault()
              setActiveIndex((i) => Math.max(0, i - 1))
            } else if (e.key === 'Enter') {
              e.preventDefault()
              const entry = results[activeIndex]
              if (entry) commit(entry)
            }
          }}
        />
        <div className="ss-cmdpalette-list">
          {results.length === 0 && <div className="ss-cmdpalette-empty">一致する項目がありません</div>}
          {results.map((entry, idx) => (
            <div
              key={entry.id}
              className={`ss-cmdpalette-item ${idx === activeIndex ? 'active' : ''}`}
              onMouseEnter={() => setActiveIndex(idx)}
              onClick={() => commit(entry)}
            >
              <span className={`ss-cmdpalette-tag ${entry.kind}`}>{entry.kind === 'tree' ? 'ツリー' : 'メニュー'}</span>
              <span className="ss-cmdpalette-label">{entry.label}</span>
              <span className="ss-cmdpalette-breadcrumb">{entry.breadcrumb}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
