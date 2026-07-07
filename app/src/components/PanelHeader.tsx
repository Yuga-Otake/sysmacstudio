// 各ペインの見出し（マルチビューエクスプローラ／ツールボックス／下部ペイン等）の共通タイトルバー。
// 実機スクリーンショットの仕様: 背景#35353A、右側にドット模様のテクスチャ、右端に ▼ とピン(📌)の小ボタン。
// ボタンは見た目のみ（クリックしても動作なし）。
export function PanelHeader({ title }: { title: string }) {
  return (
    <div className="ss-panel-header">
      <span className="ss-panel-header-title">{title}</span>
      <span className="ss-panel-header-dots" aria-hidden />
      <span className="ss-panel-header-buttons">
        <button className="ss-panel-header-btn" title="オプション" tabIndex={-1}>
          ▼
        </button>
        <button className="ss-panel-header-btn" title="固定" tabIndex={-1}>
          📌
        </button>
      </span>
    </div>
  )
}
