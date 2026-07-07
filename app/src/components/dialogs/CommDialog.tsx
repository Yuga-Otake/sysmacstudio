import { useState } from 'react'
import { Modal } from './Modal'
import { useAppStore } from '../../state/useAppStore'
import { useDialogStore } from '../../state/useDialogStore'

const connectionMethods = [
  'USB-直接接続',
  'Ethernet-直接接続',
  'USB-リモート接続',
  'Ethernet-HUB接続',
  'ネットワークブラウザ',
  '接続操作時に毎回選択',
]

// DLG-COMM: 通信設定ダイアログ
export function CommDialog() {
  const commSettings = useAppStore((s) => s.commSettings)
  const setCommSettings = useAppStore((s) => s.setCommSettings)
  const testCommConnection = useAppStore((s) => s.testCommConnection)
  const goOnline = useAppStore((s) => s.goOnline)
  const incrementClickCount = useAppStore((s) => s.incrementClickCount)
  const closeDialog = useDialogStore((s) => s.closeDialog)
  const openDialog = useDialogStore((s) => s.openDialog)

  // DLG-S-03（オンライン接続エラーメッセージ、UC-S03）の動作確認用トグル。
  // マニュアルにエラー発生条件の明記がないため、動作確認できるように手動トグルとして実装する。(推測)
  const [simulateFailure, setSimulateFailure] = useState(false)

  const needsIp = commSettings.connectionMethod === 'USB-リモート接続' || commSettings.connectionMethod === 'Ethernet-HUB接続'

  return (
    <Modal
      id="comm"
      title="通信設定"
      width={480}
      footer={
        <>
          <button className="ss-dlg-btn" onClick={() => closeDialog('comm')}>
            キャンセル
          </button>
          <button
            className="ss-dlg-btn primary"
            onClick={() => {
              incrementClickCount()
              if (simulateFailure) {
                closeDialog('comm')
                openDialog('confirm', {
                  title: 'オンライン接続エラー',
                  message: 'コントローラと接続できません。',
                  detail: 'ケーブルの接続、通信設定の内容、コントローラの電源投入状態を確認してください。（DLG-S-03、UC-S03。エラー文言は一次資料未確認のため汎用文言で代替）',
                  hideCancel: true,
                })
                return
              }
              goOnline()
              closeDialog('comm')
            }}
          >
            OK
          </button>
        </>
      }
    >
      <div className="ss-dlg-row">
        <label>接続方法</label>
        <select
          value={commSettings.connectionMethod}
          onChange={(e) => setCommSettings({ connectionMethod: e.target.value, lastTestResult: 'none' })}
        >
          {connectionMethods.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </div>
      {needsIp && (
        <div className="ss-dlg-row">
          <label>接続先IPアドレス</label>
          <input
            type="text"
            value={commSettings.remoteIp}
            onChange={(e) => setCommSettings({ remoteIp: e.target.value })}
            placeholder="192.168.250.1"
          />
        </div>
      )}
      <div className="ss-dlg-row">
        <label></label>
        <button
          className="ss-dlg-btn"
          onClick={() => {
            incrementClickCount()
            testCommConnection(simulateFailure)
          }}
        >
          通信テスト
        </button>
      </div>
      {commSettings.lastTestResult !== 'none' && (
        <div className={`ss-comm-test-result ${commSettings.lastTestResult}`}>
          {commSettings.lastTestResult === 'ok' ? '通信テストOK' : 'コントローラが見つかりません'}
        </div>
      )}
      <div className="ss-dlg-check-row">
        <input
          type="checkbox"
          checked={simulateFailure}
          onChange={(e) => setSimulateFailure(e.target.checked)}
          id="opt-simfail"
        />
        <label htmlFor="opt-simfail" style={{ width: 'auto' }}>
          接続失敗をシミュレートする（動作確認用トグル、DLG-S-03確認用）
        </label>
      </div>

      <div className="ss-dlg-section-title">オプション</div>
      <div className="ss-dlg-check-row">
        <input
          type="checkbox"
          checked={commSettings.checkSerialId}
          onChange={(e) => setCommSettings({ checkSerialId: e.target.checked })}
          id="opt-serial"
        />
        <label htmlFor="opt-serial" style={{ width: 'auto' }}>
          オンライン時にシリアルID確認を行う
        </label>
      </div>
      <div className="ss-dlg-check-row">
        <input
          type="checkbox"
          checked={commSettings.confirmForceRefresh}
          onChange={(e) => setCommSettings({ confirmForceRefresh: e.target.checked })}
          id="opt-force"
        />
        <label htmlFor="opt-force" style={{ width: 'auto' }}>
          オンライン終了後に強制値リフレッシュ確認を行う
        </label>
      </div>
      <div className="ss-dlg-row">
        <label>レスポンス監視時間(秒)</label>
        <input
          type="number"
          min={1}
          max={3600}
          value={commSettings.responseTimeout}
          onChange={(e) => setCommSettings({ responseTimeout: Number(e.target.value) })}
        />
      </div>
    </Modal>
  )
}
