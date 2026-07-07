import { useAppStore } from '../state/useAppStore'
import { mockDevice } from '../data/mockProject'
import { PanelHeader } from './PanelHeader'

export function ControllerStatus() {
  const connectionState = useAppStore((s) => s.connectionState)
  const operatingMode = useAppStore((s) => s.operatingMode)

  return (
    <div className="ss-controller-status">
      <PanelHeader title="コントローラステータス" />
      <div className="ss-controller-status-body">
        <div className="ss-cs-row">
          <span className="ss-cs-label">デバイス名</span>
          <span>{mockDevice.name}</span>
        </div>
        <div className="ss-cs-row">
          <span className="ss-cs-label">形式</span>
          <span>{mockDevice.model}</span>
        </div>
        <div className="ss-cs-row">
          <span className="ss-cs-label">接続</span>
          <span>
            {connectionState === 'offline' ? 'OFFLINE' : connectionState === 'simulator' ? 'ONLINE（シミュレータ）' : 'ONLINE'}
          </span>
        </div>
        <div className="ss-cs-row">
          <span className="ss-cs-label">動作モード</span>
          <span className={operatingMode === 'RUN' ? 'ss-status-run' : 'ss-status-prg'}>{operatingMode}</span>
        </div>
        <div className="ss-cs-row">
          <span className="ss-cs-label">エラー/警告</span>
          <span className="ss-status-ok">正常</span>
        </div>
        <div className="ss-cs-row">
          <span className="ss-cs-label">タスク周期</span>
          <span>1.00 ms</span>
        </div>
        <div className="ss-cs-row">
          <span className="ss-cs-label">タスク実行時間(平均)</span>
          <span>0.24 ms</span>
        </div>
      </div>
    </div>
  )
}
