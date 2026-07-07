import { useState } from 'react'
import { Modal } from './Modal'
import { useAppStore, mockProjectList } from '../../state/useAppStore'
import { useDialogStore } from '../../state/useDialogStore'

// DLG-B-01: プロジェクト一覧画面
export function ProjectListDialog() {
  const openProjectByName = useAppStore((s) => s.openProjectByName)
  const incrementClickCount = useAppStore((s) => s.incrementClickCount)
  const openDialog = useDialogStore((s) => s.openDialog)
  const closeDialog = useDialogStore((s) => s.closeDialog)

  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] = useState(mockProjectList[0].id)

  const filtered = mockProjectList.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()))
  const selected = mockProjectList.find((p) => p.id === selectedId)

  return (
    <Modal
      id="projlist"
      title="プロジェクト一覧"
      width={640}
      footer={
        <>
          <button
            className="ss-dlg-btn"
            onClick={() => {
              incrementClickCount()
              closeDialog('projlist')
              openDialog('newproj')
            }}
            title="選択中プロジェクトのプロパティを編集"
          >
            プロパティ
          </button>
          <button
            className="ss-dlg-btn"
            onClick={() => {
              incrementClickCount()
              openDialog('projectExport')
            }}
            title="DLG-B-02: プロジェクトのエクスポート"
          >
            エクスポート
          </button>
          <button
            className="ss-dlg-btn"
            onClick={() => {
              incrementClickCount()
              openDialog('projectImport')
            }}
            title="DLG-B-03: ファイルをインポート"
          >
            インポート
          </button>
          <button
            className="ss-dlg-btn primary"
            disabled={!selected}
            onClick={() => {
              incrementClickCount()
              if (selected) {
                openProjectByName(selected.name)
                closeDialog('projlist')
              }
            }}
          >
            開く
          </button>
        </>
      }
    >
      <div className="ss-projlist-body">
        <input
          className="ss-projlist-search"
          placeholder="プロジェクト名で絞り込み..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="ss-projlist-table-wrap">
          <table className="ss-projlist-table">
            <thead>
              <tr>
                <th></th>
                <th>プロジェクト名</th>
                <th>最終更新日時</th>
                <th>作成者</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr
                  key={p.id}
                  className={selectedId === p.id ? 'selected' : ''}
                  onClick={() => setSelectedId(p.id)}
                  onDoubleClick={() => {
                    incrementClickCount()
                    openProjectByName(p.name)
                    closeDialog('projlist')
                  }}
                >
                  <td title="プロパティの編集アイコン">✎</td>
                  <td>{p.name}</td>
                  <td>{p.updatedAt}</td>
                  <td>{p.author}</td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={4} className="ss-output-muted">
                    該当するプロジェクトがありません
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          {selected && (
            <div className="ss-projlist-props">
              <div className="ss-projlist-props-row">
                <span className="ss-projlist-props-label">プロジェクト名</span>
                <span>{selected.name}</span>
              </div>
              <div className="ss-projlist-props-row">
                <span className="ss-projlist-props-label">コメント</span>
                <span>{selected.comment}</span>
              </div>
              <div className="ss-projlist-props-row">
                <span className="ss-projlist-props-label">作成日時</span>
                <span>{selected.createdAt}</span>
              </div>
              <div className="ss-projlist-props-row">
                <span className="ss-projlist-props-label">最終更新日時</span>
                <span>{selected.updatedAt}</span>
              </div>
              <div className="ss-projlist-props-row">
                <span className="ss-projlist-props-label">作成者</span>
                <span>{selected.author}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </Modal>
  )
}
