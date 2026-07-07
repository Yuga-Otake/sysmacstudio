import { create } from 'zustand'
import type { EditorKind, TreeNode } from '../data/mockProject'
import { buildSearchIndex } from '../data/mockSearchData'
import { useDialogStore } from './useDialogStore'

export interface OpenTab {
  id: string
  label: string
  editor: EditorKind
  nodeId: string
}

// ジャーニーマップ（アイデア: journey-map）の特殊タブ用の固定ID。
// openTabsの通常タブとは別経路で管理し、activeTabIdにこの値が入っている間は
// EditPaneがJourneyMapコンポーネントを描画する。
export const JOURNEY_TAB_ID = 'journey-tab'

export type BottomTabKind = 'output' | 'build' | 'watch' | 'softplc' | 'search' | 'searchresult'

export type SimState = 'stopped' | 'running'

// SCR-START / SCR-MAIN のトップレベル画面切替
export type AppPhase = 'start' | 'main'

// オンライン系の接続状態。'offline' | 'online'(実機想定) | 'simulator'
export type ConnectionState = 'offline' | 'online' | 'simulator'

export type OperatingMode = 'PROGRAM' | 'RUN'

export interface CommSettings {
  connectionMethod: string
  remoteIp: string
  responseTimeout: number
  checkSerialId: boolean
  confirmForceRefresh: boolean
  lastTestResult: 'none' | 'ok' | 'ng'
}

export interface ProjectSummary {
  id: string
  name: string
  comment: string
  createdAt: string
  updatedAt: string
  author: string
}

export const mockProjectList: ProjectSummary[] = [
  {
    id: 'proj-line3',
    name: 'NX102_Line3_Control',
    comment: 'コンベアライン3号機制御プログラム',
    createdAt: '2025-11-02 09:14',
    updatedAt: '2026-07-01 17:32',
    author: 'yugao',
  },
  {
    id: 'proj-line1-backup',
    name: 'NX102_Line1_Backup',
    comment: 'ライン1バックアップ（旧バージョン）',
    createdAt: '2025-06-14 13:02',
    updatedAt: '2025-12-20 10:05',
    author: 'yugao',
  },
  {
    id: 'proj-test-rig',
    name: 'NJ501_TestRig',
    comment: '検証用テストリグ',
    createdAt: '2026-02-10 08:40',
    updatedAt: '2026-05-18 15:47',
    author: 'k.tanaka',
  },
]

export interface PaneVisibility {
  multiviewExplorer: boolean
  toolbox: boolean
  bottomPane: boolean
  controllerStatus: boolean
  statusBar: boolean
  toolbar: boolean
  menuBar: boolean
}

interface AppState {
  // 画面フェーズ（スタートページ/メイン）
  appPhase: AppPhase
  goToStart: () => void
  goToMain: () => void

  // プロジェクト情報
  currentProjectName: string | null
  createProject: (name: string, author: string, deviceLabel: string) => void
  openProjectByName: (name: string) => void

  // ペイン表示
  panes: PaneVisibility
  togglePane: (pane: keyof PaneVisibility) => void

  // タブ管理
  openTabs: OpenTab[]
  activeTabId: string | null
  openTab: (node: TreeNode) => void
  closeTab: (tabId: string) => void
  closeOtherTabs: (tabId: string) => void
  closeAllTabs: () => void
  setActiveTab: (tabId: string) => void

  // ツリー選択・展開
  selectedNodeId: string | null
  expandedNodeIds: Set<string>
  selectNode: (nodeId: string) => void
  toggleExpand: (nodeId: string) => void

  // 下部ペインタブ
  activeBottomTab: BottomTabKind
  setActiveBottomTab: (tab: BottomTabKind) => void

  // メニュー
  openMenuId: string | null
  setOpenMenuId: (id: string | null) => void

  // ビルド
  isBuilding: boolean
  lastBuildRan: boolean
  runBuild: () => void

  // シミュレーション / オンライン状態
  simState: SimState
  startSimulation: () => void
  stopSimulation: () => void

  // 接続状態・動作モード（DLG-COMM / DLG-SYNC / DLG-MODE 関連）
  connectionState: ConnectionState
  operatingMode: OperatingMode
  commSettings: CommSettings
  setCommSettings: (partial: Partial<CommSettings>) => void
  testCommConnection: (simulateFailure?: boolean) => void
  goOnline: () => void
  goOffline: () => void
  // DLG-S-08（初回オンライン接続時のアカウント新規設定、UC-S08）: 未設定コントローラへの
  // 初回オンライン接続時にアカウント設定ダイアログを挟む。accountConfigured=falseの間は
  // goOnline()がfirstOnlineAccountSetupダイアログを開き、接続自体は保留する。
  accountConfigured: boolean
  completeFirstOnlineSetup: () => void
  requestModeChange: (mode: OperatingMode) => void
  applyModeChange: (mode: OperatingMode) => void

  // 同期(DLG-SYNC)転送履歴（ステータス表示用の簡易モック）
  lastSyncDirection: 'toController' | 'toPC' | null
  lastSyncAt: string | null
  runSyncTransfer: (direction: 'toController' | 'toPC') => void

  // UCガイド用: クリック数カウンタ
  clickCount: number
  incrementClickCount: () => void
  resetClickCount: () => void

  // 検索/置換(PANE-SEARCH)
  searchQuery: string
  replaceQuery: string
  searchScope: string
  searchTarget: string
  searchCondition: 'default' | 'wildcard'
  searchCaseSensitive: boolean
  searchWholeWord: boolean
  searchInvertContact: boolean
  searchResults: { id: string; source: string; location: string; text: string }[]
  setSearchField: (partial: Partial<{
    searchQuery: string
    replaceQuery: string
    searchScope: string
    searchTarget: string
    searchCondition: 'default' | 'wildcard'
    searchCaseSensitive: boolean
    searchWholeWord: boolean
    searchInvertContact: boolean
  }>) => void
  runSearchAll: () => void
  runReplaceAll: () => void

  // オフライン照合(DLG-B-07/DLG-B-08)
  compareTargetProject: string | null
  compareMethod: 'order' | 'name'
  compareStarted: boolean
  printDiffEnabled: boolean
  setCompareTargetProject: (name: string) => void
  setCompareMethod: (m: 'order' | 'name') => void
  runOfflineCompare: () => void
  setPrintDiffEnabled: (v: boolean) => void
  resetOfflineCompare: () => void

  // ジャーニーマップ（アイデア: journey-map）用: 特殊タブとして開く
  journeyTabOpen: boolean
  openJourneyTab: () => void
  closeJourneyTab: () => void

  // UCガイド外部選択連携: ジャーニーマップのUCチップから選択したUC-IDを
  // UcGuidePanel側に伝える。selectExternalUc()のたびにrevisionを進め、
  // 同じUC-IDを連続選択しても確実にPanel側へ変更が伝わるようにする。
  externalUcSelection: { ucId: string; revision: number } | null
  selectExternalUc: (ucId: string) => void

  // MC試運転(SCR-M-04 / UC-M09)
  mcTrialActive: boolean
  mcTrialAxisId: string | null
  mcTrialServoOn: boolean
  mcTrialPosition: number
  mcTrialJogDirection: 'fwd' | 'bwd' | null
  mcTrialHoming: boolean
  mcTrialHomed: boolean
  startMcTrial: (axisId: string) => void
  endMcTrial: () => void
  setMcTrialAxis: (axisId: string) => void
  setMcTrialServoOn: (on: boolean) => void
  setMcTrialJog: (dir: 'fwd' | 'bwd' | null) => void
  runMcTrialHoming: () => void
  runMcTrialPositioning: (targetPosition: number) => void

  // プレイバック(DLG-P-06/SCR-P-01 / UC-P06/P08/P09)
  playbackMode: boolean
  playbackVarLogPath: string
  playbackPlaying: boolean
  playbackTimeSec: number
  playbackDurationSec: number
  setPlaybackVarLogPath: (path: string) => void
  startPlayback: () => void
  stopPlayback: () => void
  setPlaybackPlaying: (playing: boolean) => void
  seekPlayback: (timeSec: number) => void
  stepPlaybackFrame: (deltaSec: number) => void

  // OPC UAサーバ設定(SCR-O-01 / UC-O01/O02)
  opcUaServerEnabled: boolean
  opcUaPortNo: number
  opcUaExecLogEnabled: boolean
  opcUaServerStatus: '停止中' | '初期化中' | '構築中' | '稼働中'
  setOpcUaServerEnabled: (enabled: boolean) => void
  setOpcUaPortNo: (port: number) => void
  setOpcUaExecLogEnabled: (enabled: boolean) => void
  resetControllerForOpcUa: () => void

  // トラブルシュート(DLG-S-01 / UC-S01/S02)
  selectedFaultId: string | null
  selectFault: (id: string | null) => void
  resolvedFaultIds: Set<string>
  resolveAllFaults: () => void

  // バッチ3a: 外部ソフト起動トースト（TortoiseGit等、ミラー対象外の画面用）
  toastMessage: string | null
  showToast: (message: string) => void
  clearToast: () => void
}

export const useAppStore = create<AppState>((set, get) => ({
  appPhase: 'start',
  goToStart: () =>
    set({
      appPhase: 'start',
      openTabs: [],
      activeTabId: null,
      journeyTabOpen: false,
      simState: 'stopped',
      connectionState: 'offline',
      operatingMode: 'PROGRAM',
      playbackMode: false,
      playbackPlaying: false,
      mcTrialActive: false,
      accountConfigured: false,
    }),
  goToMain: () => set({ appPhase: 'main' }),

  toastMessage: null,
  showToast: (message) => set({ toastMessage: message }),
  clearToast: () => set({ toastMessage: null }),

  currentProjectName: null,
  createProject: (name) => {
    set({ appPhase: 'main', currentProjectName: name || '無題プロジェクト' })
  },
  openProjectByName: (name) => {
    set({ appPhase: 'main', currentProjectName: name })
  },

  panes: {
    multiviewExplorer: true,
    toolbox: true,
    bottomPane: true,
    controllerStatus: false,
    statusBar: true,
    toolbar: true,
    menuBar: true,
  },
  togglePane: (pane) =>
    set((state) => ({
      panes: { ...state.panes, [pane]: !state.panes[pane] },
    })),

  openTabs: [],
  activeTabId: null,
  openTab: (node) => {
    if (!node.editor) return
    const existing = get().openTabs.find((t) => t.nodeId === node.id)
    if (existing) {
      set({ activeTabId: existing.id })
      return
    }
    const newTab: OpenTab = {
      id: `tab-${node.id}`,
      label: node.label,
      editor: node.editor,
      nodeId: node.id,
    }
    set((state) => ({
      openTabs: [...state.openTabs, newTab],
      activeTabId: newTab.id,
    }))
  },
  closeTab: (tabId) => {
    const { openTabs, activeTabId } = get()
    const idx = openTabs.findIndex((t) => t.id === tabId)
    if (idx === -1) return
    const newTabs = openTabs.filter((t) => t.id !== tabId)
    let newActive = activeTabId
    if (activeTabId === tabId) {
      if (newTabs.length === 0) newActive = null
      else newActive = newTabs[Math.max(0, idx - 1)].id
    }
    set({ openTabs: newTabs, activeTabId: newActive })
  },
  closeOtherTabs: (tabId) => {
    const tab = get().openTabs.find((t) => t.id === tabId)
    if (!tab) return
    set({ openTabs: [tab], activeTabId: tab.id })
  },
  closeAllTabs: () => set({ openTabs: [], activeTabId: null }),
  setActiveTab: (tabId) => set({ activeTabId: tabId }),

  selectedNodeId: null,
  expandedNodeIds: new Set<string>([
    'config-root',
    'prog-root',
    'cfg-rack',
    'cfg-motion',
    'cfg-axissettings',
    'prog-pou',
    'pou-program',
    'pou-function',
    'pou-fb',
    'prog-data',
    'prog-task',
    'cfg-ethercat',
    'cfg-camdata',
  ]),
  selectNode: (nodeId) => set({ selectedNodeId: nodeId }),
  toggleExpand: (nodeId) =>
    set((state) => {
      const next = new Set(state.expandedNodeIds)
      if (next.has(nodeId)) next.delete(nodeId)
      else next.add(nodeId)
      return { expandedNodeIds: next }
    }),

  activeBottomTab: 'output',
  setActiveBottomTab: (tab) => set({ activeBottomTab: tab }),

  openMenuId: null,
  setOpenMenuId: (id) => set({ openMenuId: id }),

  isBuilding: false,
  lastBuildRan: false,
  runBuild: () => {
    set({ isBuilding: true, activeBottomTab: 'build' })
    setTimeout(() => {
      set({ isBuilding: false, lastBuildRan: true })
    }, 600)
  },

  simState: 'stopped',
  startSimulation: () =>
    set({
      simState: 'running',
      connectionState: 'simulator',
      operatingMode: 'RUN',
      panes: { ...get().panes, controllerStatus: true },
    }),
  stopSimulation: () => set({ simState: 'stopped', connectionState: 'offline', operatingMode: 'PROGRAM' }),

  connectionState: 'offline',
  operatingMode: 'PROGRAM',
  commSettings: {
    connectionMethod: 'USB-直接接続',
    remoteIp: '',
    responseTimeout: 20,
    checkSerialId: true,
    confirmForceRefresh: true,
    lastTestResult: 'none',
  },
  setCommSettings: (partial) =>
    set((state) => ({ commSettings: { ...state.commSettings, ...partial } })),
  testCommConnection: (simulateFailure) => {
    // モック: 既定では常に成功。DLG-S-03（オンライン接続エラー、UC-S03）の動作確認用に
    // simulateFailure=true を渡した場合のみ失敗（'ng'）とする。
    set((state) => ({ commSettings: { ...state.commSettings, lastTestResult: simulateFailure ? 'ng' : 'ok' } }))
  },
  goOnline: () => {
    if (!get().accountConfigured) {
      useDialogStore.getState().openDialog('firstOnlineAccountSetup')
      return
    }
    set({
      connectionState: 'online',
      panes: { ...get().panes, controllerStatus: true },
    })
  },
  goOffline: () => set({ connectionState: 'offline', operatingMode: 'PROGRAM' }),
  accountConfigured: false,
  completeFirstOnlineSetup: () => {
    set({ accountConfigured: true })
    get().goOnline()
  },
  requestModeChange: (mode) => {
    // 実際の切替はDLG-MODEの確認後にapplyModeChangeで行う。ここでは何もしない
    void mode
  },
  applyModeChange: (mode) => set({ operatingMode: mode }),

  lastSyncDirection: null,
  lastSyncAt: null,
  runSyncTransfer: (direction) =>
    set({
      lastSyncDirection: direction,
      lastSyncAt: new Date().toLocaleString('ja-JP'),
    }),

  clickCount: 0,
  incrementClickCount: () => set((state) => ({ clickCount: state.clickCount + 1 })),
  resetClickCount: () => set({ clickCount: 0 }),

  searchQuery: '',
  replaceQuery: '',
  searchScope: 'プログラミング',
  searchTarget: 'すべて',
  searchCondition: 'default',
  searchCaseSensitive: false,
  searchWholeWord: false,
  searchInvertContact: false,
  searchResults: [],
  setSearchField: (partial) => set((state) => ({ ...state, ...partial })),
  runSearchAll: () => {
    const { searchQuery, searchCaseSensitive } = get()
    if (!searchQuery.trim()) {
      set({ searchResults: [] })
      return
    }
    const index = buildSearchIndex()
    const q = searchCaseSensitive ? searchQuery : searchQuery.toLowerCase()
    const results = index.filter((row) => {
      const text = searchCaseSensitive ? row.text : row.text.toLowerCase()
      return text.includes(q)
    })
    set({ searchResults: results, activeBottomTab: 'searchresult' })
  },
  runReplaceAll: () => {
    // モック実装: 実データは書き換えず、置換対象になった行を結果一覧に表示するのみ
    const { searchQuery, replaceQuery, searchCaseSensitive } = get()
    if (!searchQuery.trim()) {
      set({ searchResults: [] })
      return
    }
    const index = buildSearchIndex()
    const q = searchCaseSensitive ? searchQuery : searchQuery.toLowerCase()
    const results = index
      .filter((row) => {
        const text = searchCaseSensitive ? row.text : row.text.toLowerCase()
        return text.includes(q)
      })
      .map((row) => ({ ...row, text: row.text.split(searchQuery).join(replaceQuery) }))
    set({ searchResults: results, activeBottomTab: 'searchresult' })
  },

  compareTargetProject: null,
  compareMethod: 'name',
  compareStarted: false,
  printDiffEnabled: false,
  setCompareTargetProject: (name) => set({ compareTargetProject: name }),
  setCompareMethod: (m) => set({ compareMethod: m }),
  runOfflineCompare: () => set({ compareStarted: true }),
  setPrintDiffEnabled: (v) => set({ printDiffEnabled: v }),
  resetOfflineCompare: () => set({ compareTargetProject: null, compareStarted: false, printDiffEnabled: false }),

  journeyTabOpen: false,
  openJourneyTab: () => set({ journeyTabOpen: true, activeTabId: JOURNEY_TAB_ID }),
  closeJourneyTab: () =>
    set((state) => ({
      journeyTabOpen: false,
      activeTabId: state.activeTabId === JOURNEY_TAB_ID ? (state.openTabs[0]?.id ?? null) : state.activeTabId,
    })),

  externalUcSelection: null,
  selectExternalUc: (ucId) =>
    set((state) => ({
      externalUcSelection: { ucId, revision: (state.externalUcSelection?.revision ?? 0) + 1 },
    })),

  mcTrialActive: false,
  mcTrialAxisId: null,
  mcTrialServoOn: false,
  mcTrialPosition: 0,
  mcTrialJogDirection: null,
  mcTrialHoming: false,
  mcTrialHomed: false,
  startMcTrial: (axisId) =>
    set({
      mcTrialActive: true,
      mcTrialAxisId: axisId,
      mcTrialServoOn: false,
      mcTrialPosition: 0,
      mcTrialJogDirection: null,
      mcTrialHoming: false,
      mcTrialHomed: false,
    }),
  endMcTrial: () =>
    set({
      mcTrialActive: false,
      mcTrialAxisId: null,
      mcTrialServoOn: false,
      mcTrialJogDirection: null,
      mcTrialHoming: false,
    }),
  setMcTrialAxis: (axisId) => set({ mcTrialAxisId: axisId, mcTrialPosition: 0, mcTrialHomed: false }),
  setMcTrialServoOn: (on) => set({ mcTrialServoOn: on, mcTrialJogDirection: on ? get().mcTrialJogDirection : null }),
  setMcTrialJog: (dir) => set({ mcTrialJogDirection: dir }),
  runMcTrialHoming: () => {
    set({ mcTrialHoming: true })
    setTimeout(() => {
      set({ mcTrialHoming: false, mcTrialHomed: true, mcTrialPosition: 0 })
    }, 1200)
  },
  runMcTrialPositioning: (targetPosition) => {
    set({ mcTrialPosition: targetPosition })
  },

  playbackMode: false,
  playbackVarLogPath: '',
  playbackPlaying: false,
  playbackTimeSec: 0,
  playbackDurationSec: 120,
  setPlaybackVarLogPath: (path) => set({ playbackVarLogPath: path }),
  startPlayback: () =>
    set({
      playbackMode: true,
      playbackPlaying: false,
      playbackTimeSec: 0,
      appPhase: 'main',
    }),
  stopPlayback: () => set({ playbackMode: false, playbackPlaying: false, playbackTimeSec: 0 }),
  setPlaybackPlaying: (playing) => set({ playbackPlaying: playing }),
  seekPlayback: (timeSec) =>
    set((state) => ({ playbackTimeSec: Math.max(0, Math.min(state.playbackDurationSec, timeSec)) })),
  stepPlaybackFrame: (deltaSec) =>
    set((state) => ({
      playbackTimeSec: Math.max(0, Math.min(state.playbackDurationSec, state.playbackTimeSec + deltaSec)),
    })),

  opcUaServerEnabled: false,
  opcUaPortNo: 4840,
  opcUaExecLogEnabled: false,
  opcUaServerStatus: '停止中',
  setOpcUaServerEnabled: (enabled) => set({ opcUaServerEnabled: enabled }),
  setOpcUaPortNo: (port) => set({ opcUaPortNo: port }),
  setOpcUaExecLogEnabled: (enabled) => set({ opcUaExecLogEnabled: enabled }),
  resetControllerForOpcUa: () => {
    if (!get().opcUaServerEnabled) return
    set({ opcUaServerStatus: '初期化中' })
    setTimeout(() => set({ opcUaServerStatus: '構築中' }), 800)
    setTimeout(() => set({ opcUaServerStatus: '稼働中' }), 1800)
  },

  selectedFaultId: null,
  selectFault: (id) => set({ selectedFaultId: id }),
  resolvedFaultIds: new Set<string>(),
  resolveAllFaults: () =>
    set((state) => {
      // 「全解除」: 要因が残っている異常（errJumpTarget未対応のもの）は再発する想定のため、
      // 一旦全件を解除済みにするモック実装（UC-S01手順9準拠、要因残存時の再発シミュレーションは行わない）。
      const next = new Set(state.resolvedFaultIds)
      next.add('__all__')
      return { resolvedFaultIds: next }
    }),
}))
