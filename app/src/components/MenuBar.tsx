import { useEffect, useRef } from 'react'
import { menuData, type MenuItem } from './menuData'
import { useAppStore } from '../state/useAppStore'
import { useDialogStore } from '../state/useDialogStore'
import { useIdeaStore } from '../ideas/useIdeaStore'

function runAction(
  action: string | undefined,
  store: ReturnType<typeof useAppStore.getState>,
  dialogStore: ReturnType<typeof useDialogStore.getState>,
) {
  if (!action) return
  store.incrementClickCount()
  if (action.startsWith('toggle:')) {
    const pane = action.split(':')[1] as keyof typeof store.panes
    store.togglePane(pane)
  } else if (action.startsWith('showBottomTab:')) {
    const tab = action.split(':')[1] as 'output' | 'build' | 'watch' | 'search' | 'searchresult'
    if (!store.panes.bottomPane) store.togglePane('bottomPane')
    store.setActiveBottomTab(tab)
  } else if (action.startsWith('openDialog:')) {
    const dialogId = action.split(':')[1] as Parameters<typeof dialogStore.openDialog>[0]
    dialogStore.openDialog(dialogId)
  } else if (action === 'build') {
    store.runBuild()
  } else if (action === 'simRun') {
    store.startSimulation()
  } else if (action === 'simStop') {
    store.stopSimulation()
  } else if (action === 'goOnline') {
    if (store.commSettings.connectionMethod === '接続操作時に毎回選択') {
      dialogStore.openDialog('comm')
    } else {
      store.goOnline()
    }
  } else if (action === 'goOffline') {
    store.goOffline()
  } else if (action === 'fileClose') {
    dialogStore.closeAllDialogs()
    store.goToStart()
  } else if (action === 'modeRun') {
    if (store.connectionState === 'offline') return
    dialogStore.openDialog('modeConfirm', { targetMode: 'RUN' })
  } else if (action === 'modeProgram') {
    if (store.connectionState === 'offline') return
    dialogStore.openDialog('modeConfirm', { targetMode: 'PROGRAM' })
  } else if (action === 'openJourneyMap') {
    store.openJourneyTab()
  } else if (action === 'mcTrialEnd') {
    store.endMcTrial()
  } else if (action === 'playbackEnd') {
    store.stopPlayback()
  } else if (action === 'controllerReset') {
    store.resetControllerForOpcUa()
  }
}

// モード依存で無効化するアクション: 同期・動作モード切替・MC試運転開始はオンライン時のみ有効
const ONLINE_ONLY_ACTIONS = new Set(['openDialog:sync', 'modeRun', 'modeProgram', 'openDialog:mcTrialWarning', 'controllerReset'])
// プレイバック開始はオフライン専用（UC-P06モード前提）
const OFFLINE_ONLY_ACTIONS = new Set(['openDialog:playbackStart'])

function isItemDisabled(
  item: MenuItem,
  store: ReturnType<typeof useAppStore.getState>,
  journeyMapIdeaOn: boolean,
): boolean {
  if (item.disabled) return true
  if (item.action === 'openJourneyMap') return !journeyMapIdeaOn
  if (item.action && ONLINE_ONLY_ACTIONS.has(item.action)) {
    return store.connectionState === 'offline'
  }
  if (item.action && OFFLINE_ONLY_ACTIONS.has(item.action)) {
    return store.connectionState !== 'offline' || store.playbackMode
  }
  if (item.action === 'openDialog:troubleshoot') return store.connectionState === 'offline'
  if (item.action === 'goOnline') return store.connectionState !== 'offline'
  if (item.action === 'goOffline') return store.connectionState === 'offline'
  return false
}

function SubMenu({ items, depth = 0 }: { items: MenuItem[]; depth?: number }) {
  const store = useAppStore()
  const dialogStore = useDialogStore()
  const journeyMapIdeaOn = useIdeaStore((s) => s.enabledMap['journey-map'] ?? false)
  return (
    <ul className="ss-menu-dropdown" style={{ left: depth > 0 ? '100%' : undefined, top: depth > 0 ? 0 : undefined }}>
      {items.map((item, idx) => {
        const disabled = isItemDisabled(item, store, journeyMapIdeaOn)
        return (
          <li key={idx} className={`ss-menu-item-wrap ${disabled ? 'disabled' : ''}`}>
            <div
              className="ss-menu-item"
              onClick={(e) => {
                e.stopPropagation()
                if (item.submenu) return
                if (disabled) return
                runAction(item.action, store, dialogStore)
                store.setOpenMenuId(null)
              }}
            >
              <span>{item.label}</span>
              {item.submenu && <span className="ss-menu-arrow">▶</span>}
            </div>
            {item.submenu && (
              <div className="ss-submenu-anchor">
                <SubMenu items={item.submenu} depth={depth + 1} />
              </div>
            )}
            {item.separatorAfter && <div className="ss-menu-sep" />}
          </li>
        )
      })}
    </ul>
  )
}

export function MenuBar() {
  const openMenuId = useAppStore((s) => s.openMenuId)
  const setOpenMenuId = useAppStore((s) => s.setOpenMenuId)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpenMenuId(null)
      }
    }
    document.addEventListener('mousedown', onDocClick)
    return () => document.removeEventListener('mousedown', onDocClick)
  }, [setOpenMenuId])

  return (
    <div className="ss-menubar" ref={ref} role="menubar">
      {menuData.map((menu) => (
        <div
          key={menu.label}
          className={`ss-menu-top ${openMenuId === menu.label ? 'active' : ''}`}
          onMouseDown={(e) => {
            e.stopPropagation()
            setOpenMenuId(openMenuId === menu.label ? null : menu.label)
          }}
          onMouseEnter={() => {
            if (openMenuId) setOpenMenuId(menu.label)
          }}
        >
          {menu.label}
          {openMenuId === menu.label && <SubMenu items={menu.items} />}
        </div>
      ))}
    </div>
  )
}
