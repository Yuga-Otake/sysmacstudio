import { useEffect, useRef, useState } from 'react'
import { useAppStore, type BottomTabKind } from '../state/useAppStore'
import {
  mockBuildResults,
  mockGlobalVars,
  mockPlaybackChangePoints,
  programmingTree,
  type GlobalVar,
  type TreeNode,
} from '../data/mockProject'
import { useIdea } from '../ideas/useIdeaStore'
import { SoftPlcPanel } from '../ideas/SoftPlcPanel'
import { PanelHeader } from './PanelHeader'
import { SearchPane } from './SearchPane'
import { SearchResultPane } from './SearchResultPane'

// ビルド結果の「発生箇所」文字列（例: "FB_AlarmMonitor (ST) : 行12"）からプログラム名を取り出し、
// プログラミングツリーを探索して対応するTreeNodeを見つける（エラー行ダブルクリックでの該当箇所ジャンプ用）。
function findNodeByLabel(node: TreeNode, label: string): TreeNode | null {
  if (node.label === label) return node
  for (const c of node.children ?? []) {
    const found = findNodeByLabel(c, label)
    if (found) return found
  }
  return null
}

const bottomTabTitles: Record<BottomTabKind, string> = {
  output: 'アウトプットウィンドウ',
  build: 'ビルドウィンドウ',
  watch: 'ウォッチウィンドウ',
  softplc: 'SoftPLC',
  search: '検索／置換ウィンドウ',
  searchresult: '検索／置換結果ウィンドウ',
}

function OutputTab() {
  const lastBuildRan = useAppStore((s) => s.lastBuildRan)
  const isBuilding = useAppStore((s) => s.isBuilding)
  return (
    <div className="ss-output-log">
      {isBuilding && <div>ビルドを開始します...</div>}
      {lastBuildRan && !isBuilding && (
        <>
          <div>ビルドを開始します...</div>
          <div>プログラムチェック中: MainTask_Program</div>
          <div>プログラムチェック中: ConveyorControl</div>
          <div>プログラムチェック中: FB_AlarmMonitor</div>
          <div className="ss-output-error">エラー 2件、ワーニング 2件が見つかりました。</div>
          <div>ビルドが終了しました。</div>
        </>
      )}
      {!lastBuildRan && !isBuilding && <div className="ss-output-muted">（出力はありません）</div>}
    </div>
  )
}

// 発生箇所文字列からプログラム名部分を取り出す（例: "FB_AlarmMonitor (ST) : 行12" -> "FB_AlarmMonitor"）
function programNameOf(location: string): string {
  const m = location.match(/^([^\s(]+)/)
  return m ? m[1] : location
}

function BuildTab() {
  const isBuilding = useAppStore((s) => s.isBuilding)
  const lastBuildRan = useAppStore((s) => s.lastBuildRan)
  const openTab = useAppStore((s) => s.openTab)
  const incrementClickCount = useAppStore((s) => s.incrementClickCount)

  const errorCount = lastBuildRan ? mockBuildResults.filter((r) => r.severity === 'error').length : 0
  const warningCount = lastBuildRan ? mockBuildResults.filter((r) => r.severity === 'warning').length : 0

  const jumpToLocation = (location: string) => {
    const programName = programNameOf(location)
    const node = findNodeByLabel(programmingTree, programName)
    if (node) {
      incrementClickCount()
      openTab(node)
    }
  }

  return (
    <div className="ss-build-tab">
      <div className="ss-build-badgebar">
        <span className="ss-build-badge ss-build-badge-error">🔴 {errorCount} エラー</span>
        <span className="ss-build-badge ss-build-badge-warning">⚠ {warningCount} ワーニング</span>
      </div>
      <div className="ss-build-grid-wrap">
        <table className="ss-build-grid">
          <thead>
            <tr>
              <th style={{ width: 28 }} />
              <th>概要</th>
              <th style={{ width: 160 }}>プログラム</th>
              <th style={{ width: 160 }}>発生箇所</th>
            </tr>
          </thead>
          <tbody>
            {isBuilding && (
              <tr>
                <td colSpan={4} className="ss-output-muted">ビルド中...</td>
              </tr>
            )}
            {!isBuilding && lastBuildRan && mockBuildResults.map((row) => (
              <tr
                key={row.id}
                onDoubleClick={() => jumpToLocation(row.location)}
                title="ダブルクリックでエディットウィンドウの該当箇所を表示"
                style={{ cursor: 'pointer' }}
              >
                <td>
                  <span className={row.severity === 'error' ? 'ss-severity-error' : 'ss-severity-warning'}>
                    {row.severity === 'error' ? '✕' : '⚠'}
                  </span>
                </td>
                <td>{row.message}</td>
                <td>{programNameOf(row.location)}</td>
                <td>{row.location}</td>
              </tr>
            ))}
            {!isBuilding && !lastBuildRan && (
              <tr>
                <td colSpan={4} className="ss-output-muted">（ビルド結果はありません。プロジェクト→ビルド を実行してください）</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

interface WatchRow {
  id: string
  device: string
  name: string
  varDef?: GlobalVar
  displayFormat: string
  overrideValue: string
  forced: boolean
}

interface WatchContextMenuState {
  rowId: string
  x: number
  y: number
}

function initialValueFor(v: GlobalVar | undefined): string {
  if (!v) return ''
  if (v.dataType === 'BOOL') return 'FALSE'
  if (v.dataType === 'REAL' || v.dataType === 'LREAL') return '0.0'
  return '0'
}

function stepValue(v: GlobalVar | undefined, current: string): string {
  if (!v) return current
  if (v.dataType === 'BOOL') return current === 'TRUE' ? 'FALSE' : 'TRUE'
  if (v.dataType === 'REAL' || v.dataType === 'LREAL') {
    const n = parseFloat(current) || 0
    return (n + 0.1).toFixed(1)
  }
  const n = parseInt(current, 10) || 0
  return String(n + 1)
}

// 値をdisplayFormatに応じて変換する（10進/16進/2進）。BOOL/文字列はそのまま表示。
function formatValue(raw: string, varDef: GlobalVar | undefined, format: string): string {
  if (!varDef) return raw
  if (varDef.dataType === 'BOOL') return raw
  const n = Math.trunc(parseFloat(raw) || 0)
  if (format === '16進') return '0x' + (n < 0 ? (n >>> 0).toString(16) : n.toString(16)).toUpperCase()
  if (format === '2進') return (n < 0 ? (n >>> 0) : n).toString(2)
  return raw
}

function WatchTab() {
  const simState = useAppStore((s) => s.simState)
  const playbackMode = useAppStore((s) => s.playbackMode)
  const playbackTimeSec = useAppStore((s) => s.playbackTimeSec)
  const incrementClickCount = useAppStore((s) => s.incrementClickCount)
  const [tableFormat, setTableFormat] = useState(false)
  const [rows, setRows] = useState<WatchRow[]>(() =>
    mockGlobalVars.slice(0, 3).map((v) => ({
      id: v.name,
      device: 'NX102_Line3',
      name: v.name,
      varDef: v,
      displayFormat: '10進',
      overrideValue: '',
      forced: false,
    })),
  )
  const [liveValues, setLiveValues] = useState<Record<string, string>>(() => {
    const init: Record<string, string> = {}
    mockGlobalVars.slice(0, 3).forEach((v) => {
      init[v.name] = initialValueFor(v)
    })
    return init
  })
  const [newName, setNewName] = useState('')
  const [ctxMenu, setCtxMenu] = useState<WatchContextMenuState | null>(null)
  const tickRef = useRef(0)

  useEffect(() => {
    if (simState !== 'running') return
    const interval = setInterval(() => {
      tickRef.current += 1
      setLiveValues((prev) => {
        const next = { ...prev }
        rows.forEach((r) => {
          if (!r.varDef || r.forced) return // 強制値リフレッシュ中は自動更新しない
          // BOOLは3秒ごとに反転、数値は毎tickカウントアップ（点滅/カウントアップの擬似表現）
          if (r.varDef.dataType === 'BOOL') {
            if (tickRef.current % 3 === 0) next[r.id] = stepValue(r.varDef, prev[r.id])
          } else {
            next[r.id] = stepValue(r.varDef, prev[r.id])
          }
        })
        return next
      })
    }, 1000)
    return () => clearInterval(interval)
  }, [simState, rows])

  // UC-P08: プレイバック中はウォッチ値がシーク位置に応じて変わる（バッチ2積み残し対応）。
  // mockPlaybackChangePointsに定義された変数のみ、シーク位置以前の最新の変化点の値を反映する。
  useEffect(() => {
    if (!playbackMode) return
    setLiveValues((prev) => {
      const next = { ...prev }
      rows.forEach((r) => {
        if (!r.varDef || r.forced) return
        const points = mockPlaybackChangePoints
          .filter((cp) => cp.varName === r.name)
          .sort((a, b) => a.timeSec - b.timeSec)
        if (points.length === 0) return
        const passed = points.filter((cp) => cp.timeSec <= playbackTimeSec)
        const value = passed.length > 0 ? passed[passed.length - 1].toValue : points[0].fromValue
        next[r.id] = value
      })
      return next
    })
  }, [playbackMode, playbackTimeSec, rows])

  const addRow = () => {
    const trimmed = newName.trim()
    if (!trimmed) return
    const varDef = mockGlobalVars.find((v) => v.name === trimmed)
    const id = `${trimmed}-${Date.now()}`
    setRows((prev) => [...prev, { id, device: 'NX102_Line3', name: trimmed, varDef, displayFormat: '10進', overrideValue: '', forced: false }])
    setLiveValues((prev) => ({ ...prev, [id]: initialValueFor(varDef) }))
    setNewName('')
  }

  const removeRow = (id: string) => {
    setRows((prev) => prev.filter((r) => r.id !== id))
  }

  const ctxRow = ctxMenu ? rows.find((r) => r.id === ctxMenu.rowId) : null

  const setValue = (id: string, value: string) => {
    incrementClickCount()
    setLiveValues((prev) => ({ ...prev, [id]: value }))
    setCtxMenu(null)
  }
  const forceRefresh = (id: string, value: string) => {
    incrementClickCount()
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, forced: true } : r)))
    setLiveValues((prev) => ({ ...prev, [id]: value }))
    setCtxMenu(null)
  }
  const clearForce = (id: string) => {
    incrementClickCount()
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, forced: false } : r)))
    setCtxMenu(null)
  }

  return (
    <div className="ss-build-grid-wrap" onClick={() => setCtxMenu(null)}>
      <div className="ss-vartable-toolbar" style={{ padding: '2px 4px' }}>
        <button onClick={() => setTableFormat((v) => !v)}>
          {tableFormat ? '通常表示に切替' : 'テーブル形式に切替'}
        </button>
        <span className="ss-output-muted" style={{ marginLeft: 8, fontSize: 10 }}>
          行を右クリック: セット／リセット／強制値リフレッシュ
        </span>
        {playbackMode && (
          <span className="ss-output-muted" style={{ marginLeft: 8, fontSize: 10 }}>
            プレイバック再生中: シーク位置に応じてモニタ値を更新中
          </span>
        )}
      </div>
      <table className={`ss-build-grid ss-watch-grid ${tableFormat ? 'ss-watch-grid-table' : ''}`}>
        <thead>
          <tr>
            <th>デバイス名</th>
            <th>名称</th>
            <th>モニタ値</th>
            <th>変更</th>
            <th>コメント</th>
            <th>データ型</th>
            <th>割付先</th>
            <th>表示形式</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr
              key={r.id}
              onContextMenu={(e) => {
                if (!r.varDef) return
                e.preventDefault()
                setCtxMenu({ rowId: r.id, x: e.clientX, y: e.clientY })
              }}
            >
              <td>{r.device}</td>
              <td>{r.name}</td>
              <td className={`ss-watch-value ${simState === 'running' || playbackMode ? 'live' : ''} ${r.forced ? 'forced' : ''}`}>
                {r.varDef ? formatValue(liveValues[r.id], r.varDef, r.displayFormat) : <span className="ss-output-muted">（未定義）</span>}
                {r.forced && <span className="ss-watch-forced-badge" title="強制値リフレッシュ中">F</span>}
              </td>
              <td>
                <input
                  className="ss-cell-input"
                  value={r.overrideValue}
                  onChange={(e) =>
                    setRows((prev) => prev.map((row) => (row.id === r.id ? { ...row, overrideValue: e.target.value } : row)))
                  }
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && r.overrideValue !== '') {
                      setValue(r.id, r.overrideValue)
                    }
                  }}
                />
              </td>
              <td>{r.varDef?.comment ?? ''}</td>
              <td>{r.varDef?.dataType ?? ''}</td>
              <td>{r.varDef?.assignment ?? ''}</td>
              <td>
                <select
                  className="ss-cell-input"
                  value={r.displayFormat}
                  onChange={(e) =>
                    setRows((prev) => prev.map((row) => (row.id === r.id ? { ...row, displayFormat: e.target.value } : row)))
                  }
                >
                  <option>10進</option>
                  <option>16進</option>
                  <option>2進</option>
                </select>
              </td>
              <td>
                <button className="ss-iomap-btn" onClick={() => removeRow(r.id)}>削除</button>
              </td>
            </tr>
          ))}
          <tr className="ss-vartable-newrow">
            <td colSpan={2}>
              <input
                className="ss-cell-input"
                placeholder="変数名を入力してEnter"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') addRow()
                }}
              />
            </td>
            <td colSpan={7} className="ss-output-muted">
              最下行に変数名を入力して登録（ラダー/ST/変数テーブルからのドラッグ＆ドロップ相当）
            </td>
          </tr>
        </tbody>
      </table>
      {ctxMenu && ctxRow?.varDef && (
        <>
          <div className="ss-ctxmenu-backdrop" onClick={() => setCtxMenu(null)} onContextMenu={(e) => e.preventDefault()} />
          <div className="ss-ctxmenu" style={{ left: ctxMenu.x, top: ctxMenu.y }} onClick={(e) => e.stopPropagation()}>
            {ctxRow.varDef.dataType === 'BOOL' ? (
              <>
                <div className="ss-ctxmenu-item" onClick={() => setValue(ctxRow.id, 'TRUE')}>セット</div>
                <div className="ss-ctxmenu-item" onClick={() => setValue(ctxRow.id, 'FALSE')}>リセット</div>
              </>
            ) : (
              <div className="ss-ctxmenu-item" onClick={() => setValue(ctxRow.id, ctxRow.overrideValue || liveValues[ctxRow.id])}>セット</div>
            )}
            <div className="ss-ctxmenu-item" onClick={() => forceRefresh(ctxRow.id, ctxRow.varDef!.dataType === 'BOOL' ? 'TRUE' : liveValues[ctxRow.id])}>
              強制値リフレッシュ（TRUE/現在値で固定）
            </div>
            <div className={`ss-ctxmenu-item ${!ctxRow.forced ? 'disabled' : ''}`} onClick={() => clearForce(ctxRow.id)}>
              強制値リフレッシュ解除
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export function BottomPane() {
  const activeBottomTab = useAppStore((s) => s.activeBottomTab)
  const setActiveBottomTab = useAppStore((s) => s.setActiveBottomTab)
  const softplcIdeaOn = useIdea('softplc-runtime')

  useEffect(() => {
    if (!softplcIdeaOn && activeBottomTab === 'softplc') {
      setActiveBottomTab('output')
    }
  }, [softplcIdeaOn, activeBottomTab, setActiveBottomTab])

  return (
    <div className="ss-bottom-pane">
      <PanelHeader title={bottomTabTitles[activeBottomTab]} />
      <div className="ss-bottom-tabbar">
        <button
          className={`ss-bottom-tab ${activeBottomTab === 'output' ? 'active' : ''}`}
          onClick={() => setActiveBottomTab('output')}
        >
          アウトプットウィンドウ
        </button>
        <button
          className={`ss-bottom-tab ${activeBottomTab === 'build' ? 'active' : ''}`}
          onClick={() => setActiveBottomTab('build')}
        >
          ビルドウィンドウ
        </button>
        <button
          className={`ss-bottom-tab ${activeBottomTab === 'watch' ? 'active' : ''}`}
          onClick={() => setActiveBottomTab('watch')}
        >
          ウォッチ
        </button>
        <button
          className={`ss-bottom-tab ${activeBottomTab === 'search' ? 'active' : ''}`}
          onClick={() => setActiveBottomTab('search')}
        >
          検索／置換
        </button>
        <button
          className={`ss-bottom-tab ${activeBottomTab === 'searchresult' ? 'active' : ''}`}
          onClick={() => setActiveBottomTab('searchresult')}
        >
          検索／置換結果
        </button>
        {softplcIdeaOn && (
          <button
            className={`ss-bottom-tab ${activeBottomTab === 'softplc' ? 'active' : ''}`}
            onClick={() => setActiveBottomTab('softplc')}
          >
            SoftPLC
          </button>
        )}
      </div>
      <div className="ss-bottom-content">
        {activeBottomTab === 'output' && <OutputTab />}
        {activeBottomTab === 'build' && <BuildTab />}
        {activeBottomTab === 'watch' && <WatchTab />}
        {activeBottomTab === 'search' && <SearchPane />}
        {activeBottomTab === 'searchresult' && <SearchResultPane />}
        {activeBottomTab === 'softplc' && softplcIdeaOn && <SoftPlcPanel />}
      </div>
    </div>
  )
}
