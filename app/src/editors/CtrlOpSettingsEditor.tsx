import { useState } from 'react'
import {
  mockCtrlGeneralSettings,
  mockFinsOwnNetwork,
  mockFinsRelayNetwork,
  mockEventSeverities,
  type CtrlGeneralSettings,
  type EventSeverityRow,
} from '../data/mockProject'

type View = 'general' | 'fins' | 'severity'

const severityOptions: EventSeverityRow['severity'][] = ['全停止フォールト', '部分停止フォールト', '軽度フォールト', '観察', '情報']

// SCR-N-07/N-08: コントローラ設定（動作設定・FINS設定・異常重要度設定）。UC-N09準拠。
// 「全般設定」「FINS設定」「異常重要度設定」はボタン切替（タブではない点に注意、UC-N09ユーザビリティ評価メモ参照）。
export function CtrlOpSettingsEditor() {
  const [view, setView] = useState<View>('general')
  const [general, setGeneral] = useState<CtrlGeneralSettings>(mockCtrlGeneralSettings)
  const [severities, setSeverities] = useState<EventSeverityRow[]>(mockEventSeverities)

  const updateGeneral = <K extends keyof CtrlGeneralSettings>(key: K, value: CtrlGeneralSettings[K]) => {
    setGeneral((prev) => ({ ...prev, [key]: value }))
  }

  const resetAll = () => setGeneral(mockCtrlGeneralSettings)

  return (
    <div className="ss-ctrlcfg-editor">
      <div className="ss-tasksettings-nav">
        <button className={view === 'general' ? 'active' : ''} onClick={() => setView('general')}>全般設定</button>
        <button className={view === 'fins' ? 'active' : ''} onClick={() => setView('fins')}>FINS設定</button>
        <button className={view === 'severity' ? 'active' : ''} onClick={() => setView('severity')}>異常重要度設定</button>
        <div style={{ flex: 1 }} />
        <button onClick={resetAll}>すべてをデフォルトに戻す</button>
      </div>
      <div className="ss-tasksettings-body" style={{ overflow: 'auto' }}>
        {view === 'general' && (
          <div className="ss-tasksettings-form" style={{ maxWidth: 480 }}>
            <div className="ss-form-row">
              <label>電源投入時モード</label>
              <select
                className="ss-cell-input"
                value={general.startupMode}
                onChange={(e) => updateGeneral('startupMode', e.target.value as 'RUN' | 'PROGRAM')}
              >
                <option value="PROGRAM">プログラムモード</option>
                <option value="RUN">運転モード</option>
              </select>
            </div>
            <div className="ss-form-row">
              <label>電源投入時の起動待ち時間［秒］</label>
              <input
                className="ss-cell-input"
                type="number"
                value={general.startupWaitTime}
                onChange={(e) => updateGeneral('startupWaitTime', Number(e.target.value))}
              />
            </div>
            <div className="ss-form-row">
              <label>バッテリ関連異常検知</label>
              <input
                type="checkbox"
                checked={general.batteryErrorDetect}
                onChange={(e) => updateGeneral('batteryErrorDetect', e.target.checked)}
              />
            </div>
            <div className="ss-form-row">
              <label>SDメモリカードを使用する</label>
              <input
                type="checkbox"
                checked={general.sdCardUse}
                onChange={(e) => updateGeneral('sdCardUse', e.target.checked)}
              />
            </div>
            <div className="ss-form-row">
              <label>仮想SDメモリカードを使用する</label>
              <input
                type="checkbox"
                checked={general.virtualSdCardUse}
                onChange={(e) => updateGeneral('virtualSdCardUse', e.target.checked)}
              />
            </div>
            <div className="ss-form-row">
              <label>システムサービス監視時間［％］</label>
              <input
                className="ss-cell-input"
                type="number"
                value={general.systemServiceMonitorTime}
                onChange={(e) => updateGeneral('systemServiceMonitorTime', Number(e.target.value))}
              />
            </div>
            <div className="ss-form-row">
              <label>シャットダウン処理待ち時間［秒］</label>
              <input
                className="ss-cell-input"
                type="number"
                value={general.shutdownWaitTime}
                onChange={(e) => updateGeneral('shutdownWaitTime', Number(e.target.value))}
              />
            </div>
            <div className="ss-form-row">
              <label>イベントログ満杯時の動作</label>
              <select
                className="ss-cell-input"
                value={general.eventLogFullAction}
                onChange={(e) => updateGeneral('eventLogFullAction', e.target.value as 'overwrite' | 'stop')}
              >
                <option value="overwrite">古いログから上書きする</option>
                <option value="stop">記録を停止する</option>
              </select>
            </div>
            <div className="ss-form-row">
              <label>電源投入時の書込プロテクト（運転モード中も設定可）</label>
              <input
                type="checkbox"
                checked={general.writeProtectAtPowerOn}
                onChange={(e) => updateGeneral('writeProtectAtPowerOn', e.target.checked)}
              />
            </div>
            <div className="ss-form-row">
              <label>SDメモリカードへのバックアップ禁止（運転モード中も設定可）</label>
              <input
                type="checkbox"
                checked={general.sdBackupProhibit}
                onChange={(e) => updateGeneral('sdBackupProhibit', e.target.checked)}
              />
            </div>
            <div className="ss-output-muted" style={{ marginTop: 8 }}>
              ※本ビューでは「元に戻す」「やり直す」操作は使用できません。
            </div>
          </div>
        )}

        {view === 'fins' && (
          <div>
            <div className="ss-explorer-filter" style={{ marginBottom: 4 }}>自ネットワークテーブル</div>
            <table className="ss-vartable">
              <thead>
                <tr>
                  <th>ユニット種別</th>
                  <th>ユニット番号</th>
                  <th>ユニット／ポート</th>
                  <th>自ネットワーク</th>
                </tr>
              </thead>
              <tbody>
                {mockFinsOwnNetwork.map((row) => (
                  <tr key={row.id}>
                    <td>{row.unitType}</td>
                    <td>{row.unitNo}</td>
                    <td>{row.unitPort}</td>
                    <td>{row.ownNetwork}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="ss-explorer-filter" style={{ margin: '10px 0 4px' }}>中継ネットワークテーブル</div>
            <table className="ss-vartable">
              <thead>
                <tr>
                  <th>最終ネットワーク</th>
                  <th>中継ネットワーク</th>
                  <th>中継ネットワークノード</th>
                  <th>ゲートウェイカウンタ</th>
                </tr>
              </thead>
              <tbody>
                {mockFinsRelayNetwork.length === 0 && (
                  <tr>
                    <td colSpan={4} className="ss-output-muted">中継ネットワークは設定されていません。</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {view === 'severity' && (
          <table className="ss-vartable">
            <thead>
              <tr>
                <th>イベント名</th>
                <th>イベントコード</th>
                <th>重要度</th>
              </tr>
            </thead>
            <tbody>
              {severities.map((row) => (
                <tr key={row.id}>
                  <td>{row.eventName}</td>
                  <td>{row.eventCode}</td>
                  <td>
                    <select
                      className="ss-cell-input"
                      value={row.severity}
                      onChange={(e) =>
                        setSeverities((prev) =>
                          prev.map((r) => (r.id === row.id ? { ...r, severity: e.target.value as EventSeverityRow['severity'] } : r)),
                        )
                      }
                    >
                      {severityOptions.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
