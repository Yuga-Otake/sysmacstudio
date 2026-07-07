import { useEffect, useRef, useState } from 'react'
import { useAppStore } from '../state/useAppStore'

const HISTORY_LEN = 40

interface DeployTarget {
  id: string
  name: string
  kind: 'ローカル' | 'IPC' | 'コンテナ'
  status: 'idle' | 'deployed'
}

function randWalk(prev: number, min: number, max: number, step: number): number {
  const next = prev + (Math.random() - 0.5) * step
  return Math.min(max, Math.max(min, next))
}

export function SoftPlcPanel() {
  const simState = useAppStore((s) => s.simState)
  const runtimeRunning = simState === 'running'

  const [scanHistory, setScanHistory] = useState<number[]>(() => Array.from({ length: HISTORY_LEN }, () => 1.0))
  const [cpu, setCpu] = useState(4)
  const [mem, setMem] = useState(18)
  const [targets, setTargets] = useState<DeployTarget[]>([
    { id: 't-local', name: 'localhost (Windows Native)', kind: 'ローカル', status: 'idle' },
    { id: 't-ipc', name: 'IPC-EDGE-01 (産業用PC)', kind: 'IPC', status: 'idle' },
    { id: 't-container', name: 'softplc-runtime:latest (Docker)', kind: 'コンテナ', status: 'idle' },
  ])
  const [selectedTarget, setSelectedTarget] = useState('t-local')
  const tickRef = useRef(0)

  useEffect(() => {
    if (!runtimeRunning) {
      // 停止時は緩やかにアイドル値へ戻す
      setCpu(4)
      setMem(18)
      return
    }
    const interval = setInterval(() => {
      tickRef.current += 1
      setScanHistory((prev) => {
        const base = 1.0 + Math.sin(tickRef.current / 6) * 0.15
        const jitter = (Math.random() - 0.5) * 0.25
        const spike = tickRef.current % 17 === 0 ? Math.random() * 1.2 : 0
        const next = Math.max(0.2, base + jitter + spike)
        return [...prev.slice(1), next]
      })
      setCpu((c) => randWalk(c, 8, 42, 6))
      setMem((m) => randWalk(m, 20, 55, 3))
    }, 400)
    return () => clearInterval(interval)
  }, [runtimeRunning])

  useEffect(() => {
    setTargets((prev) =>
      prev.map((t) => (t.id === selectedTarget ? { ...t, status: runtimeRunning ? 'deployed' : t.status } : t)),
    )
    if (!runtimeRunning) {
      setTargets((prev) => prev.map((t) => ({ ...t, status: 'idle' })))
    }
  }, [runtimeRunning, selectedTarget])

  const startSimulation = useAppStore((s) => s.startSimulation)
  const stopSimulation = useAppStore((s) => s.stopSimulation)

  const maxScan = Math.max(2, ...scanHistory)
  const graphW = 260
  const graphH = 60
  const points = scanHistory
    .map((v, i) => {
      const x = (i / (HISTORY_LEN - 1)) * graphW
      const y = graphH - (v / maxScan) * graphH
      return `${x.toFixed(1)},${y.toFixed(1)}`
    })
    .join(' ')

  const avgScan = scanHistory.reduce((a, b) => a + b, 0) / scanHistory.length
  const maxScanVal = Math.max(...scanHistory)

  return (
    <div className="ss-softplc-panel">
      <div className="ss-softplc-col ss-softplc-status">
        <div className="ss-softplc-section-title">ランタイム状態</div>
        <div className="ss-cs-row">
          <span className="ss-cs-label">状態</span>
          <span className={runtimeRunning ? 'ss-status-run' : 'ss-status-prg'}>
            {runtimeRunning ? '● RUNNING' : '○ STOPPED'}
          </span>
        </div>
        <div className="ss-cs-row">
          <span className="ss-cs-label">デプロイ先</span>
          <span>{targets.find((t) => t.id === selectedTarget)?.name}</span>
        </div>
        <div className="ss-softplc-buttons">
          <button className="ss-iomap-btn" disabled={runtimeRunning} onClick={startSimulation}>
            ▶ 開始
          </button>
          <button className="ss-iomap-btn" disabled={!runtimeRunning} onClick={stopSimulation}>
            ■ 停止
          </button>
        </div>

        <div className="ss-softplc-section-title">CPU / メモリ使用率</div>
        <div className="ss-softplc-meter-row">
          <span className="ss-softplc-meter-label">CPU</span>
          <div className="ss-softplc-meter-track">
            <div className="ss-softplc-meter-fill" style={{ width: `${cpu}%` }} />
          </div>
          <span className="ss-softplc-meter-value">{cpu.toFixed(0)}%</span>
        </div>
        <div className="ss-softplc-meter-row">
          <span className="ss-softplc-meter-label">MEM</span>
          <div className="ss-softplc-meter-track">
            <div className="ss-softplc-meter-fill mem" style={{ width: `${mem}%` }} />
          </div>
          <span className="ss-softplc-meter-value">{mem.toFixed(0)}%</span>
        </div>
      </div>

      <div className="ss-softplc-col ss-softplc-scan">
        <div className="ss-softplc-section-title">
          スキャンタイム推移 (平均 {avgScan.toFixed(2)} ms / 最大 {maxScanVal.toFixed(2)} ms)
        </div>
        <svg className="ss-softplc-graph" viewBox={`0 0 ${graphW} ${graphH}`} width={graphW} height={graphH}>
          <line x1="0" y1={graphH - 1} x2={graphW} y2={graphH - 1} stroke="var(--ss-border)" strokeWidth="1" />
          <polyline
            points={points}
            fill="none"
            stroke={runtimeRunning ? 'var(--ss-ladder-on)' : 'var(--ss-text-muted)'}
            strokeWidth="1.5"
          />
        </svg>
      </div>

      <div className="ss-softplc-col ss-softplc-targets">
        <div className="ss-softplc-section-title">デプロイ先一覧</div>
        <div className="ss-softplc-target-list">
          {targets.map((t) => (
            <label key={t.id} className={`ss-softplc-target-item ${selectedTarget === t.id ? 'selected' : ''}`}>
              <input
                type="radio"
                name="softplc-target"
                checked={selectedTarget === t.id}
                onChange={() => setSelectedTarget(t.id)}
              />
              <span className="ss-softplc-target-kind">{t.kind}</span>
              <span className="ss-softplc-target-name">{t.name}</span>
              <span className={`ss-softplc-target-status ${t.status}`}>
                {t.status === 'deployed' ? '稼働中' : '待機'}
              </span>
            </label>
          ))}
        </div>
      </div>
    </div>
  )
}
