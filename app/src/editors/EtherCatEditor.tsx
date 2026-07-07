import { useState } from 'react'
import { mockEtherCatTree, type EtherCatNode } from '../data/mockProject'
import { PanelHeader } from '../components/PanelHeader'
import { useDialogStore } from '../state/useDialogStore'
import { useAppStore } from '../state/useAppStore'

let nextNodeAddress = 4

function cloneTree(node: EtherCatNode): EtherCatNode {
  return { ...node, children: node.children ? node.children.map(cloneTree) : undefined }
}

export function EtherCatEditor() {
  const [tree, setTree] = useState<EtherCatNode>(() => cloneTree(mockEtherCatTree))
  const [selectedId, setSelectedId] = useState<string>(mockEtherCatTree.id)
  const [masterMenuPos, setMasterMenuPos] = useState<{ x: number; y: number } | null>(null)
  const openDialog = useDialogStore((s) => s.openDialog)
  const incrementClickCount = useAppStore((s) => s.incrementClickCount)

  const findNode = (node: EtherCatNode, id: string): EtherCatNode | null => {
    if (node.id === id) return node
    for (const c of node.children ?? []) {
      const found = findNode(c, id)
      if (found) return found
    }
    return null
  }

  const selected = findNode(tree, selectedId)

  const addSlaveTo = (parentId: string, label: string) => {
    setTree((prev) => {
      const next = cloneTree(prev)
      const parent = findNode(next, parentId)
      if (!parent) return prev
      const id = `slave-new-${Date.now()}`
      const child: EtherCatNode = {
        id,
        name: label,
        model: label,
        nodeAddress: nextNodeAddress++,
      }
      parent.children = [...(parent.children ?? []), child]
      return next
    })
  }

  const removeNode = (id: string) => {
    if (id === tree.id) return
    setTree((prev) => {
      const next = cloneTree(prev)
      const removeFrom = (node: EtherCatNode): boolean => {
        if (!node.children) return false
        const idx = node.children.findIndex((c) => c.id === id)
        if (idx !== -1) {
          node.children.splice(idx, 1)
          return true
        }
        return node.children.some(removeFrom)
      }
      removeFrom(next)
      return next
    })
    setSelectedId(tree.id)
  }

  const renderNode = (node: EtherCatNode, depth: number) => (
    <div key={node.id}>
      <div
        className={`ss-ecat-node ${selectedId === node.id ? 'selected' : ''}`}
        style={{ paddingLeft: 8 + depth * 20 }}
        onClick={() => setSelectedId(node.id)}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault()
          const label = e.dataTransfer.getData('text/plain')
          if (label) addSlaveTo(node.id, label)
        }}
        onContextMenu={(e) => {
          e.preventDefault()
          if (node.id === tree.id) {
            setSelectedId(node.id)
            setMasterMenuPos({ x: e.clientX, y: e.clientY })
          } else {
            removeNode(node.id)
          }
        }}
        title={node.id === tree.id ? '右クリックでマスタ操作メニュー' : '右クリックで削除'}
      >
        <span className="ss-ecat-node-icon">{node.id === tree.id ? '▣' : '▤'}</span>
        <span className="ss-ecat-node-name">{node.name}</span>
        {node.id !== tree.id && <span className="ss-ecat-node-addr">Node#{node.nodeAddress}</span>}
      </div>
      {node.children?.map((c) => renderNode(c, depth + 1))}
    </div>
  )

  return (
    <div className="ss-ethercat-editor">
      <div className="ss-ecat-tree-pane">
        <PanelHeader title="EtherCAT 構成" />
        <div className="ss-ecat-tree">{renderNode(tree, 0)}</div>
      </div>
      <div className="ss-ecat-detail-pane">
        <PanelHeader title="パラメータ設定" />
        {selected && (
          <div className="ss-ecat-detail-body">
            <div className="ss-ecat-detail-row">
              <span className="ss-ecat-detail-label">デバイス名</span>
              <span className="ss-ecat-detail-value">{selected.name}</span>
            </div>
            <div className="ss-ecat-detail-row">
              <span className="ss-ecat-detail-label">形式名</span>
              <span className="ss-ecat-detail-value">{selected.model}</span>
            </div>
            {selected.id !== tree.id && (
              <div className="ss-ecat-detail-row">
                <span className="ss-ecat-detail-label">ノードアドレス</span>
                <span className="ss-ecat-detail-value">{selected.nodeAddress}</span>
              </div>
            )}
            {selected.id !== tree.id && (
              <div className="ss-ecat-detail-buttons">
                <button
                  onClick={() => {
                    incrementClickCount()
                    openDialog('pdoMappingEdit')
                  }}
                >
                  PDOマッピング設定の編集
                </button>
                <button
                  onClick={() => {
                    incrementClickCount()
                    openDialog('initParamEdit')
                  }}
                >
                  初期化パラメータの設定編集
                </button>
                <button
                  onClick={() => {
                    incrementClickCount()
                    openDialog('backupParamEdit')
                  }}
                >
                  バックアップパラメータ設定の編集
                </button>
              </div>
            )}
            {selected.id === tree.id && (
              <div className="ss-output-muted" style={{ marginTop: 8 }}>
                ツールボックスからスレーブをドラッグ＆ドロップして追加してください。右クリックでマスタ操作メニューを開けます。
              </div>
            )}
          </div>
        )}
      </div>
      {masterMenuPos && (
        <>
          <div className="ss-ctxmenu-backdrop" onClick={() => setMasterMenuPos(null)} onContextMenu={(e) => e.preventDefault()} />
          <div className="ss-ctxmenu" style={{ left: masterMenuPos.x, top: masterMenuPos.y }}>
            <div
              className="ss-ctxmenu-item"
              onClick={() => {
                incrementClickCount()
                openDialog('slaveNodeAddrWrite')
                setMasterMenuPos(null)
              }}
            >
              スレーブノードアドレス書込み
            </div>
            <div
              className="ss-ctxmenu-item"
              onClick={() => {
                incrementClickCount()
                openDialog('networkCompareMerge')
                setMasterMenuPos(null)
              }}
            >
              実ネットワーク構成と比較・マージ
            </div>
            <div
              className="ss-ctxmenu-item"
              onClick={() => {
                incrementClickCount()
                openDialog('esiLibrary')
                setMasterMenuPos(null)
              }}
            >
              ESIライブラリ表示
            </div>
          </div>
        </>
      )}
    </div>
  )
}
