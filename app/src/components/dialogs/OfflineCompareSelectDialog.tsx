import { useState } from 'react'
import { Modal } from './Modal'
import { useAppStore, mockProjectList } from '../../state/useAppStore'
import { useDialogStore } from '../../state/useDialogStore'

// DLG-B-07: 照合対象プロジェクト選択ウィンドウ（オフライン照合）
export function OfflineCompareSelectDialog() {
  const currentProjectName = useAppStore((s) => s.currentProjectName)
  const setCompareTargetProject = useAppStore((s) => s.setCompareTargetProject)
  const incrementClickCount = useAppStore((s) => s.incrementClickCount)
  const openDialog = useDialogStore((s) => s.openDialog)
  const closeDialog = useDialogStore((s) => s.closeDialog)

  const [mode, setMode] = useState<'project' | 'file'>('project')
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const selectableProjects = mockProjectList.filter((p) => p.name !== currentProjectName)

  return (
    <Modal
      id="offlineCompareSelect"
      title="照合対象プロジェクト選択"
      width={480}
      footer={
        <>
          <button className="ss-dlg-btn" onClick={() => closeDialog('offlineCompareSelect')}>
            キャンセル
          </button>
          <button
            className="ss-dlg-btn primary"
            disabled={!selectedId}
            onClick={() => {
              incrementClickCount()
              const target = mockProjectList.find((p) => p.id === selectedId)
              if (target) setCompareTargetProject(target.name)
              closeDialog('offlineCompareSelect')
              openDialog('offlineCompareResult')
            }}
          >
            開く
          </button>
        </>
      }
    >
      <div className="ss-compare-select-row">
        <button className={`ss-dlg-btn ${mode === 'project' ? 'primary' : ''}`} onClick={() => setMode('project')}>
          プロジェクト
        </button>
        <button className={`ss-dlg-btn ${mode === 'file' ? 'primary' : ''}`} onClick={() => setMode('file')}>
          ファイル
        </button>
      </div>
      {mode === 'project' ? (
        <table className="ss-projlist-table">
          <thead>
            <tr>
              <th>プロジェクト名</th>
              <th>最終更新日時</th>
            </tr>
          </thead>
          <tbody>
            {selectableProjects.map((p) => (
              <tr key={p.id} className={selectedId === p.id ? 'selected' : ''} onClick={() => setSelectedId(p.id)}>
                <td>{p.name}</td>
                <td>{p.updatedAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="ss-dlg-hint">
          .smc2 / .csm2 / .smc / .csm ファイルを選択します（Webミラーの制約上、実ファイル選択の代わりに上のプロジェクト一覧からモック選択してください）。
        </div>
      )}
    </Modal>
  )
}
