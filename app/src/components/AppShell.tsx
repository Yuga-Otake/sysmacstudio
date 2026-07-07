import { useState } from 'react'
import { MenuBar } from './MenuBar'
import { Toolbar } from './Toolbar'
import { MultiviewExplorer } from './MultiviewExplorer'
import { ControllerStatus } from './ControllerStatus'
import { EditPane } from './EditPane'
import { Toolbox } from './Toolbox'
import { BottomPane } from './BottomPane'
import { StatusBar } from './StatusBar'
import { Splitter } from './Splitter'
import { StartPage } from './StartPage'
import { DialogHost } from './dialogs/DialogHost'
import { PlaybackPanel } from './PlaybackPanel'
import { useAppStore } from '../state/useAppStore'
import { IdeaPanel } from '../ideas/IdeaPanel'
import { CommandPalette } from '../ideas/CommandPaletteView'
import { UcGuidePanel } from '../ideas/UcGuidePanel'
import { useIdea } from '../ideas/useIdeaStore'

export function AppShell() {
  const panes = useAppStore((s) => s.panes)
  const simState = useAppStore((s) => s.simState)
  const appPhase = useAppStore((s) => s.appPhase)
  const playbackMode = useAppStore((s) => s.playbackMode)
  const lightThemeOn = useIdea('light-theme')
  const ucGuideOn = useIdea('uc-guide')

  const [leftWidth, setLeftWidth] = useState(260)
  const [rightWidth, setRightWidth] = useState(200)
  const [bottomHeight, setBottomHeight] = useState(180)

  const showLeft = panes.multiviewExplorer
  const showRight = panes.toolbox
  const showBottom = panes.bottomPane
  const showControllerStatus = panes.controllerStatus

  if (appPhase === 'start') {
    return (
      <div className={`ss-app-root ${lightThemeOn ? 'ss-idea-light' : ''}`}>
        <StartPage />
        <DialogHost />
        {ucGuideOn && (
          <div className="ss-ucguide-floating">
            <UcGuidePanel />
          </div>
        )}
      </div>
    )
  }

  return (
    <div
      className={`ss-app-root ${simState === 'running' ? 'ss-online-theme' : ''} ${lightThemeOn ? 'ss-idea-light' : ''} ${playbackMode ? 'ss-playback-theme' : ''}`}
    >
      {panes.menuBar && <MenuBar />}
      {panes.toolbar && <Toolbar />}
      <IdeaPanel />
      <CommandPalette />
      <DialogHost />
      <PlaybackPanel />

      <div className="ss-main-row">
        {showLeft && (
          <>
            <div className="ss-left-col" style={{ width: leftWidth }}>
              <div className="ss-left-explorer">
                <MultiviewExplorer />
              </div>
              {showControllerStatus && (
                <>
                  <Splitter
                    direction="horizontal"
                    onResize={() => {
                      /* 簡易実装: 左列内の垂直分割は固定比率のため何もしない拡張余地 */
                    }}
                  />
                  <div className="ss-left-controllerstatus">
                    <ControllerStatus />
                  </div>
                </>
              )}
            </div>
            <Splitter
              direction="vertical"
              onResize={(delta) => setLeftWidth((w) => Math.min(560, Math.max(160, w + delta)))}
            />
          </>
        )}

        <div className="ss-center-col">
          <div className="ss-center-row">
            <div className="ss-center-editpane">
              <EditPane />
            </div>
            {showRight && (
              <>
                <Splitter
                  direction="vertical"
                  onResize={(delta) => setRightWidth((w) => Math.min(480, Math.max(140, w - delta)))}
                />
                <div className="ss-right-col" style={{ width: rightWidth }}>
                  <Toolbox />
                </div>
              </>
            )}
          </div>

          {showBottom && (
            <>
              <Splitter
                direction="horizontal"
                onResize={(delta) => setBottomHeight((h) => Math.min(500, Math.max(80, h - delta)))}
              />
              <div className="ss-bottom-row" style={{ height: bottomHeight }}>
                <BottomPane />
              </div>
            </>
          )}
        </div>

        {ucGuideOn && (
          <div className="ss-ucguide-dock">
            <UcGuidePanel />
          </div>
        )}
      </div>

      {panes.statusBar && <StatusBar />}
    </div>
  )
}
