import { useAppStore } from '../state/useAppStore'

// PANE-SEARCHRESULT: 検索／置換結果ウィンドウ
export function SearchResultPane() {
  const searchResults = useAppStore((s) => s.searchResults)

  return (
    <div className="ss-build-grid-wrap">
      <table className="ss-searchresult-table">
        <thead>
          <tr>
            <th style={{ width: 220 }}>検索対象</th>
            <th style={{ width: 120 }}>位置</th>
            <th>内容</th>
          </tr>
        </thead>
        <tbody>
          {searchResults.length === 0 && (
            <tr>
              <td colSpan={3} className="ss-output-muted">
                （結果はありません。検索／置換ウィンドウで「すべて検索」または「すべて置換」を実行してください）
              </td>
            </tr>
          )}
          {searchResults.map((r) => (
            <tr key={r.id}>
              <td>{r.source}</td>
              <td>{r.location}</td>
              <td>{r.text}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
