import { useState } from 'react'
import { mockAxisSettings, type AxisSettings } from '../data/mockProject'

type Category = 'basic' | 'unit' | 'motion' | 'limit'

const categories: { id: Category; label: string }[] = [
  { id: 'basic', label: '軸基本設定' },
  { id: 'unit', label: '単位変換設定' },
  { id: 'motion', label: '動作設定' },
  { id: 'limit', label: 'リミット設定' },
]

export function AxisSettingsEditor({ nodeId, label }: { nodeId: string; label: string }) {
  const initial = mockAxisSettings[nodeId]
  const [settings, setSettings] = useState<AxisSettings | undefined>(initial)
  const [category, setCategory] = useState<Category>('basic')

  if (!settings) {
    return <div className="ss-editor-placeholder-sub" style={{ padding: 12 }}>軸設定データがありません — 対象: {label}</div>
  }

  const update = (key: keyof AxisSettings, value: string | number | boolean) => {
    setSettings((prev) => (prev ? { ...prev, [key]: value } : prev))
  }

  return (
    <div className="ss-axissettings-editor">
      <div className="ss-axissettings-nav">
        {categories.map((c) => (
          <button key={c.id} className={category === c.id ? 'active' : ''} onClick={() => setCategory(c.id)}>
            {c.label}
          </button>
        ))}
      </div>
      <div className="ss-axissettings-form">
        <div className="ss-axissettings-title">
          {settings.name}（軸番号 {settings.axisNumber}）
        </div>
        {category === 'basic' && (
          <>
            <div className="ss-form-row">
              <label>実行タスク</label>
              <span>{settings.executionTask}</span>
            </div>
            <div className="ss-form-row">
              <label>軸の使用</label>
              <input type="checkbox" checked={settings.used} onChange={(e) => update('used', e.target.checked)} />
            </div>
            <div className="ss-form-row">
              <label>軸種別</label>
              <input className="ss-cell-input" value={settings.axisType} onChange={(e) => update('axisType', e.target.value)} />
            </div>
            <div className="ss-form-row">
              <label>制御機能</label>
              <input className="ss-cell-input" value={settings.controlFunction} onChange={(e) => update('controlFunction', e.target.value)} />
            </div>
            <div className="ss-form-row">
              <label>入力デバイス</label>
              <span>{settings.inputDevice}</span>
            </div>
            <div className="ss-form-row">
              <label>出力デバイス</label>
              <span>{settings.outputDevice}</span>
            </div>
            <div className="ss-form-row">
              <label>チャネル</label>
              <input className="ss-cell-input" value={settings.channel} onChange={(e) => update('channel', e.target.value)} />
            </div>
          </>
        )}
        {category === 'unit' && (
          <>
            <div className="ss-form-row">
              <label>表示単位</label>
              <input className="ss-cell-input" value={settings.displayUnit} onChange={(e) => update('displayUnit', e.target.value)} />
            </div>
            <div className="ss-form-row">
              <label>電子ギア比（分子: モータ1回転パルス数）</label>
              <input
                className="ss-cell-input"
                type="number"
                value={settings.gearRatioNumerator}
                onChange={(e) => update('gearRatioNumerator', Number(e.target.value))}
              />
            </div>
            <div className="ss-form-row">
              <label>電子ギア比（分母: 移動量）</label>
              <input
                className="ss-cell-input"
                type="number"
                value={settings.gearRatioDenominator}
                onChange={(e) => update('gearRatioDenominator', Number(e.target.value))}
              />
            </div>
          </>
        )}
        {category === 'motion' && (
          <>
            <div className="ss-form-row">
              <label>最大速度</label>
              <input
                className="ss-cell-input"
                type="number"
                value={settings.maxVelocity}
                onChange={(e) => update('maxVelocity', Number(e.target.value))}
              />
            </div>
            <div className="ss-form-row">
              <label>最大加速度</label>
              <input
                className="ss-cell-input"
                type="number"
                value={settings.maxAcceleration}
                onChange={(e) => update('maxAcceleration', Number(e.target.value))}
              />
            </div>
            <div className="ss-form-row">
              <label>最大減速度</label>
              <input
                className="ss-cell-input"
                type="number"
                value={settings.maxDeceleration}
                onChange={(e) => update('maxDeceleration', Number(e.target.value))}
              />
            </div>
            <div className="ss-form-row">
              <label>トルク警告値［％］</label>
              <input
                className="ss-cell-input"
                type="number"
                value={settings.torqueWarning}
                onChange={(e) => update('torqueWarning', Number(e.target.value))}
              />
            </div>
          </>
        )}
        {category === 'limit' && (
          <>
            <div className="ss-form-row">
              <label>ソフトウェアリミット（正方向）</label>
              <input
                className="ss-cell-input"
                type="number"
                value={settings.softLimitPositive}
                onChange={(e) => update('softLimitPositive', Number(e.target.value))}
              />
            </div>
            <div className="ss-form-row">
              <label>ソフトウェアリミット（負方向）</label>
              <input
                className="ss-cell-input"
                type="number"
                value={settings.softLimitNegative}
                onChange={(e) => update('softLimitNegative', Number(e.target.value))}
              />
            </div>
            <div className="ss-form-row">
              <label>位置偏差リミット</label>
              <input
                className="ss-cell-input"
                type="number"
                value={settings.positionDeviationLimit}
                onChange={(e) => update('positionDeviationLimit', Number(e.target.value))}
              />
            </div>
          </>
        )}
      </div>
    </div>
  )
}
