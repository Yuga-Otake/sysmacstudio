import { useEffect, useRef, useState } from 'react'
import { mockAxes, mockMcSensorInputs, mockMcMotionFaults } from '../data/mockProject'
import { useAppStore } from '../state/useAppStore'
import { useDialogStore } from '../state/useDialogStore'

type TrialTab = 'jog' | 'absolute' | 'relative' | 'home'

// SCR-M-04: MC試運転画面。UC-M09準拠。
// 左上に軸選択プルダウン、ステータスモニタ（センサ信号・現在位置・現在速度・軸ステータス・モーション異常一覧）、
// 試運転セクション（タブ切替: ジョグ送り／絶対値位置決め／相対値位置決め／原点復帰）で構成。
export function McTrialEditor() {
  const mcTrialAxisId = useAppStore((s) => s.mcTrialAxisId)
  const setMcTrialAxis = useAppStore((s) => s.setMcTrialAxis)
  const mcTrialServoOn = useAppStore((s) => s.mcTrialServoOn)
  const setMcTrialServoOn = useAppStore((s) => s.setMcTrialServoOn)
  const mcTrialPosition = useAppStore((s) => s.mcTrialPosition)
  const mcTrialJogDirection = useAppStore((s) => s.mcTrialJogDirection)
  const setMcTrialJog = useAppStore((s) => s.setMcTrialJog)
  const mcTrialHoming = useAppStore((s) => s.mcTrialHoming)
  const mcTrialHomed = useAppStore((s) => s.mcTrialHomed)
  const runMcTrialHoming = useAppStore((s) => s.runMcTrialHoming)
  const runMcTrialPositioning = useAppStore((s) => s.runMcTrialPositioning)
  const endMcTrial = useAppStore((s) => s.endMcTrial)
  const closeTab = useAppStore((s) => s.closeTab)
  const incrementClickCount = useAppStore((s) => s.incrementClickCount)
  const closeDialog = useDialogStore((s) => s.closeDialog)

  const [tab, setTab] = useState<TrialTab>('jog')
  const [jogSpeed, setJogSpeed] = useState(50)
  const [jogAccel, setJogAccel] = useState(500)
  const [jogDecel, setJogDecel] = useState(500)
  const [targetPos, setTargetPos] = useState(100)
  const [targetDist, setTargetDist] = useState(50)
  const [selectedFaultId, setSelectedFaultId] = useState<string | null>(null)

  const axisId = mcTrialAxisId ?? mockAxes[0].id
  const axis = mockAxes.find((a) => a.id === axisId) ?? mockAxes[0]

  const jogTickRef = useRef<ReturnType<typeof setInterval> | null>(null)

  // ジョグ送り: ボタンを押している間だけ位置がカウントアップ/ダウンする（UC-M09パインポイント準拠）
  useEffect(() => {
    if (jogTickRef.current) {
      clearInterval(jogTickRef.current)
      jogTickRef.current = null
    }
    if (!mcTrialJogDirection || !mcTrialServoOn) return
    jogTickRef.current = setInterval(() => {
      const delta = (jogSpeed / 50) * (mcTrialJogDirection === 'fwd' ? 1 : -1)
      const current = useAppStore.getState().mcTrialPosition
      runMcTrialPositioning(Number((current + delta).toFixed(2)))
    }, 150)
    return () => {
      if (jogTickRef.current) clearInterval(jogTickRef.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mcTrialJogDirection, mcTrialServoOn, jogSpeed])

  const handleEnd = () => {
    incrementClickCount()
    endMcTrial()
    closeDialog('mcTrialWarning')
    closeTab('tab-scr-m-04')
  }

  return (
    <div className="ss-mctrial-editor">
      <div className="ss-mctrial-header">
        <label>対象軸</label>
        <select className="ss-cell-input" value={axisId} onChange={(e) => setMcTrialAxis(e.target.value)}>
          {mockAxes.map((a) => (
            <option key={a.id} value={a.id}>{a.name}（軸番号{a.axisNumber}）</option>
          ))}
        </select>
        <div style={{ flex: 1 }} />
        <button className="ss-dlg-btn" onClick={handleEnd}>MC試運転を終了する</button>
      </div>

      <div className="ss-mctrial-body">
        <div className="ss-mctrial-monitor">
          <div className="ss-explorer-filter">ステータスモニタ</div>
          <div className="ss-form-row"><label>正方向限界入力</label><span className={mockMcSensorInputs.posLimit ? 'ss-io-on' : 'ss-io-off'}>{mockMcSensorInputs.posLimit ? 'ON' : 'OFF'}</span></div>
          <div className="ss-form-row"><label>負方向限界入力</label><span className={mockMcSensorInputs.negLimit ? 'ss-io-on' : 'ss-io-off'}>{mockMcSensorInputs.negLimit ? 'ON' : 'OFF'}</span></div>
          <div className="ss-form-row"><label>即停止入力</label><span className={mockMcSensorInputs.immediateStop ? 'ss-io-on' : 'ss-io-off'}>{mockMcSensorInputs.immediateStop ? 'ON' : 'OFF'}</span></div>
          <div className="ss-form-row"><label>原点近傍入力</label><span className={mockMcSensorInputs.originProximity ? 'ss-io-on' : 'ss-io-off'}>{mockMcSensorInputs.originProximity ? 'ON' : 'OFF'}</span></div>
          <div className="ss-form-row"><label>原点入力</label><span className={mockMcSensorInputs.origin ? 'ss-io-on' : 'ss-io-off'}>{mockMcSensorInputs.origin ? 'ON' : 'OFF'}</span></div>
          <div className="ss-form-row"><label>現在位置（指令）</label><span>{mcTrialPosition.toFixed(2)} {axis.unit}</span></div>
          <div className="ss-form-row"><label>現在位置（フィードバック）</label><span>{mcTrialPosition.toFixed(2)} {axis.unit}</span></div>
          <div className="ss-form-row"><label>軸ステータス</label>
            <span>
              {mcTrialHoming ? '原点復帰中' : mcTrialJogDirection ? '連続動作中' : mcTrialHomed ? '原点確定' : mcTrialServoOn ? '軸起動準備完了' : '停止中'}
            </span>
          </div>
          <div className="ss-form-row"><label>サーボドライバ状態</label><span>{mcTrialServoOn ? 'サーボON' : 'サーボOFF'}</span></div>

          <div className="ss-explorer-filter" style={{ marginTop: 8 }}>モーション異常一覧</div>
          {mockMcMotionFaults.length === 0 ? (
            <div className="ss-output-muted">異常はありません。</div>
          ) : (
            <ul style={{ margin: '4px 0', paddingLeft: 16 }}>
              {mockMcMotionFaults.map((f) => (
                <li key={f.id} style={{ cursor: 'pointer' }} onClick={() => setSelectedFaultId(f.id)}>
                  {f.message}
                </li>
              ))}
            </ul>
          )}
          {selectedFaultId && (
            <div className="ss-ts-detail-body">
              <div className="ss-form-row"><label>詳細</label><span>{mockMcMotionFaults.find((f) => f.id === selectedFaultId)?.detail}</span></div>
              <div className="ss-form-row"><label>対策</label><span>{mockMcMotionFaults.find((f) => f.id === selectedFaultId)?.countermeasure}</span></div>
              <button className="ss-dlg-btn" onClick={() => setSelectedFaultId(null)}>異常解除</button>
            </div>
          )}
        </div>

        <div className="ss-mctrial-trial">
          <div className="ss-mctrial-common">
            <button
              className={`ss-dlg-btn ${mcTrialServoOn ? 'primary' : ''}`}
              onClick={() => {
                incrementClickCount()
                setMcTrialServoOn(!mcTrialServoOn)
              }}
            >
              {mcTrialServoOn ? 'サーボOFF' : 'サーボON'}
            </button>
            <button className="ss-dlg-btn" onClick={() => setMcTrialJog(null)}>減速停止</button>
          </div>

          <div className="ss-tasksettings-nav">
            <button className={tab === 'jog' ? 'active' : ''} onClick={() => setTab('jog')}>ジョグ送り</button>
            <button className={tab === 'absolute' ? 'active' : ''} onClick={() => setTab('absolute')}>絶対値位置決め</button>
            <button className={tab === 'relative' ? 'active' : ''} onClick={() => setTab('relative')}>相対値位置決め</button>
            <button className={tab === 'home' ? 'active' : ''} onClick={() => setTab('home')}>原点復帰</button>
          </div>

          <div className="ss-tasksettings-form" style={{ maxWidth: 420 }}>
            {tab === 'jog' && (
              <>
                <div className="ss-form-row"><label>目標速度</label><input className="ss-cell-input" type="number" value={jogSpeed} onChange={(e) => setJogSpeed(Number(e.target.value))} /></div>
                <div className="ss-form-row"><label>加速度</label><input className="ss-cell-input" type="number" value={jogAccel} onChange={(e) => setJogAccel(Number(e.target.value))} /></div>
                <div className="ss-form-row"><label>減速度</label><input className="ss-cell-input" type="number" value={jogDecel} onChange={(e) => setJogDecel(Number(e.target.value))} /></div>
                <div className="ss-form-row"><label></label><button className="ss-dlg-btn">適用</button></div>
                <div className="ss-form-row">
                  <label></label>
                  <button
                    className={`ss-dlg-btn ${mcTrialJogDirection === 'bwd' ? 'primary' : ''}`}
                    disabled={!mcTrialServoOn}
                    onMouseDown={() => setMcTrialJog('bwd')}
                    onMouseUp={() => setMcTrialJog(null)}
                    onMouseLeave={() => {
                      if (useAppStore.getState().mcTrialJogDirection === 'bwd') setMcTrialJog(null)
                    }}
                  >
                    ◀ 左回転（押し続け）
                  </button>
                  <button
                    className={`ss-dlg-btn ${mcTrialJogDirection === 'fwd' ? 'primary' : ''}`}
                    disabled={!mcTrialServoOn}
                    onMouseDown={() => setMcTrialJog('fwd')}
                    onMouseUp={() => setMcTrialJog(null)}
                    onMouseLeave={() => {
                      if (useAppStore.getState().mcTrialJogDirection === 'fwd') setMcTrialJog(null)
                    }}
                  >
                    右回転（押し続け） ▶
                  </button>
                </div>
                {!mcTrialServoOn && <div className="ss-output-muted">サーボONにしてから操作してください。</div>}
              </>
            )}
            {tab === 'absolute' && (
              <>
                <div className="ss-form-row"><label>目標位置</label><input className="ss-cell-input" type="number" value={targetPos} onChange={(e) => setTargetPos(Number(e.target.value))} /></div>
                <div className="ss-form-row"><label>目標速度</label><input className="ss-cell-input" type="number" defaultValue={100} /></div>
                <div className="ss-form-row"><label>加速度／減速度／ジャーク</label><input className="ss-cell-input" type="number" defaultValue={1000} /></div>
                <div className="ss-form-row"><label></label><button className="ss-dlg-btn">適用</button></div>
                <div className="ss-form-row">
                  <label></label>
                  <button
                    className="ss-dlg-btn primary"
                    disabled={!mcTrialServoOn}
                    onClick={() => {
                      incrementClickCount()
                      runMcTrialPositioning(targetPos)
                    }}
                  >
                    動作開始
                  </button>
                </div>
              </>
            )}
            {tab === 'relative' && (
              <>
                <div className="ss-form-row"><label>目標移動距離</label><input className="ss-cell-input" type="number" value={targetDist} onChange={(e) => setTargetDist(Number(e.target.value))} /></div>
                <div className="ss-form-row"><label>目標速度</label><input className="ss-cell-input" type="number" defaultValue={100} /></div>
                <div className="ss-form-row"><label>加速度／減速度／ジャーク</label><input className="ss-cell-input" type="number" defaultValue={1000} /></div>
                <div className="ss-form-row"><label></label><button className="ss-dlg-btn">適用</button></div>
                <div className="ss-form-row">
                  <label></label>
                  <button
                    className="ss-dlg-btn primary"
                    disabled={!mcTrialServoOn}
                    onClick={() => {
                      incrementClickCount()
                      runMcTrialPositioning(mcTrialPosition + targetDist)
                    }}
                  >
                    動作開始
                  </button>
                </div>
              </>
            )}
            {tab === 'home' && (
              <>
                <div className="ss-form-row"><label></label><button className="ss-dlg-btn">原点復帰設定（軸設定へ）</button></div>
                <div className="ss-form-row"><label></label><button className="ss-dlg-btn">設定パラメータの適用</button></div>
                <div className="ss-form-row">
                  <label></label>
                  <button
                    className="ss-dlg-btn primary"
                    disabled={!mcTrialServoOn || mcTrialHoming}
                    onClick={() => {
                      incrementClickCount()
                      runMcTrialHoming()
                    }}
                  >
                    原点復帰開始
                  </button>
                </div>
                {mcTrialHoming && <div className="ss-sync-status-msg">原点復帰動作中...</div>}
                {mcTrialHomed && !mcTrialHoming && <div className="ss-sync-status-msg">原点確定しました。</div>}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
