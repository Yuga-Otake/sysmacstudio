import { useState } from 'react'
import { mockAxes, mockAxisGroupSettings, type AxisGroupSettings } from '../data/mockProject'
import { PanelHeader } from '../components/PanelHeader'
import { useDialogStore } from '../state/useDialogStore'
import { useAppStore } from '../state/useAppStore'

// SCR-M-02: 軸グループパラメータ設定。UC-M05準拠。
// バッチ3bで PlaceholderEditor から簡易フォームへ置換。左端アイコン列で
// 「軸グループ基本設定」「軸グループ動作設定」を切り替える単一ウィンドウ構成（UC-M05 B/C節準拠）。
type SubView = 'basic' | 'operation'

export function AxisGroupEditor({ nodeId }: { nodeId: string; label: string }) {
  const initial = mockAxisGroupSettings[nodeId] ?? mockAxisGroupSettings['axisgroup-0']
  const [settings, setSettings] = useState<AxisGroupSettings>(initial)
  const [subView, setSubView] = useState<SubView>('basic')
  const openDialog = useDialogStore((s) => s.openDialog)
  const incrementClickCount = useAppStore((s) => s.incrementClickCount)

  const update = (partial: Partial<AxisGroupSettings>) => setSettings((prev) => ({ ...prev, ...partial }))

  const toggleMember = (axisId: string) => {
    setSettings((prev) => {
      const has = prev.memberAxisIds.includes(axisId)
      return {
        ...prev,
        memberAxisIds: has ? prev.memberAxisIds.filter((id) => id !== axisId) : [...prev.memberAxisIds, axisId],
      }
    })
  }

  const handleMotionControlChange = (value: 'MC1' | 'MC2') => {
    update({ motionControl: value })
    // UC-M05 D節: モーション制御欄の変更時、構成軸のタスクも合わせて変更するか確認するダイアログ(DLG-M-04)を表示する。
    incrementClickCount()
    openDialog('axisGroupTaskChangeConfirm')
  }

  return (
    <div className="ss-camdata-editor">
      <div className="ss-camdata-props" style={{ minWidth: 160 }}>
        <PanelHeader title="設定項目" />
        <div className="ss-camdata-props-body">
          <div
            className={`ss-vartable-newrow ${subView === 'basic' ? 'selected' : ''}`}
            style={{ cursor: 'pointer', padding: '6px 8px' }}
            onClick={() => setSubView('basic')}
          >
            軸グループ基本設定
          </div>
          <div
            className={`ss-vartable-newrow ${subView === 'operation' ? 'selected' : ''}`}
            style={{ cursor: 'pointer', padding: '6px 8px' }}
            onClick={() => setSubView('operation')}
          >
            軸グループ動作設定
          </div>
        </div>
      </div>
      <div className="ss-camdata-main">
        {subView === 'basic' ? (
          <div className="ss-camdata-nodes">
            <PanelHeader title={`軸グループ基本設定 — ${settings.name}(${settings.groupNumber},${settings.motionControl})`} />
            <div className="ss-camdata-props-body">
              <div className="ss-form-row">
                <label>軸グループ番号</label>
                <span>{settings.groupNumber}</span>
              </div>
              <div className="ss-form-row">
                <label>軸グループ名</label>
                <input
                  className="ss-cell-input"
                  value={settings.name}
                  onChange={(e) => update({ name: e.target.value })}
                />
              </div>
              <div className="ss-form-row">
                <label>モーション制御（形NX701のみ）</label>
                <select
                  className="ss-cell-input"
                  value={settings.motionControl}
                  onChange={(e) => handleMotionControlChange(e.target.value as 'MC1' | 'MC2')}
                >
                  <option value="MC1">MC1: プライマリ定周期タスク</option>
                  <option value="MC2">MC2: 定周期タスク(優先度5)</option>
                </select>
              </div>
              <div className="ss-form-row">
                <label>使用・未使用</label>
                <select
                  className="ss-cell-input"
                  value={settings.used ? '使用' : '未使用'}
                  onChange={(e) => update({ used: e.target.value === '使用' })}
                >
                  <option value="使用">使用</option>
                  <option value="未使用">未使用</option>
                </select>
              </div>
              <div className="ss-form-row" style={{ alignItems: 'flex-start' }}>
                <label>軸構成</label>
                <div>
                  {mockAxes.map((a) => (
                    <div key={a.id} className="ss-dlg-check-row">
                      <input
                        type="checkbox"
                        id={`axgrp-member-${a.id}`}
                        checked={settings.memberAxisIds.includes(a.id)}
                        onChange={() => toggleMember(a.id)}
                      />
                      <label htmlFor={`axgrp-member-${a.id}`} style={{ width: 'auto' }}>
                        {a.name} (軸番号{a.axisNumber})
                      </label>
                    </div>
                  ))}
                </div>
              </div>
              <div className="ss-dlg-hint">
                モーション制御の選択を変更すると、構成軸の実行タスクも合わせて変更するかの確認ダイアログ（DLG-M-04）が表示されます。
              </div>
            </div>
          </div>
        ) : (
          <div className="ss-camdata-nodes">
            <PanelHeader title="軸グループ動作設定" />
            <div className="ss-camdata-props-body">
              <div className="ss-form-row">
                <label>補間速度</label>
                <input
                  className="ss-cell-input"
                  type="number"
                  value={settings.interpolationVelocity}
                  onChange={(e) => update({ interpolationVelocity: Number(e.target.value) })}
                />
              </div>
              <div className="ss-form-row">
                <label>補間加速度の最大値</label>
                <input
                  className="ss-cell-input"
                  type="number"
                  value={settings.interpolationAcceleration}
                  onChange={(e) => update({ interpolationAcceleration: Number(e.target.value) })}
                />
              </div>
              <div className="ss-form-row">
                <label>補間減速度の最大値</label>
                <input
                  className="ss-cell-input"
                  type="number"
                  value={settings.interpolationDeceleration}
                  onChange={(e) => update({ interpolationDeceleration: Number(e.target.value) })}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
