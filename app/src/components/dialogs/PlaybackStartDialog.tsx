import { useState } from 'react'
import { Modal } from './Modal'
import { useDialogStore } from '../../state/useDialogStore'
import { useAppStore } from '../../state/useAppStore'
import { mockPlaybackVarLog } from '../../data/mockProject'

// DLG-P-07: プレイバックを開始するダイアログボックス。UC-P06手順2〜6準拠。
// ファイル選択はブラウザのFile API/実ファイルI/Oを行わず、モックのファイル名選択で代替する。
export function PlaybackStartDialog() {
  const closeDialog = useDialogStore((s) => s.closeDialog)
  const openDialog = useDialogStore((s) => s.openDialog)
  const setPlaybackVarLogPath = useAppStore((s) => s.setPlaybackVarLogPath)
  const startPlayback = useAppStore((s) => s.startPlayback)
  const incrementClickCount = useAppStore((s) => s.incrementClickCount)

  const [path, setPath] = useState('')
  const [starting, setStarting] = useState(false)

  const pickFile = () => {
    incrementClickCount()
    setPath(mockPlaybackVarLog.fileName)
  }

  const handleStart = () => {
    incrementClickCount()
    setPlaybackVarLogPath(path)
    setStarting(true)
    setTimeout(() => {
      startPlayback()
      closeDialog('playbackStart')
    }, 500)
  }

  return (
    <Modal
      id="playbackStart"
      title="プレイバックを開始"
      width={520}
      footer={
        <>
          <button className="ss-dlg-btn" onClick={() => closeDialog('playbackStart')}>キャンセル</button>
          <button className="ss-dlg-btn primary" disabled={!path || starting} onClick={handleStart}>
            プレイバックを開始
          </button>
        </>
      }
    >
      <div className="ss-dlg-row">
        <label>現在のプロジェクトのハッシュコード</label>
        <span>{mockPlaybackVarLog.programHash}</span>
      </div>
      <div className="ss-dlg-row">
        <label>変数ログのファイルパス</label>
        <input className="ss-cell-input" value={path} readOnly placeholder="（未選択）" style={{ flex: 1 }} />
        <button className="ss-dlg-btn" onClick={pickFile}>…</button>
      </div>
      {path && (
        <div className="ss-dlg-row">
          <label>ファイル情報</label>
          <span>
            開始時刻 {mockPlaybackVarLog.startTime} ／ 収集時間 {mockPlaybackVarLog.durationSec}s ／ サイズ {mockPlaybackVarLog.sizeMb}MB
          </span>
        </div>
      )}
      <div className="ss-dlg-row">
        <label>動画のファイルパス（動画1）</label>
        <input className="ss-cell-input" value="" readOnly placeholder="（未選択・任意）" style={{ flex: 1 }} />
        <button
          className="ss-dlg-btn"
          onClick={() => {
            incrementClickCount()
            openDialog('playbackVideoSettings')
          }}
        >
          動画詳細設定
        </button>
      </div>
      {starting && <div className="ss-sync-status-msg">プレイバック開始中...</div>}
    </Modal>
  )
}
