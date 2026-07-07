import { useAppStore } from '../state/useAppStore'
import { useDialogStore } from '../state/useDialogStore'
import { IdeaPanelButton } from '../ideas/IdeaPanel'
import { useIdea } from '../ideas/useIdeaStore'

function ToolButton({
  title,
  onClick,
  active,
  children,
}: {
  title: string
  onClick?: () => void
  active?: boolean
  children: React.ReactNode
}) {
  return (
    <button className={`ss-tool-btn ${active ? 'active' : ''}`} title={title} onClick={onClick}>
      {children}
    </button>
  )
}

function Sep() {
  return <div className="ss-tool-sep" />
}

export function Toolbar() {
  const simState = useAppStore((s) => s.simState)
  const connectionState = useAppStore((s) => s.connectionState)
  const commSettings = useAppStore((s) => s.commSettings)
  const goOnline = useAppStore((s) => s.goOnline)
  const goOffline = useAppStore((s) => s.goOffline)
  const runBuild = useAppStore((s) => s.runBuild)
  const openDialog = useDialogStore((s) => s.openDialog)
  const incrementClickCount = useAppStore((s) => s.incrementClickCount)
  const openJourneyTab = useAppStore((s) => s.openJourneyTab)
  const journeyMapOn = useIdea('journey-map')

  const isOnline = connectionState !== 'offline'

  const handleOnlineClick = () => {
    incrementClickCount()
    if (commSettings.connectionMethod === '接続操作時に毎回選択') {
      openDialog('comm')
    } else {
      goOnline()
    }
  }
  const handleOfflineClick = () => {
    incrementClickCount()
    goOffline()
  }
  const handleModeClick = (mode: 'RUN' | 'PROGRAM') => {
    if (!isOnline) return
    incrementClickCount()
    openDialog('modeConfirm', { targetMode: mode })
  }

  return (
    <div className="ss-toolbar">
      <ToolButton title="新規プロジェクト">🗋</ToolButton>
      <ToolButton title="開く">📂</ToolButton>
      <ToolButton title="保存">💾</ToolButton>
      <Sep />
      <ToolButton title="切り取り">✂</ToolButton>
      <ToolButton title="コピー">⧉</ToolButton>
      <ToolButton
        title="貼り付け"
        onClick={() => {
          incrementClickCount()
          openDialog('pastePouAttrConfirm')
        }}
      >
        📋
      </ToolButton>
      <Sep />
      <ToolButton title="元に戻す">↶</ToolButton>
      <ToolButton title="やり直す">↷</ToolButton>
      <Sep />
      <ToolButton title="ビルド" onClick={runBuild}>🔨</ToolButton>
      <Sep />
      <ToolButton title="オンライン" active={isOnline} onClick={handleOnlineClick}>🟢</ToolButton>
      <ToolButton title="オフライン" active={!isOnline} onClick={handleOfflineClick}>⚪</ToolButton>
      <Sep />
      <ToolButton title="同期" onClick={() => isOnline && openDialog('sync')}>⇄</ToolButton>
      <Sep />
      <ToolButton title="運転モード" onClick={() => handleModeClick('RUN')}>▶ RUN</ToolButton>
      <ToolButton title="プログラムモード" onClick={() => handleModeClick('PROGRAM')}>⏸ PRG</ToolButton>
      <Sep />
      <ToolButton title="シミュレーション実行" active={simState === 'running'} onClick={() => openDialog('simstart')}>▶ SIM</ToolButton>
      <ToolButton title="シミュレーション停止" onClick={() => useAppStore.getState().stopSimulation()}>■</ToolButton>
      <Sep />
      <ToolButton
        title="トラブルシュート、異常履歴"
        onClick={() => {
          incrementClickCount()
          if (isOnline) openDialog('troubleshoot')
        }}
      >
        🔧
      </ToolButton>
      {journeyMapOn && (
        <>
          <Sep />
          <ToolButton
            title="ジャーニーマップ"
            onClick={() => {
              incrementClickCount()
              openJourneyTab()
            }}
          >
            🗺
          </ToolButton>
        </>
      )}
      <div className="ss-toolbar-spacer" />
      <IdeaPanelButton />
    </div>
  )
}
