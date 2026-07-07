import { useAppStore } from '../state/useAppStore'
import { mockDevice } from '../data/mockProject'

const connectionLabel: Record<string, string> = {
  offline: 'オフライン',
  online: 'オンライン',
  simulator: 'オンライン（シミュレータ）',
}

export function StatusBar() {
  const connectionState = useAppStore((s) => s.connectionState)
  const operatingMode = useAppStore((s) => s.operatingMode)
  const isOnline = connectionState !== 'offline'

  return (
    <div className={`ss-statusbar ${isOnline ? 'online' : ''}`}>
      <span className="ss-statusbar-item">{connectionLabel[connectionState]}</span>
      <span className="ss-statusbar-sep" />
      <span className="ss-statusbar-item">{mockDevice.name} ({mockDevice.model})</span>
      <span className="ss-statusbar-sep" />
      <span className="ss-statusbar-item">{operatingMode}</span>
      <span className="ss-statusbar-spacer" />
      <span className="ss-statusbar-item">CAP</span>
      <span className="ss-statusbar-item">NUM</span>
    </div>
  )
}
