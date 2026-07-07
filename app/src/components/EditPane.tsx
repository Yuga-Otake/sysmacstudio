import { useAppStore, JOURNEY_TAB_ID, type OpenTab } from '../state/useAppStore'
import { LadderEditor } from '../editors/LadderEditor'
import { StEditor } from '../editors/StEditor'
import { GlobalVarsEditor } from '../editors/GlobalVarsEditor'
import { DataTypeEditor } from '../editors/DataTypeEditor'
import { EtherCatEditor } from '../editors/EtherCatEditor'
import { IoMapEditor } from '../editors/IoMapEditor'
import { RackEditor } from '../editors/RackEditor'
import { TaskSettingsEditor } from '../editors/TaskSettingsEditor'
import { AxisSettingsEditor } from '../editors/AxisSettingsEditor'
import { CamDataEditor } from '../editors/CamDataEditor'
import { AxisGroupEditor } from '../editors/AxisGroupEditor'
import { CtrlOpSettingsEditor } from '../editors/CtrlOpSettingsEditor'
import { EipSettingsEditor } from '../editors/EipSettingsEditor'
import { DataTraceEditor } from '../editors/DataTraceEditor'
import { McTrialEditor } from '../editors/McTrialEditor'
import { OpcUaEditor } from '../editors/OpcUaEditor'
import { PlaceholderEditor } from '../editors/PlaceholderEditor'
import { JourneyMap } from './JourneyMap'
import { iconForKind } from './icons'

function TabIcon({ editor }: { editor: string }) {
  const kindMap: Record<string, string> = {
    ladder: 'program',
    st: 'function',
    globalvars: 'globalvars',
    datatype: 'datatype',
    ethercat: 'ethercat',
    rack: 'rack',
    axisSettings: 'axis',
    camdata: 'camdata',
    taskSettings: 'taskSettings',
  }
  const Icon = iconForKind(kindMap[editor] ?? 'folder')
  return <Icon size={13} style={{ marginRight: 4 }} />
}

function renderEditorContent(tab: OpenTab) {
  switch (tab.editor) {
    case 'ladder':
      return <LadderEditor nodeId={tab.nodeId} label={tab.label} />
    case 'st':
      return <StEditor nodeId={tab.nodeId} label={tab.label} />
    case 'globalvars':
      return <GlobalVarsEditor />
    case 'datatype':
      return <DataTypeEditor />
    case 'ethercat':
      return <EtherCatEditor />
    case 'iomap':
      return <IoMapEditor />
    case 'rack':
      return <RackEditor nodeId={tab.nodeId} label={tab.label} />
    case 'taskSettings':
      return <TaskSettingsEditor />
    case 'axisSettings':
      return <AxisSettingsEditor nodeId={tab.nodeId} label={tab.label} />
    case 'camdata':
      return <CamDataEditor nodeId={tab.nodeId} label={tab.label} />
    case 'axisGroup':
      return <AxisGroupEditor nodeId={tab.nodeId} label={tab.label} />
    case 'ctrlOpSettings':
      return <CtrlOpSettingsEditor />
    case 'eipSettings':
      return <EipSettingsEditor />
    case 'datatrace':
      return <DataTraceEditor />
    case 'mcTrial':
      return <McTrialEditor />
    case 'opcua':
      return <OpcUaEditor />
    default:
      return <PlaceholderEditor editor={tab.editor} label={tab.label} />
  }
}

export function EditPane() {
  const openTabs = useAppStore((s) => s.openTabs)
  const activeTabId = useAppStore((s) => s.activeTabId)
  const setActiveTab = useAppStore((s) => s.setActiveTab)
  const closeTab = useAppStore((s) => s.closeTab)
  const closeOtherTabs = useAppStore((s) => s.closeOtherTabs)
  const closeAllTabs = useAppStore((s) => s.closeAllTabs)
  const connectionState = useAppStore((s) => s.connectionState)
  const journeyTabOpen = useAppStore((s) => s.journeyTabOpen)
  const closeJourneyTab = useAppStore((s) => s.closeJourneyTab)
  const isOnline = connectionState !== 'offline'

  const activeTab = openTabs.find((t) => t.id === activeTabId)
  const isJourneyActive = journeyTabOpen && activeTabId === JOURNEY_TAB_ID
  const hasAnyTab = openTabs.length > 0 || journeyTabOpen

  return (
    <div className="ss-editpane">
      {hasAnyTab && (
        <div className={`ss-edittabbar ${isOnline ? 'online' : ''}`}>
          {journeyTabOpen && (
            <div
              className={`ss-edittab ss-edittab-journey ${isJourneyActive ? 'active' : ''}`}
              onClick={() => setActiveTab(JOURNEY_TAB_ID)}
              title="ジャーニーマップ"
            >
              <span className="ss-edittab-journey-icon">🗺</span>
              <span className="ss-edittab-label">ジャーニーマップ</span>
              <button
                className="ss-edittab-close"
                onClick={(e) => {
                  e.stopPropagation()
                  closeJourneyTab()
                }}
              >
                ×
              </button>
            </div>
          )}
          {openTabs.map((tab) => (
            <div
              key={tab.id}
              className={`ss-edittab ${tab.id === activeTabId ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
              onContextMenu={(e) => {
                e.preventDefault()
                closeOtherTabs(tab.id)
              }}
              title="右クリック: このタブ以外を閉じる"
            >
              <TabIcon editor={tab.editor} />
              <span className="ss-edittab-label">{tab.label}</span>
              <button
                className="ss-edittab-close"
                onClick={(e) => {
                  e.stopPropagation()
                  closeTab(tab.id)
                }}
              >
                ×
              </button>
            </div>
          ))}
          {openTabs.length > 1 && (
            <button className="ss-edittab-closeall" onClick={closeAllTabs} title="タブを全て閉じる">
              全て閉じる
            </button>
          )}
        </div>
      )}
      <div className={`ss-editpane-body ${isOnline ? 'online' : ''}`}>
        {isJourneyActive ? (
          <JourneyMap />
        ) : activeTab ? (
          renderEditorContent(activeTab)
        ) : (
          <div className="ss-editpane-empty">
            マルチビューエクスプローラの項目をダブルクリックすると、ここに編集画面が開きます。
          </div>
        )}
      </div>
    </div>
  )
}
