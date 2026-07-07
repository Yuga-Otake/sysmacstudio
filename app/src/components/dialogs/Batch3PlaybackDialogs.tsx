import { useState } from 'react'
import { Modal } from './Modal'
import { GenericFormDialog } from './GenericFormDialog'
import { FileSelectDialog } from './FileSelectDialog'
import { useDialogStore } from '../../state/useDialogStore'
import { useAppStore } from '../../state/useAppStore'
import { mockGlobalVars } from '../../data/mockProject'

// 指示書07-3a: オートメーションプレイバック（Pドメイン）の設定・データ管理系ダイアログ群。
// UC-P01〜P12準拠。DLG-P-06/SCR-P-01（プレイバック操作/データ検索）はバッチ2で実装済み（PlaybackPanel.tsx）。

// DLG-P-01: オートメーションプレイバック設定画面。UC-P01/P02/P04準拠。
export function PlaybackSettingsDialog() {
  const closeDialog = useDialogStore((s) => s.closeDialog)
  const openDialog = useDialogStore((s) => s.openDialog)
  const [enabled, setEnabled] = useState(false)
  return (
    <Modal
      id="playbackSettings"
      title="オートメーションプレイバック設定"
      width={480}
      footer={
        <>
          <button className="ss-dlg-btn" onClick={() => closeDialog('playbackSettings')}>キャンセル</button>
          <button className="ss-dlg-btn primary" onClick={() => closeDialog('playbackSettings')}>OK</button>
        </>
      }
    >
      <div className="ss-dlg-check-row">
        <input type="checkbox" id="pbset-enable" checked={enabled} onChange={(e) => setEnabled(e.target.checked)} />
        <label htmlFor="pbset-enable" style={{ width: 'auto' }}>オートメーションプレイバック機能を使用する</label>
      </div>
      {enabled && (
        <>
          <div className="ss-dlg-row">
            <label></label>
            <button className="ss-dlg-btn" onClick={() => openDialog('playbackCollectSettings', { slot: 1 })}>収集設定1</button>
            <button className="ss-dlg-btn" onClick={() => openDialog('playbackCollectSettings', { slot: 2 })}>収集設定2</button>
          </div>
          <div className="ss-dlg-hint">収集設定は最大2つまで登録できます（変数ログ・動画等の収集条件をそれぞれ設定）。</div>
        </>
      )}
      {!enabled && <div className="ss-output-muted">機能を使用するにチェックすると収集設定を編集できます。</div>}
    </Modal>
  )
}

// DLG-P-02: 収集設定画面。UC-P02/P03/P12準拠。
export function PlaybackCollectSettingsDialog({ slot }: { slot?: number }) {
  const closeDialog = useDialogStore((s) => s.closeDialog)
  const openDialog = useDialogStore((s) => s.openDialog)
  const [trigger, setTrigger] = useState('常時')
  return (
    <Modal
      id="playbackCollectSettings"
      title={`収集設定${slot ?? 1}`}
      width={480}
      footer={
        <>
          <button className="ss-dlg-btn" onClick={() => closeDialog('playbackCollectSettings')}>キャンセル</button>
          <button className="ss-dlg-btn primary" onClick={() => closeDialog('playbackCollectSettings')}>OK</button>
        </>
      }
    >
      <div className="ss-dlg-row">
        <label>収集トリガ</label>
        <select value={trigger} onChange={(e) => setTrigger(e.target.value)}>
          <option>常時</option>
          <option>変数条件成立時</option>
        </select>
      </div>
      <div className="ss-dlg-row">
        <label></label>
        <button className="ss-dlg-btn" onClick={() => openDialog('playbackCollectVarSelect')}>収集対象の変数選択</button>
      </div>
      <div className="ss-dlg-row">
        <label></label>
        <button className="ss-dlg-btn" onClick={() => openDialog('playbackVarLogOutputSettings')}>変数ログ出力設定 ［+］</button>
      </div>
    </Modal>
  )
}

// DLG-P-03: 収集対象の変数選択ダイアログボックス。UC-P02/P12準拠。
export function PlaybackCollectVarSelectDialog() {
  const closeDialog = useDialogStore((s) => s.closeDialog)
  const [checked, setChecked] = useState<Set<string>>(new Set(mockGlobalVars.slice(0, 2).map((v) => v.name)))
  const toggle = (name: string) => {
    setChecked((prev) => {
      const next = new Set(prev)
      if (next.has(name)) next.delete(name)
      else next.add(name)
      return next
    })
  }
  return (
    <Modal
      id="playbackCollectVarSelect"
      title="収集対象の変数選択"
      width={420}
      footer={
        <>
          <button className="ss-dlg-btn" onClick={() => closeDialog('playbackCollectVarSelect')}>キャンセル</button>
          <button className="ss-dlg-btn primary" onClick={() => closeDialog('playbackCollectVarSelect')}>OK</button>
        </>
      }
    >
      {mockGlobalVars.map((v) => (
        <div key={v.name} className="ss-dlg-check-row">
          <input type="checkbox" id={`pbvar-${v.name}`} checked={checked.has(v.name)} onChange={() => toggle(v.name)} />
          <label htmlFor={`pbvar-${v.name}`} style={{ width: 'auto' }}>{v.name}（{v.dataType}）</label>
        </div>
      ))}
    </Modal>
  )
}

// DLG-P-04: 変数ログ出力設定画面。UC-P03準拠。
export function PlaybackVarLogOutputSettingsDialog() {
  return (
    <GenericFormDialog
      id="playbackVarLogOutputSettings"
      title="変数ログ出力設定"
      width={440}
      fields={[
        { key: 'samplingPeriod', label: 'サンプリング周期［ms］', type: 'number', defaultValue: 100, min: 1 },
        { key: 'maxFileSize', label: '最大ファイルサイズ［MB］', type: 'number', defaultValue: 10, min: 1 },
        { key: 'overwrite', label: '容量超過時に古いログを上書きする', type: 'checkbox', defaultValue: true },
      ]}
    />
  )
}

// DLG-P-05: SDメモリカードダイアログボックス（変数ログ取得用）。UC-P05準拠。
export function PlaybackSdCardDialog() {
  const closeDialog = useDialogStore((s) => s.closeDialog)
  const [fetching, setFetching] = useState(false)
  const [done, setDone] = useState(false)
  const run = () => {
    setFetching(true)
    setTimeout(() => {
      setFetching(false)
      setDone(true)
    }, 700)
  }
  return (
    <Modal
      id="playbackSdCard"
      title="SDメモリカード（変数ログ取得）"
      width={440}
      footer={
        <>
          <button className="ss-dlg-btn" onClick={() => closeDialog('playbackSdCard')}>閉じる</button>
          <button className="ss-dlg-btn primary" disabled={fetching} onClick={run}>コントローラから変数ログを取得</button>
        </>
      }
    >
      <table className="ss-vartable">
        <thead><tr><th>ファイル名</th><th>サイズ</th></tr></thead>
        <tbody>
          <tr><td>VarLog_20260705_183000.vlg</td><td>4.8MB</td></tr>
          <tr><td>VarLog_20260704_091500.vlg</td><td>3.2MB</td></tr>
        </tbody>
      </table>
      {fetching && <div className="ss-sync-status-msg">変数ログを取得中...</div>}
      {done && !fetching && <div className="ss-sync-status-msg">変数ログの取得が完了しました。</div>}
    </Modal>
  )
}

// DLG-P-08: バックアップファイルのインポート用フォルダ選択ダイアログ（OS標準相当）。UC-P07準拠。
// (推測) バックアップファイルが存在しない/破損している場合のエラー文言は一次資料未確認のため汎用文言で代替する。
export function PlaybackBackupImportFolderDialog() {
  const closeDialog = useDialogStore((s) => s.closeDialog)
  const setPlaybackVarLogPath = useAppStore((s) => s.setPlaybackVarLogPath)
  const [selected, setSelected] = useState<string | null>(null)
  const [error, setError] = useState(false)
  const folders = ['BackupFolder_20260701', 'BackupFolder_20260615（破損）']
  return (
    <Modal
      id="playbackBackupImportFolder"
      title="バックアップファイルのインポート用フォルダ選択"
      width={440}
      footer={
        <>
          <button className="ss-dlg-btn" onClick={() => closeDialog('playbackBackupImportFolder')}>キャンセル</button>
          <button
            className="ss-dlg-btn primary"
            disabled={!selected}
            onClick={() => {
              if (selected?.includes('破損')) {
                setError(true)
                return
              }
              setPlaybackVarLogPath(selected ?? '')
              closeDialog('playbackBackupImportFolder')
            }}
          >
            インポート
          </button>
        </>
      }
    >
      {folders.map((f) => (
        <div key={f} className={`ss-filelist-row ${selected === f ? 'selected' : ''}`} onClick={() => { setSelected(f); setError(false) }}>
          📁 {f}
        </div>
      ))}
      {error && <div className="ss-sync-status-msg" style={{ color: 'var(--ss-error)' }}>選択したフォルダのバックアップファイルが存在しない、または破損しています。別のフォルダを選択してください。</div>}
    </Modal>
  )
}

// DLG-P-11: 動画設定ダイアログボックス。UC-P06/P10/P11準拠。
export function PlaybackVideoSettingsDialog() {
  return (
    <GenericFormDialog
      id="playbackVideoSettings"
      title="動画設定"
      width={440}
      fields={[
        { key: 'videoPath', label: '動画ファイルパス', type: 'readonly', defaultValue: '（未選択）' },
        { key: 'offsetSec', label: '変数ログとの時刻オフセット［秒］', type: 'number', defaultValue: 0 },
      ]}
      hint="Webミラーの制約上、実ファイル選択は行わずオフセット設定のみ編集できます。"
    />
  )
}

// DLG-P-09: 変数選択ダイアログボックス（プレイバックチャート用）。UC-P10準拠。
export function PlaybackVarSelectChartDialog() {
  const closeDialog = useDialogStore((s) => s.closeDialog)
  const [checked, setChecked] = useState<Set<string>>(new Set([mockGlobalVars[0]?.name]))
  const toggle = (name: string) => {
    setChecked((prev) => {
      const next = new Set(prev)
      if (next.has(name)) next.delete(name)
      else next.add(name)
      return next
    })
  }
  return (
    <Modal
      id="playbackVarSelectChart"
      title="変数選択（プレイバックチャート）"
      width={420}
      footer={
        <>
          <button className="ss-dlg-btn" onClick={() => closeDialog('playbackVarSelectChart')}>キャンセル</button>
          <button className="ss-dlg-btn primary" onClick={() => closeDialog('playbackVarSelectChart')}>OK</button>
        </>
      }
    >
      {mockGlobalVars.map((v) => (
        <div key={v.name} className="ss-dlg-check-row">
          <input type="checkbox" id={`pbchart-${v.name}`} checked={checked.has(v.name)} onChange={() => toggle(v.name)} />
          <label htmlFor={`pbchart-${v.name}`} style={{ width: 'auto' }}>{v.name}</label>
        </div>
      ))}
    </Modal>
  )
}

// DLG-P-10: 比較先データを開くダイアログボックス。UC-P10準拠。
export function PlaybackCompareDataOpenDialog() {
  return (
    <FileSelectDialog
      id="playbackCompareDataOpen"
      title="比較先データを開く"
      mode="import"
      filterLabel="変数ログファイル (*.vlg)"
    />
  )
}

// DLG-P-12: オートメーションプレイバック動作モニタ画面。UC-P12準拠。
export function PlaybackMonitorDialog() {
  const closeDialog = useDialogStore((s) => s.closeDialog)
  const playbackMode = useAppStore((s) => s.playbackMode)
  return (
    <Modal
      id="playbackMonitor"
      title="オートメーションプレイバック動作モニタ"
      width={440}
      footer={<button className="ss-dlg-btn primary" onClick={() => closeDialog('playbackMonitor')}>閉じる</button>}
    >
      <div className="ss-dlg-row"><label>収集状態</label><span>{playbackMode ? '再生中' : '停止中（収集は未実行）'}</span></div>
      <div className="ss-dlg-row"><label>収集設定1</label><span>使用しない</span></div>
      <div className="ss-dlg-row"><label>収集設定2</label><span>使用しない</span></div>
      <div className="ss-dlg-row"><label>SDメモリカード空き容量</label><span>3.6GB / 4.0GB</span></div>
    </Modal>
  )
}

// DLG-P-13: メモリ使用状況画面（共通）。UC-P12準拠。
export function MemoryUsageDialog() {
  const closeDialog = useDialogStore((s) => s.closeDialog)
  const rows = [
    { area: 'プログラムメモリ', used: '1.2MB', total: '20MB' },
    { area: '変数メモリ', used: '3.4MB', total: '8MB' },
    { area: 'モーション制御メモリ', used: '0.3MB', total: '2MB' },
  ]
  return (
    <Modal
      id="memoryUsage"
      title="メモリ使用状況"
      width={420}
      footer={<button className="ss-dlg-btn primary" onClick={() => closeDialog('memoryUsage')}>閉じる</button>}
    >
      <table className="ss-vartable">
        <thead><tr><th>メモリ領域</th><th>使用量</th><th>全体</th></tr></thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.area}><td>{r.area}</td><td>{r.used}</td><td>{r.total}</td></tr>
          ))}
        </tbody>
      </table>
    </Modal>
  )
}

// DLG-OPTION: オプションダイアログボックス（共通）。UC-P12参照。
export function OptionsDialog() {
  const closeDialog = useDialogStore((s) => s.closeDialog)
  return (
    <Modal
      id="optionsDlg"
      title="オプション"
      width={480}
      footer={
        <>
          <button className="ss-dlg-btn" onClick={() => closeDialog('optionsDlg')}>キャンセル</button>
          <button className="ss-dlg-btn primary" onClick={() => closeDialog('optionsDlg')}>OK</button>
        </>
      }
    >
      <div className="ss-dlg-check-row">
        <input type="checkbox" id="opt-autosave" defaultChecked />
        <label htmlFor="opt-autosave" style={{ width: 'auto' }}>自動保存を有効にする</label>
      </div>
      <div className="ss-dlg-check-row">
        <input type="checkbox" id="opt-confirmclose" defaultChecked />
        <label htmlFor="opt-confirmclose" style={{ width: 'auto' }}>終了時に確認する</label>
      </div>
      <div className="ss-dlg-row">
        <label>表示言語</label>
        <select defaultValue="ja">
          <option value="ja">日本語</option>
          <option value="en">English</option>
        </select>
      </div>
    </Modal>
  )
}
