import { useState } from 'react'
import { Modal } from './Modal'
import { useAppStore } from '../../state/useAppStore'
import { useDialogStore } from '../../state/useDialogStore'

const categories: Record<string, Record<string, string[]>> = {
  'コントローラ': {
    NJ101: ['Ver.1.10', 'Ver.1.20'],
    NJ301: ['Ver.1.10', 'Ver.1.20'],
    NJ501: ['Ver.1.20', 'Ver.1.30', 'Ver.1.48'],
    NX102: ['Ver.1.30', 'Ver.1.40', 'Ver.1.50'],
    NX701: ['Ver.1.10', 'Ver.1.20'],
    NY532: ['Ver.2.10'],
  },
  '画像センサ': {
    'FH-L750': ['Ver.5.60'],
  },
}

// DLG-NEWPROJ: プロジェクトのプロパティ画面（新規作成/プロパティ編集を共通で扱う）
export function NewProjectDialog() {
  const createProject = useAppStore((s) => s.createProject)
  const incrementClickCount = useAppStore((s) => s.incrementClickCount)
  const closeDialog = useDialogStore((s) => s.closeDialog)

  const [projectName, setProjectName] = useState('')
  const [author, setAuthor] = useState('yugao')
  const [comment, setComment] = useState('')
  const [kind, setKind] = useState<'standard' | 'library' | 'iag'>('standard')
  const [category, setCategory] = useState<'コントローラ' | '画像センサ'>('コントローラ')
  const [device, setDevice] = useState('NX102')
  const [version, setVersion] = useState(categories['コントローラ']['NX102'][0])
  const [protect, setProtect] = useState(false)
  const [password, setPassword] = useState('')

  const deviceOptions = Object.keys(categories[category])
  const versionOptions = categories[category][device] ?? []

  const canCreate = projectName.trim().length > 0 && (!protect || password.length >= 8)

  return (
    <Modal
      id="newproj"
      title="プロジェクトのプロパティ"
      width={520}
      footer={
        <>
          <button
            className="ss-dlg-btn primary"
            disabled={!canCreate}
            onClick={() => {
              incrementClickCount()
              createProject(projectName.trim(), author, `${device} (${version})`)
              closeDialog('newproj')
            }}
          >
            作成
          </button>
        </>
      }
    >
      <div className="ss-dlg-row">
        <label>プロジェクト名</label>
        <input type="text" value={projectName} onChange={(e) => setProjectName(e.target.value)} placeholder="必須" />
      </div>
      <div className="ss-dlg-row">
        <label>作成者</label>
        <input type="text" value={author} onChange={(e) => setAuthor(e.target.value)} />
      </div>
      <div className="ss-dlg-row">
        <label>コメント</label>
        <input type="text" value={comment} onChange={(e) => setComment(e.target.value)} />
      </div>
      <div className="ss-dlg-row">
        <label>種類</label>
        <select value={kind} onChange={(e) => setKind(e.target.value as typeof kind)}>
          <option value="standard">スタンダードプロジェクト</option>
          <option value="library">ライブラリプロジェクト</option>
          <option value="iag">IAGプロジェクト</option>
        </select>
      </div>

      <div className="ss-dlg-section-title">デバイス選択</div>
      <div className="ss-dlg-row">
        <label>カテゴリ</label>
        <select
          value={category}
          onChange={(e) => {
            const c = e.target.value as typeof category
            setCategory(c)
            const firstDevice = Object.keys(categories[c])[0]
            setDevice(firstDevice)
            setVersion(categories[c][firstDevice][0])
          }}
        >
          <option value="コントローラ">コントローラ</option>
          <option value="画像センサ">画像センサ(FH/FHV)</option>
        </select>
      </div>
      <div className="ss-dlg-row">
        <label>デバイス</label>
        <select
          value={device}
          onChange={(e) => {
            const d = e.target.value
            setDevice(d)
            setVersion(categories[category][d][0])
          }}
        >
          {deviceOptions.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
      </div>
      <div className="ss-dlg-row">
        <label>バージョン</label>
        <select value={version} onChange={(e) => setVersion(e.target.value)}>
          {versionOptions.map((v) => (
            <option key={v} value={v}>
              {v}
            </option>
          ))}
        </select>
      </div>

      <div className="ss-dlg-section-title">パスワードプロテクト</div>
      <div className="ss-dlg-check-row">
        <input type="checkbox" checked={protect} onChange={(e) => setProtect(e.target.checked)} id="pw-protect" />
        <label htmlFor="pw-protect" style={{ width: 'auto' }}>
          プロジェクトファイルのパスワードプロテクトを有効にする
        </label>
      </div>
      {protect && (
        <div className="ss-dlg-row">
          <label>パスワード</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="半角英数字8〜32文字"
          />
        </div>
      )}
    </Modal>
  )
}
