import { useEffect, useRef } from 'react'
import { useAppStore } from '../state/useAppStore'
import { mockPlaybackChangePoints, mockPlaybackVarLog } from '../data/mockProject'
import { PanelHeader } from './PanelHeader'

function formatTime(sec: number): string {
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${m}:${s.toString().padStart(2, '0')}`
}

// DLG-P-06(プレイバック操作ダイアログボックス) + SCR-P-01(プレイバックデータ検索ウィンドウ)。
// UC-P06/P08/P09準拠。プレイバック開始後にフローティングパネルとして自動表示される。
export function PlaybackPanel() {
  const playbackMode = useAppStore((s) => s.playbackMode)
  const playbackPlaying = useAppStore((s) => s.playbackPlaying)
  const playbackTimeSec = useAppStore((s) => s.playbackTimeSec)
  const playbackDurationSec = useAppStore((s) => s.playbackDurationSec)
  const setPlaybackPlaying = useAppStore((s) => s.setPlaybackPlaying)
  const seekPlayback = useAppStore((s) => s.seekPlayback)
  const stepPlaybackFrame = useAppStore((s) => s.stepPlaybackFrame)
  const stopPlayback = useAppStore((s) => s.stopPlayback)
  const incrementClickCount = useAppStore((s) => s.incrementClickCount)

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    if (!playbackMode) return
    if (playbackPlaying) {
      timerRef.current = setInterval(() => {
        const { playbackTimeSec: t, playbackDurationSec: d } = useAppStore.getState()
        if (t >= d) {
          setPlaybackPlaying(false)
          return
        }
        seekPlayback(t + 1)
      }, 300)
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [playbackMode, playbackPlaying, seekPlayback, setPlaybackPlaying])

  if (!playbackMode) return null

  const jumpToChangePoint = (t: number) => {
    incrementClickCount()
    seekPlayback(t)
  }

  return (
    <div className="ss-playback-panel">
      <div className="ss-playback-transport">
        <PanelHeader title="プレイバック操作" />
        <div className="ss-playback-transport-body">
          <div className="ss-output-muted" style={{ marginBottom: 6 }}>
            {mockPlaybackVarLog.fileName}（ハッシュコード {mockPlaybackVarLog.programHash}）
          </div>
          <div className="ss-playback-controls">
            <button
              className="ss-dlg-btn"
              onClick={() => {
                incrementClickCount()
                stepPlaybackFrame(-1)
              }}
            >
              ◀◀ コマ送り戻し
            </button>
            <button
              className="ss-dlg-btn primary"
              onClick={() => {
                incrementClickCount()
                setPlaybackPlaying(!playbackPlaying)
              }}
            >
              {playbackPlaying ? '⏸ 一時停止' : '▶ 再生'}
            </button>
            <button
              className="ss-dlg-btn"
              onClick={() => {
                incrementClickCount()
                stepPlaybackFrame(1)
              }}
            >
              コマ送り ▶▶
            </button>
          </div>
          <div className="ss-playback-seek">
            <span>{formatTime(playbackTimeSec)}</span>
            <input
              type="range"
              min={0}
              max={playbackDurationSec}
              value={playbackTimeSec}
              onChange={(e) => seekPlayback(Number(e.target.value))}
              style={{ flex: 1 }}
            />
            <span>{formatTime(playbackDurationSec)}</span>
          </div>
          <div className="ss-form-row" style={{ marginTop: 6 }}>
            <label></label>
            <button
              className="ss-dlg-btn"
              onClick={() => {
                incrementClickCount()
                stopPlayback()
              }}
            >
              プレイバックを終了
            </button>
          </div>
        </div>
      </div>

      <div className="ss-playback-search">
        <PanelHeader title="プレイバックデータ検索ウィンドウ" />
        <div className="ss-build-grid-wrap" style={{ maxHeight: 220 }}>
          <table className="ss-build-grid">
            <thead>
              <tr>
                <th>時刻</th>
                <th>変数名</th>
                <th>変化前</th>
                <th>変化後</th>
              </tr>
            </thead>
            <tbody>
              {mockPlaybackChangePoints.map((cp) => (
                <tr key={cp.id} onClick={() => jumpToChangePoint(cp.timeSec)} style={{ cursor: 'pointer' }}>
                  <td>{formatTime(cp.timeSec)}</td>
                  <td>{cp.varName}</td>
                  <td>{cp.fromValue}</td>
                  <td>{cp.toValue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="ss-output-muted" style={{ padding: '4px 6px' }}>行をクリックするとその時刻にシークします。</div>
      </div>
    </div>
  )
}
