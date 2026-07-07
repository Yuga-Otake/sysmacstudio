import { useState } from 'react'
import { Modal } from './Modal'
import { useDialogStore, type DialogId } from '../../state/useDialogStore'
import { useAppStore } from '../../state/useAppStore'

// 共通パターン2: ファイル選択モック（Windowsのファイルダイアログ風）。
// バッチ3aで新設。実I/Oは行わない:
//  - mode: 'export' はBlobダウンロードで実CSV/実テキストを吐く
//  - mode: 'import' は固定モックファイルを「読み込んだ」ことにする
//  - mode: 'save' はファイル名欄のみ（Blobダウンロードなし、名前を確定するだけ）
export interface MockFolderNode {
  id: string
  name: string
  children?: MockFolderNode[]
  files?: string[]
}

export interface FileSelectDialogProps {
  // ダイアログスタック上のID。既定は 'fileSelect' だが、複数のFileSelectDialogが
  // 別々の入口から個別に開閉できるよう、呼び出し元ごとに専用IDを渡すのが基本形。
  id?: DialogId
  title: string
  mode: 'export' | 'import' | 'save'
  defaultFileName?: string
  filterLabel?: string
  folderTree?: MockFolderNode
  exportContent?: string
  exportMimeType?: string
  onConfirm?: (fileName: string) => void
}

const defaultFolderTree: MockFolderNode = {
  id: 'root',
  name: 'ドキュメント',
  children: [
    {
      id: 'sysmac',
      name: 'Sysmac Studio',
      files: ['NX102_Line3_Control.smc2', 'backup_20260601.smbk'],
      children: [{ id: 'export', name: 'Export', files: [] }],
    },
    { id: 'desktop', name: 'デスクトップ', files: [] },
  ],
}

function FolderRow({
  node,
  depth,
  selectedId,
  onSelect,
}: {
  node: MockFolderNode
  depth: number
  selectedId: string
  onSelect: (id: string) => void
}) {
  const [expanded, setExpanded] = useState(depth < 1)
  const hasChildren = !!node.children && node.children.length > 0
  return (
    <div>
      <div
        className={`ss-filetree-row ${selectedId === node.id ? 'selected' : ''}`}
        style={{ paddingLeft: 6 + depth * 16 }}
        onClick={() => onSelect(node.id)}
      >
        <span
          className="ss-filetree-chevron"
          onClick={(e) => {
            e.stopPropagation()
            if (hasChildren) setExpanded((v) => !v)
          }}
        >
          {hasChildren ? (expanded ? '▾' : '▸') : ''}
        </span>
        <span className="ss-filetree-icon">📁</span>
        <span>{node.name}</span>
      </div>
      {hasChildren && expanded && node.children!.map((c) => (
        <FolderRow key={c.id} node={c} depth={depth + 1} selectedId={selectedId} onSelect={onSelect} />
      ))}
    </div>
  )
}

function findFolder(node: MockFolderNode, id: string): MockFolderNode | null {
  if (node.id === id) return node
  for (const c of node.children ?? []) {
    const found = findFolder(c, id)
    if (found) return found
  }
  return null
}

export function FileSelectDialog({
  id = 'fileSelect',
  title,
  mode,
  defaultFileName = '',
  filterLabel = 'すべてのファイル (*.*)',
  folderTree = defaultFolderTree,
  exportContent = '',
  exportMimeType = 'text/csv;charset=utf-8',
  onConfirm,
}: FileSelectDialogProps) {
  const closeDialog = useDialogStore((s) => s.closeDialog)
  const incrementClickCount = useAppStore((s) => s.incrementClickCount)
  const [selectedFolderId, setSelectedFolderId] = useState(folderTree.children?.[0]?.id ?? folderTree.id)
  const [fileName, setFileName] = useState(defaultFileName)

  const selectedFolder = findFolder(folderTree, selectedFolderId) ?? folderTree
  const files = selectedFolder.files ?? []

  const confirmLabel = mode === 'import' ? '開く' : mode === 'save' ? '保存' : 'エクスポート'

  const handleConfirm = () => {
    incrementClickCount()
    if (mode === 'export' && fileName) {
      const blob = new Blob([exportContent], { type: exportMimeType })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = fileName
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    }
    onConfirm?.(fileName)
    closeDialog(id)
  }

  return (
    <Modal
      id={id}
      title={title}
      width={560}
      footer={
        <>
          <button className="ss-dlg-btn" onClick={() => closeDialog(id)}>
            キャンセル
          </button>
          <button className="ss-dlg-btn primary" disabled={!fileName} onClick={handleConfirm}>
            {confirmLabel}
          </button>
        </>
      }
    >
      <div className="ss-filedlg-body">
        <div className="ss-filetree-pane">
          <FolderRow node={folderTree} depth={0} selectedId={selectedFolderId} onSelect={setSelectedFolderId} />
        </div>
        <div className="ss-filelist-pane">
          {files.length === 0 && <div className="ss-output-muted" style={{ padding: 8 }}>（このフォルダにファイルはありません）</div>}
          {files.map((f) => (
            <div
              key={f}
              className={`ss-filelist-row ${fileName === f ? 'selected' : ''}`}
              onClick={() => setFileName(f)}
              onDoubleClick={handleConfirm}
            >
              <span className="ss-filetree-icon">📄</span>
              {f}
            </div>
          ))}
        </div>
      </div>
      <div className="ss-dlg-row" style={{ marginTop: 8 }}>
        <label>ファイル名</label>
        <input value={fileName} onChange={(e) => setFileName(e.target.value)} />
      </div>
      <div className="ss-dlg-row">
        <label>ファイルの種類</label>
        <span className="ss-output-muted">{filterLabel}</span>
      </div>
      <div className="ss-dlg-hint">
        {mode === 'import'
          ? 'Webミラーの制約上、実ファイルI/Oは行わず、選択したファイル名で「読み込んだ」ことにします。'
          : mode === 'export'
            ? '［エクスポート］を押すとブラウザのダウンロードとして実ファイルが出力されます。'
            : 'Webミラーの制約上、実ファイルI/Oは行いません。'}
      </div>
    </Modal>
  )
}
