import { useState } from 'react'
import { mockOpcUaCertificates } from '../data/mockProject'
import { useAppStore } from '../state/useAppStore'
import { useDialogStore } from '../state/useDialogStore'

type Section = 'server' | 'endpoint' | 'certificates' | 'publish'

// SCR-O-01: OPC UAサーバ設定画面。UC-O01/O02準拠。
// ［サーバ機能設定］［エンドポイント設定］［実行ログ設定］はUC-O01/O02のスコープで実装。
// 証明書一覧タブはUC-O03スコープの簡易表示（gap-analysis.mdバッチ2実装メモの「エンドポイント設定・証明書一覧のタブ構成」準拠）。
export function OpcUaEditor() {
  const opcUaServerEnabled = useAppStore((s) => s.opcUaServerEnabled)
  const setOpcUaServerEnabled = useAppStore((s) => s.setOpcUaServerEnabled)
  const opcUaPortNo = useAppStore((s) => s.opcUaPortNo)
  const setOpcUaPortNo = useAppStore((s) => s.setOpcUaPortNo)
  const opcUaExecLogEnabled = useAppStore((s) => s.opcUaExecLogEnabled)
  const setOpcUaExecLogEnabled = useAppStore((s) => s.setOpcUaExecLogEnabled)
  const opcUaServerStatus = useAppStore((s) => s.opcUaServerStatus)
  const connectionState = useAppStore((s) => s.connectionState)
  const incrementClickCount = useAppStore((s) => s.incrementClickCount)
  const openDialog = useDialogStore((s) => s.openDialog)

  const [section, setSection] = useState<Section>('server')
  const isOnline = connectionState !== 'offline'

  return (
    <div className="ss-ctrlcfg-editor">
      <div className="ss-tasksettings-nav">
        <button className={section === 'server' ? 'active' : ''} onClick={() => setSection('server')}>サーバ機能設定</button>
        <button className={section === 'endpoint' ? 'active' : ''} onClick={() => setSection('endpoint')}>エンドポイント設定／実行ログ設定</button>
        <button className={section === 'certificates' ? 'active' : ''} onClick={() => setSection('certificates')}>証明書一覧</button>
        <button className={section === 'publish' ? 'active' : ''} onClick={() => setSection('publish')}>ネットワーク公開設定</button>
        <div style={{ flex: 1 }} />
        <button
          onClick={() => {
            incrementClickCount()
            openDialog('sync')
          }}
          disabled={!isOnline}
        >
          コントローラへ転送（同期）
        </button>
      </div>

      <div className="ss-tasksettings-body" style={{ overflow: 'auto' }}>
        {section === 'server' && (
          <div className="ss-tasksettings-form" style={{ maxWidth: 480 }}>
            <div className="ss-form-row">
              <label>サーバ機能設定</label>
              <select
                className="ss-cell-input"
                value={opcUaServerEnabled ? 'use' : 'notuse'}
                onChange={(e) => {
                  incrementClickCount()
                  setOpcUaServerEnabled(e.target.value === 'use')
                }}
              >
                <option value="notuse">使用しない</option>
                <option value="use">使用する</option>
              </select>
            </div>
            <div className="ss-form-row">
              <label>サーバステータス</label>
              <span>{opcUaServerStatus}</span>
            </div>
            {opcUaServerEnabled && (
              <div className="ss-output-muted">
                「使用する」に変更してダウンロードしただけでは機能は開始しません。転送後、コントローラの電源再投入（またはコントローラリセット）が必要です。
              </div>
            )}
          </div>
        )}

        {section === 'endpoint' && (
          <div className="ss-tasksettings-form" style={{ maxWidth: 520 }}>
            <div className="ss-form-row">
              <label>エンドポイント</label>
              <span className="ss-output-muted">opc.tcp://192.168.250.1:{opcUaPortNo}</span>
            </div>
            <div className="ss-form-row">
              <label>ポートNo.（1025〜65535）</label>
              <input
                className="ss-cell-input"
                type="number"
                min={1025}
                max={65535}
                disabled={!opcUaServerEnabled}
                value={opcUaPortNo}
                onChange={(e) => setOpcUaPortNo(Number(e.target.value))}
              />
            </div>
            <div className="ss-form-row">
              <label>実行ログ</label>
              <select
                className="ss-cell-input"
                disabled={!opcUaServerEnabled}
                value={opcUaExecLogEnabled ? 'on' : 'off'}
                onChange={(e) => setOpcUaExecLogEnabled(e.target.value === 'on')}
              >
                <option value="off">記録しない</option>
                <option value="on">記録する</option>
              </select>
            </div>
            {opcUaExecLogEnabled && (
              <>
                <div className="ss-form-row"><label>ログのファイル数（2〜100）</label><input className="ss-cell-input" type="number" defaultValue={24} min={2} max={100} /></div>
                <div className="ss-form-row"><label>ログのレコード数（100〜65,536）</label><input className="ss-cell-input" type="number" defaultValue={12000} min={100} max={65536} /></div>
              </>
            )}
            {!opcUaServerEnabled && (
              <div className="ss-output-muted">サーバ機能設定を「使用する」にすると編集できます。</div>
            )}
          </div>
        )}

        {section === 'certificates' && (
          <table className="ss-vartable">
            <thead>
              <tr>
                <th>証明書名</th>
                <th>発行先</th>
                <th>有効期間開始</th>
                <th>有効期間終了</th>
                <th>状態</th>
              </tr>
            </thead>
            <tbody>
              {mockOpcUaCertificates.map((c) => (
                <tr key={c.id}>
                  <td>{c.name}</td>
                  <td>{c.issuedTo}</td>
                  <td>{c.validFrom}</td>
                  <td>{c.validTo}</td>
                  <td>{c.status === 'ok' ? '有効' : c.status === 'expiring' ? '期限間近' : '期限切れ'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {section === 'publish' && (
          <div className="ss-tasksettings-form" style={{ maxWidth: 480 }}>
            <div className="ss-dlg-hint" style={{ marginBottom: 8 }}>
              OPC UAクライアントに公開するグローバル変数・ファンクションブロックインスタンスを選択します（UC-O07）。
            </div>
            <div className="ss-dlg-row">
              <label></label>
              <button
                className="ss-dlg-btn"
                onClick={() => {
                  incrementClickCount()
                  openDialog('opcNamespaceSelect')
                }}
              >
                公開する名前空間を選択
              </button>
            </div>
            <div className="ss-dlg-row">
              <label></label>
              <button
                className="ss-dlg-btn"
                onClick={() => {
                  incrementClickCount()
                  openDialog('opcFbInstanceSelect')
                }}
              >
                公開するファンクションブロックインスタンスを選択
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
