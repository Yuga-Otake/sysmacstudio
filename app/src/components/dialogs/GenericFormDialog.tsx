import { useState } from 'react'
import { Modal } from './Modal'
import { useDialogStore, type DialogId } from '../../state/useDialogStore'

// 共通パターン1: 汎用フォームダイアログ。
// フィールド定義（label/type/options）を渡すと描画される。低頻度の設定ダイアログはこれで量産する。
// バッチ3a（指示書07-3a）で新設。

export type GenericFieldType = 'text' | 'number' | 'select' | 'checkbox' | 'readonly' | 'password'

export interface GenericField {
  key: string
  label: string
  type: GenericFieldType
  options?: string[] // type === 'select' 用
  defaultValue?: string | number | boolean
  hint?: string
  min?: number
  max?: number
}

export interface GenericFormDialogProps {
  id: DialogId
  title: string
  fields: GenericField[]
  width?: number
  hint?: string
  okLabel?: string
  cancelLabel?: string
  extraButtons?: { label: string; onClick: (values: Record<string, string | number | boolean>) => void }[]
  onOk?: (values: Record<string, string | number | boolean>) => void
  onCancel?: () => void
}

function initialValues(fields: GenericField[]): Record<string, string | number | boolean> {
  const v: Record<string, string | number | boolean> = {}
  fields.forEach((f) => {
    if (f.defaultValue !== undefined) {
      v[f.key] = f.defaultValue
      return
    }
    if (f.type === 'checkbox') v[f.key] = false
    else if (f.type === 'number') v[f.key] = 0
    else if (f.type === 'select') v[f.key] = f.options?.[0] ?? ''
    else v[f.key] = ''
  })
  return v
}

export function GenericFormDialog({
  id,
  title,
  fields,
  width = 480,
  hint,
  okLabel = 'OK',
  cancelLabel = 'キャンセル',
  extraButtons,
  onOk,
  onCancel,
}: GenericFormDialogProps) {
  const closeDialog = useDialogStore((s) => s.closeDialog)
  const [values, setValues] = useState<Record<string, string | number | boolean>>(() => initialValues(fields))

  const update = (key: string, value: string | number | boolean) => {
    setValues((prev) => ({ ...prev, [key]: value }))
  }

  const handleCancel = () => {
    onCancel?.()
    closeDialog(id)
  }
  const handleOk = () => {
    onOk?.(values)
    closeDialog(id)
  }

  return (
    <Modal
      id={id}
      title={title}
      width={width}
      onClose={onCancel}
      footer={
        <>
          {extraButtons?.map((b) => (
            <button key={b.label} className="ss-dlg-btn" onClick={() => b.onClick(values)}>
              {b.label}
            </button>
          ))}
          <button className="ss-dlg-btn" onClick={handleCancel}>
            {cancelLabel}
          </button>
          <button className="ss-dlg-btn primary" onClick={handleOk}>
            {okLabel}
          </button>
        </>
      }
    >
      {hint && <div className="ss-dlg-hint" style={{ marginBottom: 8 }}>{hint}</div>}
      {fields.map((f) => (
        <div key={f.key} className={f.type === 'checkbox' ? 'ss-dlg-check-row' : 'ss-dlg-row'}>
          {f.type === 'checkbox' ? (
            <>
              <input
                type="checkbox"
                id={`gf-${id}-${f.key}`}
                checked={Boolean(values[f.key])}
                onChange={(e) => update(f.key, e.target.checked)}
              />
              <label htmlFor={`gf-${id}-${f.key}`} style={{ width: 'auto' }}>
                {f.label}
              </label>
            </>
          ) : (
            <>
              <label>{f.label}</label>
              {f.type === 'select' ? (
                <select value={String(values[f.key])} onChange={(e) => update(f.key, e.target.value)}>
                  {(f.options ?? []).map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              ) : f.type === 'readonly' ? (
                <span>{String(values[f.key])}</span>
              ) : (
                <input
                  type={f.type === 'password' ? 'password' : f.type === 'number' ? 'number' : 'text'}
                  min={f.min}
                  max={f.max}
                  value={String(values[f.key])}
                  onChange={(e) => update(f.key, f.type === 'number' ? Number(e.target.value) : e.target.value)}
                />
              )}
            </>
          )}
          {f.hint && <div className="ss-dlg-hint">{f.hint}</div>}
        </div>
      ))}
    </Modal>
  )
}
