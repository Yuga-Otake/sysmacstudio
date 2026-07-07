import { useAppStore, mockProjectList } from '../state/useAppStore'
import { useDialogStore } from '../state/useDialogStore'

// SCR-START: スタートページ。Sysmac Studio起動直後に表示される画面。
export function StartPage() {
  const openDialog = useDialogStore((s) => s.openDialog)
  const openProjectByName = useAppStore((s) => s.openProjectByName)
  const incrementClickCount = useAppStore((s) => s.incrementClickCount)

  return (
    <div className="ss-start-page">
      <div className="ss-start-logo">Sysmac Studio（ミラー）</div>
      <div className="ss-start-sub">Version 1 相当 — UXレビュー用ミラーアプリ</div>
      <div className="ss-start-panel">
        <div className="ss-start-actions">
          <button
            className="ss-start-action-btn"
            onClick={() => {
              incrementClickCount()
              openDialog('newproj')
            }}
          >
            <span className="ss-start-action-glyph">🗋</span>
            <div>
              <div>新規プロジェクト</div>
              <div className="ss-dlg-hint">新しいプロジェクトファイルを作成します</div>
            </div>
          </button>
          <button
            className="ss-start-action-btn"
            onClick={() => {
              incrementClickCount()
              openDialog('projlist')
            }}
          >
            <span className="ss-start-action-glyph">📂</span>
            <div>
              <div>プロジェクトを開く</div>
              <div className="ss-dlg-hint">既存のプロジェクトファイルの一覧を表示します</div>
            </div>
          </button>
          <button
            className="ss-start-action-btn"
            onClick={() => {
              incrementClickCount()
              openDialog('projlist')
            }}
            title="DLG-B-01からインポート/エクスポートも操作可能"
          >
            <span className="ss-start-action-glyph">🖧</span>
            <div>
              <div>デバイスに接続</div>
              <div className="ss-dlg-hint">プロジェクトを開かずにコントローラへオンライン接続（簡易表示のみ）</div>
            </div>
          </button>
        </div>
        <div className="ss-start-recent">
          <div className="ss-start-recent-title">最近使ったプロジェクト</div>
          {mockProjectList.map((p) => (
            <div
              key={p.id}
              className="ss-start-recent-item"
              onClick={() => {
                incrementClickCount()
                openProjectByName(p.name)
              }}
            >
              <span className="ss-start-recent-name">{p.name}</span>
              <span className="ss-start-recent-date">{p.updatedAt}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="ss-start-footer-note">
        ［新規プロジェクト］→プロジェクトのプロパティ画面／［プロジェクトを開く］→プロジェクト一覧画面
      </div>
    </div>
  )
}
