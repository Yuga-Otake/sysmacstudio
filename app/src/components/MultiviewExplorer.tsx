import { useState } from 'react'
import { configTree, programmingTree, mockDevice, type TreeNode } from '../data/mockProject'
import { useAppStore } from '../state/useAppStore'
import { useDialogStore, type DialogId } from '../state/useDialogStore'
import { ChevronIcon, ErrorBadge, iconForKind } from './icons'
import { PanelHeader } from './PanelHeader'

interface NodeContextMenuState {
  nodeId: string
  x: number
  y: number
}

interface NodeMenuItem {
  label: string
  dialogId: DialogId
  onlineOnly?: boolean
  props?: Record<string, unknown>
}

// ノードID/種別ごとの右クリックメニュー定義。
// 指示書07-3a: バッチ2で残っていた軸設定/軸グループ設定/OPC UAサーバ設定配下の
// 二次ダイアログ群を、マルチビューエクスプローラの右クリックから開けるようにする。
function getMenuItemsForNode(node: TreeNode, mcTrialActive: boolean): NodeMenuItem[] {
  if (node.kind === 'axis') {
    if (mcTrialActive) return []
    return [{ label: 'MC試運転を開始する', dialogId: 'mcTrialWarning', onlineOnly: true, props: { axisId: node.id } }]
  }
  if (node.id === 'cfg-axissettings') {
    return [
      { label: '全軸設定テーブル', dialogId: 'axisAllSettingsTable' },
      { label: '軸設定をドライブのデータで更新', dialogId: 'axisUpdateFromDrive', onlineOnly: true },
      { label: 'エクスポート', dialogId: 'axisExport' },
      { label: 'インポート', dialogId: 'axisImport' },
    ]
  }
  if (node.id === 'cfg-axisgroup') {
    return [
      { label: '複数選択削除', dialogId: 'axisGroupMultiDelete' },
      { label: 'エクスポート', dialogId: 'axisGroupExport' },
    ]
  }
  if (node.id === 'cfg-opcuaserver') {
    return [
      { label: 'サーバ証明書', dialogId: 'opcServerCert' },
      { label: 'クライアント認証', dialogId: 'opcClientAuth' },
      { label: '発行者認証', dialogId: 'opcIssuerAuth' },
      { label: 'セキュリティ設定', dialogId: 'opcSecuritySettings' },
      { label: 'サーバステータス', dialogId: 'opcServerStatus' },
      { label: '稼働ログ表示', dialogId: 'opcEventLog' },
    ]
  }
  return []
}

function TreeNodeRow({
  node,
  depth,
  onNodeContextMenu,
}: {
  node: TreeNode
  depth: number
  onNodeContextMenu: (nodeId: string, x: number, y: number) => void
}) {
  const expanded = useAppStore((s) => s.expandedNodeIds.has(node.id))
  const selected = useAppStore((s) => s.selectedNodeId === node.id)
  const toggleExpand = useAppStore((s) => s.toggleExpand)
  const selectNode = useAppStore((s) => s.selectNode)
  const openTab = useAppStore((s) => s.openTab)
  const mcTrialActive = useAppStore((s) => s.mcTrialActive)

  const hasChildren = !!node.children && node.children.length > 0
  const Icon = iconForKind(node.kind)

  return (
    <div>
      <div
        className={`ss-tree-row ${depth === 0 ? 'ss-tree-band' : ''} ${selected ? 'selected' : ''}`}
        style={{ paddingLeft: 6 + depth * 14 }}
        onClick={() => selectNode(node.id)}
        onDoubleClick={() => {
          if (node.editor) openTab(node)
          else if (hasChildren) toggleExpand(node.id)
        }}
        onContextMenu={(e) => {
          if (getMenuItemsForNode(node, mcTrialActive).length === 0) return
          e.preventDefault()
          selectNode(node.id)
          onNodeContextMenu(node.id, e.clientX, e.clientY)
        }}
      >
        <span
          className="ss-tree-chevron"
          onClick={(e) => {
            e.stopPropagation()
            if (hasChildren) toggleExpand(node.id)
          }}
        >
          {hasChildren ? <ChevronIcon expanded={expanded} /> : <span style={{ display: 'inline-block', width: 10 }} />}
        </span>
        <Icon size={14} style={{ marginRight: 4 }} />
        <span className="ss-tree-label">{node.label}</span>
        {node.hasError && <ErrorBadge style={{ marginLeft: 4 }} />}
      </div>
      {hasChildren && expanded && (
        <div>
          {node.children!.map((child) => (
            <TreeNodeRow key={child.id} node={child} depth={depth + 1} onNodeContextMenu={onNodeContextMenu} />
          ))}
        </div>
      )}
    </div>
  )
}

function findTreeNode(root: TreeNode, id: string): TreeNode | null {
  if (root.id === id) return root
  for (const c of root.children ?? []) {
    const found = findTreeNode(c, id)
    if (found) return found
  }
  return null
}

export function MultiviewExplorer() {
  const [filter, setFilter] = useState('')
  const [nodeMenu, setNodeMenu] = useState<NodeContextMenuState | null>(null)
  const connectionState = useAppStore((s) => s.connectionState)
  const mcTrialActive = useAppStore((s) => s.mcTrialActive)
  const incrementClickCount = useAppStore((s) => s.incrementClickCount)
  const openDialog = useDialogStore((s) => s.openDialog)
  const isOnline = connectionState !== 'offline'

  const handleNodeContextMenu = (nodeId: string, x: number, y: number) => {
    setNodeMenu({ nodeId, x, y })
  }

  const menuNode = nodeMenu ? findTreeNode(configTree, nodeMenu.nodeId) ?? findTreeNode(programmingTree, nodeMenu.nodeId) : null
  const menuItems = menuNode ? getMenuItemsForNode(menuNode, mcTrialActive) : []

  return (
    <div className="ss-explorer">
      <PanelHeader title="マルチビューエクスプローラ" />
      <div className="ss-explorer-device">
        <span className="ss-device-icon-frame">
          <span className="ss-device-icon">🖥</span>
        </span>
        <select className="ss-explorer-device-select" defaultValue={mockDevice.name}>
          <option value={mockDevice.name}>{mockDevice.name}</option>
        </select>
        <span className="ss-device-model">({mockDevice.model})</span>
      </div>
      <div className="ss-explorer-tree" onClick={() => setNodeMenu(null)}>
        <TreeNodeRow node={configTree} depth={0} onNodeContextMenu={handleNodeContextMenu} />
        <TreeNodeRow node={programmingTree} depth={0} onNodeContextMenu={handleNodeContextMenu} />
      </div>
      {nodeMenu && menuItems.length > 0 && (
        <>
          <div className="ss-ctxmenu-backdrop" onClick={() => setNodeMenu(null)} onContextMenu={(e) => e.preventDefault()} />
          <div className="ss-ctxmenu" style={{ left: nodeMenu.x, top: nodeMenu.y }}>
            {menuItems.map((item) => {
              const disabled = item.onlineOnly && !isOnline
              return (
                <div
                  key={item.label}
                  className={`ss-ctxmenu-item ${disabled ? 'disabled' : ''}`}
                  onClick={() => {
                    if (disabled) return
                    incrementClickCount()
                    openDialog(item.dialogId, item.props)
                    setNodeMenu(null)
                  }}
                >
                  {item.label}
                </div>
              )
            })}
          </div>
        </>
      )}
      <div className="ss-explorer-filter">
        <span className="ss-explorer-filter-icon">🔎</span>
        <input
          className="ss-explorer-filter-input"
          placeholder="フィルター"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
      </div>
    </div>
  )
}
