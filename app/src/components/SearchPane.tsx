import { useAppStore } from '../state/useAppStore'
import { useDialogStore } from '../state/useDialogStore'
import { searchScopeChoices, searchTargetChoices } from '../data/mockSearchData'

// PANE-SEARCH: 検索／置換ウィンドウ
export function SearchPane() {
  const searchQuery = useAppStore((s) => s.searchQuery)
  const replaceQuery = useAppStore((s) => s.replaceQuery)
  const searchScope = useAppStore((s) => s.searchScope)
  const searchTarget = useAppStore((s) => s.searchTarget)
  const searchCondition = useAppStore((s) => s.searchCondition)
  const searchCaseSensitive = useAppStore((s) => s.searchCaseSensitive)
  const searchWholeWord = useAppStore((s) => s.searchWholeWord)
  const searchInvertContact = useAppStore((s) => s.searchInvertContact)
  const setSearchField = useAppStore((s) => s.setSearchField)
  const runSearchAll = useAppStore((s) => s.runSearchAll)
  const runReplaceAll = useAppStore((s) => s.runReplaceAll)
  const incrementClickCount = useAppStore((s) => s.incrementClickCount)
  const openDialog = useDialogStore((s) => s.openDialog)

  return (
    <div className="ss-search-pane">
      <div className="ss-search-row">
        <label>検索</label>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchField({ searchQuery: e.target.value })}
          placeholder="検索文字列（Ctrl+Spaceで変数名候補）"
        />
      </div>
      <div className="ss-search-row">
        <label>置換</label>
        <input
          type="text"
          value={replaceQuery}
          onChange={(e) => setSearchField({ replaceQuery: e.target.value })}
          placeholder="置換後の文字列"
        />
      </div>
      <div className="ss-search-row">
        <label>検索範囲</label>
        <select value={searchScope} onChange={(e) => setSearchField({ searchScope: e.target.value })}>
          {searchScopeChoices.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        {searchScope === '選択項目' && (
          <button
            className="ss-search-scope-btn"
            onClick={() => {
              incrementClickCount()
              openDialog('searchReplaceScope')
            }}
          >
            検索／置換範囲の選択
          </button>
        )}
      </div>
      <div className="ss-search-row">
        <label>検索対象</label>
        <select value={searchTarget} onChange={(e) => setSearchField({ searchTarget: e.target.value })}>
          {searchTargetChoices.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>
      <div className="ss-search-row">
        <label>条件</label>
        <select
          value={searchCondition}
          onChange={(e) => setSearchField({ searchCondition: e.target.value as 'default' | 'wildcard' })}
        >
          <option value="default">デフォルト</option>
          <option value="wildcard">ワイルドカード</option>
        </select>
      </div>
      <div className="ss-search-options">
        <label>
          <input
            type="checkbox"
            checked={searchCaseSensitive}
            onChange={(e) => setSearchField({ searchCaseSensitive: e.target.checked })}
          />{' '}
          大文字と小文字を区別
        </label>
        <label>
          <input
            type="checkbox"
            checked={searchWholeWord}
            onChange={(e) => setSearchField({ searchWholeWord: e.target.checked })}
          />{' '}
          完全に一致する単語だけ検索
        </label>
        <label>
          <input
            type="checkbox"
            checked={searchInvertContact}
            onChange={(e) => setSearchField({ searchInvertContact: e.target.checked })}
          />{' '}
          接点を反転する
        </label>
      </div>
      <div className="ss-search-buttons">
        <button
          className="ss-dlg-btn"
          onClick={() => {
            incrementClickCount()
            runSearchAll()
          }}
        >
          次を検索
        </button>
        <button
          className="ss-dlg-btn"
          onClick={() => {
            incrementClickCount()
            runSearchAll()
          }}
        >
          すべて検索
        </button>
        <button
          className="ss-dlg-btn"
          disabled={!replaceQuery}
          onClick={() => {
            incrementClickCount()
            runReplaceAll()
          }}
        >
          置換
        </button>
        <button
          className="ss-dlg-btn primary"
          disabled={!replaceQuery}
          onClick={() => {
            incrementClickCount()
            runReplaceAll()
          }}
        >
          すべて置換
        </button>
      </div>
      <div className="ss-dlg-hint">
        検索対象＝変数名で置換すると、変数テーブル内の変数名のみが置換されます（プログラム上の使用箇所は別途「すべて」対象での置換が必要）。
      </div>
    </div>
  )
}
