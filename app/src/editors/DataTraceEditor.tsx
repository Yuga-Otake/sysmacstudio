import { useEffect, useRef, useState } from 'react'
import { mockDataTraceTargets, type DataTraceTargetVar } from '../data/mockProject'
import { useAppStore } from '../state/useAppStore'

type TraceType = 'single' | 'continuous'
type SamplingKind = 'task' | 'time' | 'command'
type TraceState = 'idle' | 'waiting' | 'sampling' | 'done'

// SCR-S-01: データトレース設定・グラフ表示画面。UC-S04/S05準拠。
// (推測) グラフ表示・トリガ条件設定UIの詳細レイアウトは一次資料の読解範囲外のため独自設計。
// トリガ成立後、擬似データをSVG波形として流す簡易シミュレーションで実行結果を表現する。
export function DataTraceEditor() {
  const connectionState = useAppStore((s) => s.connectionState)
  const incrementClickCount = useAppStore((s) => s.incrementClickCount)
  const isOnline = connectionState !== 'offline'

  const [traceType, setTraceType] = useState<TraceType>('single')
  const [samplingKind, setSamplingKind] = useState<SamplingKind>('task')
  const [samplingCount, setSamplingCount] = useState(1000)
  const [triggerEnabled, setTriggerEnabled] = useState(true)
  const [triggerVar, setTriggerVar] = useState('bMotorRun')
  const [triggerCond, setTriggerCond] = useState('=TRUE')
  const [triggerRatio, setTriggerRatio] = useState(50)
  const [targets] = useState<DataTraceTargetVar[]>(mockDataTraceTargets)

  const [state, setState] = useState<TraceState>('idle')
  const [points, setPoints] = useState<number[][]>(() => targets.map(() => []))
  const tRef = useRef(0)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [])

  const runTrace = () => {
    incrementClickCount()
    if (!isOnline) return
    setState('waiting')
  }

  const triggerOn = () => {
    incrementClickCount()
    if (state !== 'waiting') return
    setState('sampling')
    tRef.current = 0
    setPoints(targets.map(() => []))
    timerRef.current = setInterval(() => {
      tRef.current += 1
      setPoints((prev) =>
        prev.map((series, i) => {
          const kind = targets[i].kind
          const next = [...series]
          if (kind === 'digital') {
            const v = tRef.current % 14 < 7 ? 1 : 0
            next.push(v)
          } else {
            const v = 50 + 45 * Math.sin(tRef.current / 4 + i)
            next.push(v)
          }
          return next
        }),
      )
      if (tRef.current >= 60) {
        if (timerRef.current) clearInterval(timerRef.current)
        setState('done')
      }
    }, 60)
  }

  const stopTrace = () => {
    incrementClickCount()
    if (timerRef.current) clearInterval(timerRef.current)
    setState('idle')
  }

  // UC-S05: データトレース結果のエクスポート（バッチ2積み残し対応）。
  // ブラウザのBlobダウンロードで実CSVを吐く（サンプル番号列＋各変数列）。
  const exportCsv = () => {
    incrementClickCount()
    const maxLen = Math.max(0, ...points.map((p) => p.length))
    const header = ['サンプル番号', ...targets.map((t) => t.varName)]
    const lines = [header.join(',')]
    for (let i = 0; i < maxLen; i++) {
      const row = [String(i), ...points.map((series) => (series[i] !== undefined ? String(series[i]) : ''))]
      lines.push(row.join(','))
    }
    const csv = '﻿' + lines.join('\r\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `datatrace_${new Date().toISOString().slice(0, 19).replace(/[-:T]/g, '')}.csv`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const renderChart = (series: DataTraceTargetVar, data: number[]) => {
    const w = 480
    const h = 46
    const isDigital = series.kind === 'digital'
    const maxLen = 60
    const path = data
      .map((v, i) => {
        const x = (i / maxLen) * w
        const y = isDigital ? (v ? 6 : h - 6) : h - (v / 100) * h
        return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`
      })
      .join(' ')
    return (
      <div key={series.id} className="ss-datatrace-chart-row">
        <div className="ss-datatrace-chart-label">
          <span className="ss-datatrace-color-dot" style={{ background: series.color }} />
          {series.varName}
        </div>
        <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="ss-datatrace-svg">
          <rect x={0} y={0} width={w} height={h} fill="var(--ss-grid-bg)" />
          {path && <path d={path} fill="none" stroke={series.color} strokeWidth={1.5} />}
        </svg>
        <div className="ss-datatrace-stats">
          最大 {series.max} / 最小 {series.min} / 平均 {series.avg}
        </div>
      </div>
    )
  }

  return (
    <div className="ss-datatrace-editor">
      <div className="ss-datatrace-config">
        <div className="ss-form-row">
          <label>トレースタイプ</label>
          <select className="ss-cell-input" value={traceType} onChange={(e) => setTraceType(e.target.value as TraceType)}>
            <option value="single">シングル</option>
            <option value="continuous">連続</option>
          </select>
        </div>
        <div className="ss-form-row">
          <label>サンプリング間隔</label>
          <select className="ss-cell-input" value={samplingKind} onChange={(e) => setSamplingKind(e.target.value as SamplingKind)}>
            <option value="task">指定タスク周期</option>
            <option value="time">指定時間</option>
            <option value="command">サンプリング命令</option>
          </select>
          {samplingKind === 'task' && <span className="ss-output-muted" style={{ marginLeft: 8 }}>プライマリ定周期タスク</span>}
        </div>
        {traceType === 'single' && (
          <div className="ss-form-row">
            <label>サンプリング数（100〜10000）</label>
            <input
              className="ss-cell-input"
              type="number"
              min={100}
              max={10000}
              value={samplingCount}
              onChange={(e) => setSamplingCount(Number(e.target.value))}
            />
          </div>
        )}

        <div className="ss-form-row">
          <label>トリガ条件を有効にする</label>
          <input type="checkbox" checked={triggerEnabled} onChange={(e) => setTriggerEnabled(e.target.checked)} />
        </div>
        {triggerEnabled && (
          <>
            <div className="ss-form-row">
              <label>トリガ変数名</label>
              <input className="ss-cell-input" value={triggerVar} onChange={(e) => setTriggerVar(e.target.value)} />
            </div>
            <div className="ss-form-row">
              <label>条件式</label>
              <input className="ss-cell-input" value={triggerCond} onChange={(e) => setTriggerCond(e.target.value)} />
            </div>
            <div className="ss-form-row">
              <label>トリガ後データ比率［%］</label>
              <input
                type="range"
                min={0}
                max={100}
                value={triggerRatio}
                onChange={(e) => setTriggerRatio(Number(e.target.value))}
              />
              <span style={{ marginLeft: 8 }}>{triggerRatio}%</span>
            </div>
          </>
        )}

        <div className="ss-form-row">
          <label></label>
          <button className="ss-dlg-btn" disabled={state === 'waiting' || state === 'sampling' || !isOnline} onClick={runTrace}>
            実行
          </button>
          <button className="ss-dlg-btn" disabled={state !== 'waiting'} onClick={triggerOn}>
            トリガON
          </button>
          <button className="ss-dlg-btn" disabled={state !== 'sampling' && state !== 'waiting'} onClick={stopTrace}>
            停止
          </button>
          <button className="ss-dlg-btn" disabled={points.every((p) => p.length === 0)} onClick={exportCsv}>
            トレース結果をエクスポート
          </button>
          {!isOnline && <span className="ss-output-muted" style={{ marginLeft: 8 }}>※実行にはオンライン接続が必要です</span>}
        </div>
        {state === 'waiting' && <div className="ss-sync-status-msg">トリガON待ち状態です（トリガ条件成立、または［トリガON］ボタンでサンプリング開始）。</div>}
        {state === 'sampling' && <div className="ss-sync-status-msg">サンプリング中...</div>}
      </div>

      <div className="ss-datatrace-graph">
        <div className="ss-explorer-filter" style={{ marginBottom: 4 }}>デジタルチャート／アナログチャート</div>
        {targets.map((t, i) => renderChart(t, points[i] ?? []))}
        {state === 'idle' && points.every((p) => p.length === 0) && (
          <div className="ss-output-muted">［実行］→［トリガON］でサンプリングを開始すると波形が表示されます。</div>
        )}
      </div>
    </div>
  )
}
