import { useState } from 'react'
import { Modal } from './Modal'
import { GenericFormDialog } from './GenericFormDialog'
import { FileSelectDialog } from './FileSelectDialog'
import { useDialogStore } from '../../state/useDialogStore'
import { mockOpcUaCertificates } from '../../data/mockProject'

// 指示書07-3a: OPC UA（Oドメイン）の証明書・セキュリティ・シミュレータ用サーバ関連ダイアログ群。
// UC-O03〜O11準拠。証明書関連は実データを扱わずモック表示で十分（gap-analysis.md記載方針）。

// DLG-O-03: サーバ証明書画面。UC-O03準拠。
export function OpcServerCertDialog() {
  const closeDialog = useDialogStore((s) => s.closeDialog)
  const openDialog = useDialogStore((s) => s.openDialog)
  const cert = mockOpcUaCertificates[0]
  return (
    <Modal
      id="opcServerCert"
      title="サーバ証明書"
      width={460}
      footer={
        <>
          <button className="ss-dlg-btn" onClick={() => openDialog('opcServerCertRegen')}>証明書の再生成</button>
          <button className="ss-dlg-btn" onClick={() => openDialog('opcServerCertExport')}>エクスポート</button>
          <button className="ss-dlg-btn primary" onClick={() => closeDialog('opcServerCert')}>閉じる</button>
        </>
      }
    >
      <div className="ss-dlg-row"><label>証明書名</label><span>{cert.name}</span></div>
      <div className="ss-dlg-row"><label>発行先</label><span>{cert.issuedTo}</span></div>
      <div className="ss-dlg-row"><label>有効期間開始</label><span>{cert.validFrom}</span></div>
      <div className="ss-dlg-row"><label>有効期間終了</label><span>{cert.validTo}</span></div>
      <div className="ss-dlg-row"><label>状態</label><span className="ss-severity-ok">有効</span></div>
    </Modal>
  )
}
// DLG-O-03a: サーバ証明書のエクスポートダイアログ。
export function OpcServerCertExportDialog() {
  return (
    <FileSelectDialog
      id="opcServerCertExport"
      title="サーバ証明書のエクスポート"
      mode="export"
      defaultFileName="OpcUaServerCert.der"
      filterLabel="証明書ファイル (*.der)"
      exportContent="-----BEGIN CERTIFICATE-----\n(mock server certificate data)\n-----END CERTIFICATE-----\n"
      exportMimeType="application/x-x509-ca-cert"
    />
  )
}
// DLG-O-03b: 証明書の再生成ダイアログ（サーバ証明書用）。
export function OpcServerCertRegenDialog() {
  const closeDialog = useDialogStore((s) => s.closeDialog)
  return (
    <Modal
      id="opcServerCertRegen"
      title="証明書の再生成"
      width={420}
      footer={
        <>
          <button className="ss-dlg-btn" onClick={() => closeDialog('opcServerCertRegen')}>キャンセル</button>
          <button className="ss-dlg-btn primary" onClick={() => closeDialog('opcServerCertRegen')}>再生成</button>
        </>
      }
    >
      <div className="ss-dlg-confirm-message">
        サーバ証明書を再生成します。再生成後、既存の証明書を信頼していたOPC UAクライアントは再度信頼設定が必要になります。よろしいですか？
      </div>
    </Modal>
  )
}

// DLG-O-04: クライアント認証画面。UC-O04/O05準拠。
function CertTrustListDialog({
  id,
  title,
  addDialogId,
}: {
  id: 'opcClientAuth' | 'opcIssuerAuth'
  title: string
  addDialogId: 'opcCertRegisterImport' | 'opcCrlRegisterImport'
}) {
  const closeDialog = useDialogStore((s) => s.closeDialog)
  const openDialog = useDialogStore((s) => s.openDialog)
  const trusted = [{ name: 'OpcClient_Line3.der', validTo: '2030-03-01' }]
  return (
    <Modal
      id={id}
      title={title}
      width={520}
      footer={<button className="ss-dlg-btn primary" onClick={() => closeDialog(id)}>閉じる</button>}
    >
      <div className="ss-dlg-section-title">信頼リスト</div>
      <table className="ss-vartable">
        <thead><tr><th>証明書名</th><th>有効期間終了</th></tr></thead>
        <tbody>
          {trusted.map((t) => (
            <tr key={t.name}><td>{t.name}</td><td>{t.validTo}</td></tr>
          ))}
        </tbody>
      </table>
      <div className="ss-dlg-row" style={{ marginTop: 8 }}>
        <label></label>
        <button className="ss-dlg-btn" onClick={() => openDialog('opcCertRegisterImport')}>追加登録</button>
      </div>
      <div className="ss-dlg-section-title">証明書失効リスト</div>
      <div className="ss-output-muted">登録されていません。</div>
      <div className="ss-dlg-row" style={{ marginTop: 8 }}>
        <label></label>
        <button className="ss-dlg-btn" onClick={() => openDialog(addDialogId === 'opcCrlRegisterImport' ? 'opcCrlRegisterImport' : 'opcCertRegisterImport')}>追加登録</button>
      </div>
    </Modal>
  )
}
export function OpcClientAuthDialog() {
  return <CertTrustListDialog id="opcClientAuth" title="クライアント認証" addDialogId="opcCrlRegisterImport" />
}
export function OpcIssuerAuthDialog() {
  return <CertTrustListDialog id="opcIssuerAuth" title="発行者認証" addDialogId="opcCertRegisterImport" />
}

// DLG-O-04a/DLG-O-05a: 証明書の追加登録ダイアログ（信頼リスト用、共用）。
export function OpcCertRegisterImportDialog() {
  return (
    <FileSelectDialog
      id="opcCertRegisterImport"
      title="証明書の追加登録"
      mode="import"
      filterLabel="証明書ファイル (*.der, *.crt, *.pem)"
    />
  )
}
// DLG-O-04b: 証明書失効リストの追加登録ダイアログ（クライアント認証用）。
export function OpcCrlRegisterImportDialog() {
  return (
    <FileSelectDialog
      id="opcCrlRegisterImport"
      title="証明書失効リストの追加登録"
      mode="import"
      filterLabel="証明書失効リストファイル (*.crl)"
    />
  )
}

// DLG-O-05: 発行者認証画面（OpcIssuerAuthDialogとして実装済み。CertTrustListDialog経由）。

// DLG-O-06: セキュリティ設定ダイアログ。UC-O06準拠。
export function OpcSecuritySettingsDialog() {
  const closeDialog = useDialogStore((s) => s.closeDialog)
  const openDialog = useDialogStore((s) => s.openDialog)
  const [users, setUsers] = useState([
    { id: 'u1', name: 'admin', role: 'Administrator' },
    { id: 'u2', name: 'operator1', role: 'Operator' },
  ])
  return (
    <Modal
      id="opcSecuritySettings"
      title="セキュリティ設定（OPC UA）"
      width={520}
      footer={<button className="ss-dlg-btn primary" onClick={() => closeDialog('opcSecuritySettings')}>閉じる</button>}
    >
      <table className="ss-vartable">
        <thead><tr><th>ユーザ名</th><th>ロール</th><th></th></tr></thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.role}</td>
              <td>
                <button className="ss-iomap-btn" onClick={() => openDialog('opcRoleChange')}>ロール変更</button>{' '}
                <button className="ss-iomap-btn" onClick={() => openDialog('opcPasswordChange')}>パスワード変更</button>{' '}
                <button className="ss-iomap-btn" onClick={() => setUsers((prev) => prev.filter((x) => x.id !== u.id))}>削除</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="ss-dlg-row" style={{ marginTop: 8 }}>
        <label></label>
        <button className="ss-dlg-btn" onClick={() => openDialog('opcUserAdd')}>追加登録</button>
      </div>
    </Modal>
  )
}
// DLG-O-06a: ユーザの追加ダイアログ。
export function OpcUserAddDialog() {
  return (
    <GenericFormDialog
      id="opcUserAdd"
      title="ユーザの追加"
      width={400}
      fields={[
        { key: 'name', label: 'ユーザ名', type: 'text' },
        { key: 'role', label: 'ロール', type: 'select', options: ['Administrator', 'Operator', 'Observer'] },
        { key: 'password', label: 'パスワード', type: 'password' },
      ]}
      okLabel="追加"
    />
  )
}
// DLG-O-06b: ロール変更ダイアログ。
export function OpcRoleChangeDialog() {
  return (
    <GenericFormDialog
      id="opcRoleChange"
      title="ロール変更"
      width={380}
      fields={[{ key: 'role', label: 'ロール', type: 'select', options: ['Administrator', 'Operator', 'Observer'] }]}
      okLabel="変更"
    />
  )
}
// DLG-O-06c: パスワードの変更ダイアログ。
export function OpcPasswordChangeDialog() {
  return (
    <GenericFormDialog
      id="opcPasswordChange"
      title="パスワードの変更"
      width={380}
      fields={[
        { key: 'newPassword', label: '新しいパスワード', type: 'password' },
        { key: 'confirmPassword', label: '確認', type: 'password' },
      ]}
      okLabel="変更"
    />
  )
}

// DLG-O-07a: 公開する名前空間を選択ダイアログ。UC-O07準拠。
export function OpcNamespaceSelectDialog() {
  const closeDialog = useDialogStore((s) => s.closeDialog)
  const [checked, setChecked] = useState<Set<string>>(new Set(['ns-global', 'ns-io']))
  const namespaces = [
    { id: 'ns-global', label: 'グローバル変数' },
    { id: 'ns-io', label: 'I/Oマップ変数' },
    { id: 'ns-motion', label: 'モーション制御変数' },
  ]
  const toggle = (id: string) => {
    setChecked((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }
  return (
    <Modal
      id="opcNamespaceSelect"
      title="公開する名前空間を選択"
      width={380}
      footer={
        <>
          <button className="ss-dlg-btn" onClick={() => closeDialog('opcNamespaceSelect')}>キャンセル</button>
          <button className="ss-dlg-btn primary" onClick={() => closeDialog('opcNamespaceSelect')}>OK</button>
        </>
      }
    >
      {namespaces.map((n) => (
        <div key={n.id} className="ss-dlg-check-row">
          <input type="checkbox" id={`ns-${n.id}`} checked={checked.has(n.id)} onChange={() => toggle(n.id)} />
          <label htmlFor={`ns-${n.id}`} style={{ width: 'auto' }}>{n.label}</label>
        </div>
      ))}
    </Modal>
  )
}
// DLG-O-07b: 公開するファンクションブロックインスタンスを選択ダイアログ。UC-O07準拠。
export function OpcFbInstanceSelectDialog() {
  const closeDialog = useDialogStore((s) => s.closeDialog)
  const [checked, setChecked] = useState<Set<string>>(new Set())
  const instances = ['FB_AlarmMonitor_0', 'FB_ConveyorControl_0', 'FB_ConveyorControl_1']
  const toggle = (id: string) => {
    setChecked((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }
  return (
    <Modal
      id="opcFbInstanceSelect"
      title="公開するファンクションブロックインスタンスを選択"
      width={420}
      footer={
        <>
          <button className="ss-dlg-btn" onClick={() => closeDialog('opcFbInstanceSelect')}>キャンセル</button>
          <button className="ss-dlg-btn primary" onClick={() => closeDialog('opcFbInstanceSelect')}>OK</button>
        </>
      }
    >
      {instances.map((n) => (
        <div key={n} className="ss-dlg-check-row">
          <input type="checkbox" id={`fbi-${n}`} checked={checked.has(n)} onChange={() => toggle(n)} />
          <label htmlFor={`fbi-${n}`} style={{ width: 'auto' }}>{n}</label>
        </div>
      ))}
    </Modal>
  )
}

// DLG-O-09: 稼働ログ画面。UC-O09/O10準拠。(推測) 列構成は仮仕様。
export function OpcEventLogDialog() {
  const closeDialog = useDialogStore((s) => s.closeDialog)
  const rows = [
    { at: '2026-07-06 09:00:12', category: 'サーバ', code: 'INFO-0001', message: 'OPC UAサーバを開始しました。' },
    { at: '2026-07-06 09:00:15', category: 'セッション', code: 'INFO-0010', message: 'クライアント接続を確立しました（192.168.250.20）。' },
    { at: '2026-07-06 09:12:40', category: 'セキュリティ', code: 'WARN-0031', message: '証明書の有効期限が90日以内に迫っています。' },
  ]
  return (
    <Modal
      id="opcEventLog"
      title="稼働ログ表示"
      width={640}
      footer={<button className="ss-dlg-btn primary" onClick={() => closeDialog('opcEventLog')}>閉じる</button>}
    >
      <table className="ss-build-grid">
        <thead><tr><th>発生日時</th><th>カテゴリ名</th><th>ログコード</th><th>メッセージ</th></tr></thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}><td>{r.at}</td><td>{r.category}</td><td>{r.code}</td><td>{r.message}</td></tr>
          ))}
        </tbody>
      </table>
      <div className="ss-dlg-hint">(推測) 列構成は一次資料未確認のため仮仕様（発生日時/カテゴリ名/ログコード/メッセージ）。</div>
    </Modal>
  )
}

// DLG-O-11a: シミュレータ用OPC UAサーバの公開変数選択ウィンドウ（ウィザード的）。UC-O11準拠。
export function OpcSimServerVarSelectDialog() {
  const closeDialog = useDialogStore((s) => s.closeDialog)
  const openDialog = useDialogStore((s) => s.openDialog)
  const [checked, setChecked] = useState<Set<string>>(new Set(['bMotorRun', 'rConveyorSpeed']))
  const vars = ['bMotorRun', 'bEStop', 'rConveyorSpeed', 'axis0_Pos']
  const toggle = (id: string) => {
    setChecked((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }
  return (
    <Modal
      id="opcSimServerVarSelect"
      title="シミュレータ用OPC UAサーバ - 公開変数選択"
      width={420}
      footer={
        <>
          <button className="ss-dlg-btn" onClick={() => closeDialog('opcSimServerVarSelect')}>キャンセル</button>
          <button
            className="ss-dlg-btn primary"
            onClick={() => {
              closeDialog('opcSimServerVarSelect')
              openDialog('opcSimServerEndpoint')
            }}
          >
            エンドポイント設定に進む
          </button>
        </>
      }
    >
      {vars.map((v) => (
        <div key={v} className="ss-dlg-check-row">
          <input type="checkbox" id={`simvar-${v}`} checked={checked.has(v)} onChange={() => toggle(v)} />
          <label htmlFor={`simvar-${v}`} style={{ width: 'auto' }}>{v}</label>
        </div>
      ))}
    </Modal>
  )
}
// DLG-O-11b: シミュレータ用OPC UAサーバのエンドポイント設定ウィンドウ。UC-O11準拠。
export function OpcSimServerEndpointDialog() {
  const closeDialog = useDialogStore((s) => s.closeDialog)
  const openDialog = useDialogStore((s) => s.openDialog)
  const [port, setPort] = useState(4841)
  return (
    <Modal
      id="opcSimServerEndpoint"
      title="シミュレータ用OPC UAサーバ - エンドポイント設定"
      width={420}
      footer={
        <>
          <button className="ss-dlg-btn" onClick={() => closeDialog('opcSimServerEndpoint')}>キャンセル</button>
          <button
            className="ss-dlg-btn primary"
            onClick={() => {
              closeDialog('opcSimServerEndpoint')
              openDialog('opcSimServerWindow', { port })
            }}
          >
            OPC UAサーバの使用開始
          </button>
        </>
      }
    >
      <div className="ss-dlg-row">
        <label>エンドポイント</label>
        <span className="ss-output-muted">opc.tcp://localhost:{port}</span>
      </div>
      <div className="ss-dlg-row">
        <label>ポートNo.</label>
        <input className="ss-cell-input" type="number" value={port} onChange={(e) => setPort(Number(e.target.value))} />
      </div>
    </Modal>
  )
}

// DLG-O-11c: シミュレータ用OPC UAサーバウィンドウ（稼働中メイン画面）。UC-O11準拠。
// 証明書管理・セキュリティは既存のDLG-O-03/DLG-O-06と同一構成のため流用する（(推測): 専用ウィンドウ内メニューの詳細不明のため簡易メニューで代替）。
export function OpcSimServerWindowDialog() {
  const closeDialog = useDialogStore((s) => s.closeDialog)
  const openDialog = useDialogStore((s) => s.openDialog)
  return (
    <Modal
      id="opcSimServerWindow"
      title="シミュレータ用OPC UAサーバ"
      width={460}
      footer={<button className="ss-dlg-btn primary" onClick={() => closeDialog('opcSimServerWindow')}>サーバを停止して閉じる</button>}
    >
      <div className="ss-dlg-row"><label>状態</label><span className="ss-severity-ok">稼働中</span></div>
      <div className="ss-dlg-row"><label>エンドポイント</label><span className="ss-output-muted">opc.tcp://localhost:4841</span></div>
      <div className="ss-dlg-row" style={{ marginTop: 8 }}>
        <label>証明書管理</label>
        <button className="ss-dlg-btn" onClick={() => openDialog('opcServerCert')}>サーバ証明書</button>
      </div>
      <div className="ss-dlg-row">
        <label>セキュリティ</label>
        <button className="ss-dlg-btn" onClick={() => openDialog('opcSecuritySettings')}>セキュリティ設定</button>
      </div>
      <div className="ss-dlg-hint" style={{ marginTop: 8 }}>
        (推測) シミュレータ用サーバウィンドウ内のメニュー構成は一次資料未確認のため、DLG-O-03/DLG-O-06と同一のダイアログを流用する簡易実装とした。
      </div>
    </Modal>
  )
}
