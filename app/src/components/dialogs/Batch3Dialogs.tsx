import { useState } from 'react'
import { Modal } from './Modal'
import { GenericFormDialog } from './GenericFormDialog'
import { FileSelectDialog } from './FileSelectDialog'
import { useDialogStore } from '../../state/useDialogStore'
import { useAppStore } from '../../state/useAppStore'
import {
  mockAxes,
  mockControllerEventLog,
} from '../../data/mockProject'

// 指示書07-3a（バッチ3a: 残ダイアログの一括実装）で追加した二次ダイアログ群。
// gap-analysis.mdバッチ3リスト（P3）の大半を、共通パターン（GenericFormDialog/FileSelectDialog/ConfirmDialog）に
// フィールド定義を与える形で実装する。実データを持たない項目はモック値・固定表示で代替する。

// ===================== バッチ2積み残し =====================

// DLG-O-08: OPC UAサーバステータス専用ダイアログ。UC-O01/O08準拠。
export function OpcServerStatusDialog() {
  const closeDialog = useDialogStore((s) => s.closeDialog)
  const opcUaServerStatus = useAppStore((s) => s.opcUaServerStatus)
  const opcUaServerEnabled = useAppStore((s) => s.opcUaServerEnabled)
  const opcUaPortNo = useAppStore((s) => s.opcUaPortNo)
  const connectionState = useAppStore((s) => s.connectionState)
  const resetControllerForOpcUa = useAppStore((s) => s.resetControllerForOpcUa)
  const incrementClickCount = useAppStore((s) => s.incrementClickCount)
  const isOnline = connectionState !== 'offline'

  return (
    <Modal
      id="opcServerStatus"
      title="サーバステータス（OPC UA）"
      width={460}
      footer={
        <button className="ss-dlg-btn primary" onClick={() => closeDialog('opcServerStatus')}>
          閉じる
        </button>
      }
    >
      <div className="ss-dlg-row">
        <label>サーバ機能設定</label>
        <span>{opcUaServerEnabled ? '使用する' : '使用しない'}</span>
      </div>
      <div className="ss-dlg-row">
        <label>サーバステータス</label>
        <span className={opcUaServerStatus === '稼働中' ? 'ss-severity-ok' : ''}>{opcUaServerStatus}</span>
      </div>
      <div className="ss-dlg-row">
        <label>エンドポイント</label>
        <span className="ss-output-muted">opc.tcp://192.168.250.1:{opcUaPortNo}</span>
      </div>
      <div className="ss-dlg-row">
        <label>接続クライアント数</label>
        <span>{opcUaServerStatus === '稼働中' ? 1 : 0}</span>
      </div>
      <div className="ss-dlg-row" style={{ marginTop: 4 }}>
        <label></label>
        <button
          className="ss-dlg-btn"
          disabled={!isOnline || !opcUaServerEnabled}
          onClick={() => {
            incrementClickCount()
            resetControllerForOpcUa()
          }}
        >
          再構築（コントローラリセット相当）
        </button>
      </div>
      {!isOnline && <div className="ss-dlg-hint">オフラインのためステータスは最後にオンライン接続した際の値です。</div>}
    </Modal>
  )
}

// DLG-S-02: イベントログビューア（オフライン再表示）。モックの保存済みログを開く形。UC-S02準拠。
export function EventLogViewerDialog() {
  const closeDialog = useDialogStore((s) => s.closeDialog)
  const [opened, setOpened] = useState(false)
  const [fileName, setFileName] = useState('')

  const openMockLog = () => {
    setFileName('EventLog_NX102_Line3_20260706.evl')
    setOpened(true)
  }

  return (
    <Modal
      id="eventLogViewer"
      title="イベントログビューア"
      width={760}
      footer={
        <button className="ss-dlg-btn primary" onClick={() => closeDialog('eventLogViewer')}>
          閉じる
        </button>
      }
    >
      {!opened ? (
        <div className="ss-dlg-hint" style={{ marginBottom: 8 }}>
          コントローラに接続していない状態でも、保存済みのイベントログファイルを開いて内容を確認できます（オフライン再表示）。
        </div>
      ) : null}
      {!opened ? (
        <button className="ss-dlg-btn" onClick={openMockLog}>
          保存済みログファイルを開く（モック）
        </button>
      ) : (
        <>
          <div className="ss-dlg-row">
            <label>ファイル</label>
            <span>{fileName}</span>
          </div>
          <div className="ss-build-grid-wrap" style={{ maxHeight: 320 }}>
            <table className="ss-build-grid">
              <thead>
                <tr>
                  <th>エントリ</th>
                  <th>日時</th>
                  <th>重要度</th>
                  <th>発生源</th>
                  <th>発生源詳細</th>
                  <th>イベント名</th>
                  <th>イベントコード</th>
                  <th>ユーザ名</th>
                </tr>
              </thead>
              <tbody>
                {mockControllerEventLog.map((row) => (
                  <tr key={row.id}>
                    <td>{row.entry}</td>
                    <td>{row.datetime}</td>
                    <td>{row.severity}</td>
                    <td>{row.source}</td>
                    <td>{row.sourceDetail}</td>
                    <td>{row.eventName}</td>
                    <td>{row.eventCode}</td>
                    <td>{row.userName}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </Modal>
  )
}

// ===================== Sドメイン: 低頻度ダイアログ（バッチ3） =====================

// DLG-S-07: コントローラ時計。UC-S08準拠。
export function CtrlClockDialog() {
  const closeDialog = useDialogStore((s) => s.closeDialog)
  const [ctrlTime, setCtrlTime] = useState(() => new Date().toLocaleString('ja-JP'))
  const [synced, setSynced] = useState(false)

  return (
    <Modal
      id="ctrlClock"
      title="コントローラ時計"
      width={420}
      footer={
        <>
          <button className="ss-dlg-btn" onClick={() => closeDialog('ctrlClock')}>閉じる</button>
          <button
            className="ss-dlg-btn primary"
            onClick={() => {
              setCtrlTime(new Date().toLocaleString('ja-JP'))
              setSynced(true)
            }}
          >
            パソコンと同期
          </button>
        </>
      }
    >
      <div className="ss-dlg-row">
        <label>パソコンの時刻</label>
        <span>{new Date().toLocaleString('ja-JP')}</span>
      </div>
      <div className="ss-dlg-row">
        <label>コントローラの時刻</label>
        <span>{ctrlTime}</span>
      </div>
      {synced && <div className="ss-sync-status-msg">コントローラの時刻をパソコンの時刻に同期しました。</div>}
    </Modal>
  )
}

// DLG-S-11: データプロテクト設定。UC-S09準拠。
export function DataProtectDialog() {
  return (
    <GenericFormDialog
      id="dataProtect"
      title="データプロテクトの設定・解除"
      width={420}
      hint="対象データ（プログラム/データ型/変数テーブル等）への書込・表示をパスワードで保護します。"
      fields={[
        { key: 'writeProtect', label: '書込プロテクトを設定する', type: 'checkbox', defaultValue: true },
        { key: 'displayProtect', label: '表示プロテクトを設定する', type: 'checkbox', defaultValue: false },
        { key: 'password', label: 'パスワード', type: 'password' },
        { key: 'passwordConfirm', label: 'パスワード（確認）', type: 'password' },
      ]}
    />
  )
}

// DLG-S-12/13/14: バックアップ/リストア/照合ダイアログ3種。UC-S10準拠。
// チェックボックス一覧＋実行ボタンの類似構成のため共通コンポーネント化する。
interface BackupItem {
  id: string
  label: string
}
const backupItems: BackupItem[] = [
  { id: 'program', label: 'プログラム' },
  { id: 'params', label: 'パラメータ（CPU・ユニット設定）' },
  { id: 'variables', label: '変数の値' },
  { id: 'motion', label: 'モーション制御設定' },
]

function BackupFamilyDialog({
  id,
  title,
  actionLabel,
  actionDoneMessage,
}: {
  id: 'backupDlg' | 'restoreDlg' | 'backupVerifyDlg'
  title: string
  actionLabel: string
  actionDoneMessage: string
}) {
  const closeDialog = useDialogStore((s) => s.closeDialog)
  const incrementClickCount = useAppStore((s) => s.incrementClickCount)
  const [checked, setChecked] = useState<Set<string>>(new Set(backupItems.map((i) => i.id)))
  const [running, setRunning] = useState(false)
  const [done, setDone] = useState(false)

  const toggle = (itemId: string) => {
    setChecked((prev) => {
      const next = new Set(prev)
      if (next.has(itemId)) next.delete(itemId)
      else next.add(itemId)
      return next
    })
  }

  const run = () => {
    incrementClickCount()
    setRunning(true)
    setTimeout(() => {
      setRunning(false)
      setDone(true)
    }, 700)
  }

  return (
    <Modal
      id={id}
      title={title}
      width={440}
      footer={
        <>
          <button className="ss-dlg-btn" onClick={() => closeDialog(id)}>閉じる</button>
          <button className="ss-dlg-btn primary" disabled={checked.size === 0 || running} onClick={run}>
            {actionLabel}
          </button>
        </>
      }
    >
      <div className="ss-dlg-hint" style={{ marginBottom: 8 }}>対象データを選択してください。</div>
      {backupItems.map((item) => (
        <div key={item.id} className="ss-dlg-check-row">
          <input
            type="checkbox"
            id={`${id}-${item.id}`}
            checked={checked.has(item.id)}
            onChange={() => toggle(item.id)}
          />
          <label htmlFor={`${id}-${item.id}`} style={{ width: 'auto' }}>{item.label}</label>
        </div>
      ))}
      {running && <div className="ss-sync-status-msg">実行中...</div>}
      {done && !running && <div className="ss-sync-status-msg">{actionDoneMessage}</div>}
    </Modal>
  )
}

export function BackupDialog() {
  return <BackupFamilyDialog id="backupDlg" title="コントローラのバックアップ" actionLabel="バックアップ" actionDoneMessage="バックアップが完了しました。" />
}
export function RestoreDialog() {
  return <BackupFamilyDialog id="restoreDlg" title="コントローラのリストア" actionLabel="リストア" actionDoneMessage="リストアが完了しました。" />
}
export function BackupVerifyDialog() {
  return <BackupFamilyDialog id="backupVerifyDlg" title="バックアップファイルの照合" actionLabel="照合" actionDoneMessage="照合が完了しました。相違はありませんでした。" />
}

// SCR-S-08: SDメモリカードウィンドウ。UC-S10準拠（オンライン時のみ）。
export function SdCardWindowDialog() {
  const closeDialog = useDialogStore((s) => s.closeDialog)
  const connectionState = useAppStore((s) => s.connectionState)
  const isOnline = connectionState !== 'offline'
  const mockFiles = [
    { name: 'AutoBackup', type: 'フォルダ', size: '-' },
    { name: 'VarLog_20260705_183000.vlg', type: 'ファイル', size: '4.8MB' },
    { name: 'EventLog_20260706.evl', type: 'ファイル', size: '128KB' },
  ]
  return (
    <Modal
      id="sdCardWindow"
      title="SDメモリカード"
      width={480}
      footer={
        <button className="ss-dlg-btn primary" onClick={() => closeDialog('sdCardWindow')}>閉じる</button>
      }
    >
      {!isOnline ? (
        <div className="ss-output-muted">オンライン接続時のみ内容を表示できます。</div>
      ) : (
        <table className="ss-vartable">
          <thead>
            <tr><th>名前</th><th>種類</th><th>サイズ</th></tr>
          </thead>
          <tbody>
            {mockFiles.map((f) => (
              <tr key={f.name}><td>{f.name}</td><td>{f.type}</td><td>{f.size}</td></tr>
            ))}
          </tbody>
        </table>
      )}
      <div className="ss-dlg-hint">空き容量: 3.6GB / 4.0GB（モック表示）</div>
    </Modal>
  )
}

// ===================== Nドメイン: EtherCAT/ラック二次ダイアログ =====================

// DLG-N-01: スレーブノードアドレス書込み。UC-N02準拠。
export function SlaveNodeAddrWriteDialog() {
  return (
    <GenericFormDialog
      id="slaveNodeAddrWrite"
      title="スレーブノードアドレス書込み"
      width={420}
      hint="実際に接続されているEtherCATスレーブへ、構成編集画面で設定したノードアドレスを書き込みます（要オンライン接続）。"
      fields={[{ key: 'confirm', label: '書込みを実行する', type: 'checkbox', defaultValue: true }]}
      okLabel="書込み"
    />
  )
}

// DLG-N-02: 実ネットワーク構成と比較・マージ。UC-N02準拠。
export function NetworkCompareMergeDialog() {
  const closeDialog = useDialogStore((s) => s.closeDialog)
  const rows = [
    { node: 1, expected: 'GX-ID1611', actual: 'GX-ID1611', match: true },
    { node: 2, expected: 'GX-OC1611', actual: 'GX-OC1611', match: true },
    { node: 3, expected: 'R88D-1SN10H-ECT', actual: 'R88D-1SN10H-ECT', match: true },
  ]
  return (
    <Modal
      id="networkCompareMerge"
      title="実ネットワーク構成と比較・マージ"
      width={560}
      footer={
        <>
          <button className="ss-dlg-btn" onClick={() => closeDialog('networkCompareMerge')}>閉じる</button>
          <button className="ss-dlg-btn primary" onClick={() => closeDialog('networkCompareMerge')}>マージ</button>
        </>
      }
    >
      <table className="ss-vartable">
        <thead><tr><th>ノードNo.</th><th>構成編集画面の設定</th><th>実ネットワークの構成</th><th>結果</th></tr></thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.node}>
              <td>{r.node}</td>
              <td>{r.expected}</td>
              <td>{r.actual}</td>
              <td className={r.match ? 'ss-severity-ok' : 'ss-severity-error'}>{r.match ? '一致' : '不一致'}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="ss-dlg-hint">実ネットワークの走査には実機接続が必要です（モック: 常に構成編集画面と一致した結果を表示）。</div>
    </Modal>
  )
}

// DLG-N-03/04/05: PDOマッピング設定/初期化パラメータ設定/バックアップパラメータ設定の編集。UC-N03準拠。
// パラメータ一覧＋デフォルト値に戻す、の類似フォームのため共通化する。
interface EcatParamRow {
  id: string
  label: string
  value: string
  defaultValue: string
}
function makeEcatParams(prefix: string): EcatParamRow[] {
  return [
    { id: `${prefix}-1`, label: prefix === 'pdo' ? '受信PDOマッピング1' : prefix === 'init' ? 'パラメータ0x2000: サンプリング周期' : 'バックアップ対象: パラメータ一式', value: prefix === 'init' ? '1' : prefix === 'pdo' ? 'RxPDO1 (0x1600)' : '有効', defaultValue: prefix === 'init' ? '1' : prefix === 'pdo' ? 'RxPDO1 (0x1600)' : '有効' },
    { id: `${prefix}-2`, label: prefix === 'pdo' ? '送信PDOマッピング1' : prefix === 'init' ? 'パラメータ0x2001: ゲイン' : 'バックアップ対象: パラメータバックアップ世代数', value: prefix === 'init' ? '100' : prefix === 'pdo' ? 'TxPDO1 (0x1A00)' : '3', defaultValue: prefix === 'init' ? '100' : prefix === 'pdo' ? 'TxPDO1 (0x1A00)' : '3' },
  ]
}
function EcatParamEditDialog({ id, title }: { id: 'pdoMappingEdit' | 'initParamEdit' | 'backupParamEdit'; title: string }) {
  const closeDialog = useDialogStore((s) => s.closeDialog)
  const prefix = id === 'pdoMappingEdit' ? 'pdo' : id === 'initParamEdit' ? 'init' : 'backup'
  const [rows, setRows] = useState<EcatParamRow[]>(() => makeEcatParams(prefix))
  const resetAll = () => setRows((prev) => prev.map((r) => ({ ...r, value: r.defaultValue })))
  return (
    <Modal
      id={id}
      title={title}
      width={520}
      footer={
        <>
          <button className="ss-dlg-btn" onClick={resetAll}>デフォルト値に戻す</button>
          <button className="ss-dlg-btn" onClick={() => closeDialog(id)}>キャンセル</button>
          <button className="ss-dlg-btn primary" onClick={() => closeDialog(id)}>OK</button>
        </>
      }
    >
      <table className="ss-build-grid">
        <thead><tr><th>パラメータ</th><th>設定値</th><th>初期値</th></tr></thead>
        <tbody>
          {rows.map((row) => {
            const changed = row.value !== row.defaultValue
            return (
              <tr key={row.id}>
                <td>{row.label}</td>
                <td>
                  <input
                    className="ss-cell-input"
                    style={changed ? { color: 'var(--ss-warning)', fontWeight: 600 } : undefined}
                    value={row.value}
                    onChange={(e) => setRows((prev) => prev.map((r) => (r.id === row.id ? { ...r, value: e.target.value } : r)))}
                  />
                </td>
                <td className="ss-output-muted">{row.defaultValue}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </Modal>
  )
}
export function PdoMappingEditDialog() {
  return <EcatParamEditDialog id="pdoMappingEdit" title="PDOマッピング設定の編集" />
}
export function InitParamEditDialog() {
  return <EcatParamEditDialog id="initParamEdit" title="初期化パラメータの設定編集" />
}
export function BackupParamEditDialog() {
  return <EcatParamEditDialog id="backupParamEdit" title="バックアップパラメータ設定の編集" />
}

// DLG-N-12: 接頭語を指定してデバイス変数生成。UC-N08準拠。
// SCR-IOMAP行選択→右クリック（実装上はボタン）から開き、onGenerateで実際に変数を生成する。
export function DeviceVarGenPrefixDialog({ onGenerate }: { onGenerate?: (prefix: string, overwrite: boolean) => void }) {
  return (
    <GenericFormDialog
      id="deviceVarGenPrefix"
      title="接頭語を指定してデバイス変数生成"
      width={420}
      fields={[
        { key: 'prefix', label: '接頭語', type: 'text', defaultValue: 'dev_' },
        { key: 'overwrite', label: '既存の変数名を上書きする', type: 'checkbox', defaultValue: false },
      ]}
      okLabel="生成"
      onOk={(values) => onGenerate?.(String(values.prefix ?? ''), Boolean(values.overwrite))}
    />
  )
}

// DLG-N-16: ESIライブラリ。UC-N12準拠。SCR-ECATマスタ右クリック→［ESIライブラリ表示］。
interface EsiEntry {
  id: string
  vendor: string
  device: string
  version: string
}
const mockEsiEntries: EsiEntry[] = [
  { id: 'esi-1', vendor: 'OMRON', device: 'GX-ID1611', version: '1.3' },
  { id: 'esi-2', vendor: 'OMRON', device: 'GX-OC1611', version: '1.3' },
  { id: 'esi-3', vendor: 'OMRON', device: 'R88D-1SN□-ECT', version: '2.1' },
]
export function EsiLibraryDialog() {
  const closeDialog = useDialogStore((s) => s.closeDialog)
  return (
    <Modal
      id="esiLibrary"
      title="ESIライブラリ"
      width={560}
      footer={<button className="ss-dlg-btn primary" onClick={() => closeDialog('esiLibrary')}>閉じる</button>}
    >
      <div className="ss-dlg-hint" style={{ marginBottom: 8 }}>
        登録済みのESI（EtherCAT Slave Information）ファイル一覧です。EtherCAT構成編集画面のツールボックスに表示されるスレーブの定義元になります。
      </div>
      <table className="ss-vartable">
        <thead><tr><th>ベンダ</th><th>デバイス名</th><th>ESIバージョン</th></tr></thead>
        <tbody>
          {mockEsiEntries.map((e) => (
            <tr key={e.id}><td>{e.vendor}</td><td>{e.device}</td><td>{e.version}</td></tr>
          ))}
        </tbody>
      </table>
    </Modal>
  )
}

// ===================== Mドメイン: 軸・カムの二次ダイアログ =====================

// DLG-M-02: 軸設定をドライブのデータで更新: 実行確認。UC-M02準拠。
export function AxisUpdateFromDriveDialog() {
  const closeDialog = useDialogStore((s) => s.closeDialog)
  return (
    <Modal
      id="axisUpdateFromDrive"
      title="軸設定をドライブのデータで更新"
      width={420}
      footer={
        <>
          <button className="ss-dlg-btn" onClick={() => closeDialog('axisUpdateFromDrive')}>キャンセル</button>
          <button className="ss-dlg-btn primary" onClick={() => closeDialog('axisUpdateFromDrive')}>実行</button>
        </>
      }
    >
      <div className="ss-dlg-confirm-message">
        接続中のドライブから電子ギア比・単位変換設定等を読み出し、軸設定に反映します。現在の軸設定は上書きされます。実行しますか？
      </div>
    </Modal>
  )
}

// DLG-M-03/M-11: 軸の表示選択ダイアログボックス（統合）。UC-M04, UC-M10準拠。
export function AxisDisplaySelectDialog() {
  const closeDialog = useDialogStore((s) => s.closeDialog)
  const [checked, setChecked] = useState<Set<string>>(new Set(mockAxes.map((a) => a.id)))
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
      id="axisDisplaySelect"
      title="軸の表示選択"
      width={380}
      footer={
        <>
          <button className="ss-dlg-btn" onClick={() => setChecked(new Set(mockAxes.map((a) => a.id)))}>すべて選択</button>
          <button className="ss-dlg-btn" onClick={() => setChecked(new Set())}>すべて解除</button>
          <button className="ss-dlg-btn" onClick={() => closeDialog('axisDisplaySelect')}>キャンセル</button>
          <button className="ss-dlg-btn primary" onClick={() => closeDialog('axisDisplaySelect')}>OK</button>
        </>
      }
    >
      {mockAxes.map((a) => (
        <div key={a.id} className="ss-dlg-check-row">
          <input type="checkbox" id={`axisdisp-${a.id}`} checked={checked.has(a.id)} onChange={() => toggle(a.id)} />
          <label htmlFor={`axisdisp-${a.id}`} style={{ width: 'auto' }}>{a.name}</label>
        </div>
      ))}
    </Modal>
  )
}

// DLG-M-04: 軸グループ 実行タスク一括変更確認ダイアログ。UC-M05準拠（形NX701のみ）。
export function AxisGroupTaskChangeConfirmDialog() {
  const closeDialog = useDialogStore((s) => s.closeDialog)
  return (
    <Modal
      id="axisGroupTaskChangeConfirm"
      title="実行タスクの一括変更"
      width={420}
      footer={
        <>
          <button className="ss-dlg-btn" onClick={() => closeDialog('axisGroupTaskChangeConfirm')}>キャンセル</button>
          <button className="ss-dlg-btn primary" onClick={() => closeDialog('axisGroupTaskChangeConfirm')}>OK</button>
        </>
      }
    >
      <div className="ss-dlg-confirm-message">
        この軸グループに属する軸の実行タスクも同じタスクに一括変更します。よろしいですか？
      </div>
    </Modal>
  )
}

// DLG-M-05: 軸グループ設定 複数選択削除ダイアログボックス。UC-M05準拠。
export function AxisGroupMultiDeleteDialog() {
  const closeDialog = useDialogStore((s) => s.closeDialog)
  const [checked, setChecked] = useState<Set<string>>(new Set())
  const groups = ['AxisGroup_0', 'AxisGroup_1']
  const toggle = (g: string) => {
    setChecked((prev) => {
      const next = new Set(prev)
      if (next.has(g)) next.delete(g)
      else next.add(g)
      return next
    })
  }
  return (
    <Modal
      id="axisGroupMultiDelete"
      title="軸グループ設定 複数選択削除"
      width={380}
      footer={
        <>
          <button className="ss-dlg-btn" onClick={() => closeDialog('axisGroupMultiDelete')}>キャンセル</button>
          <button className="ss-dlg-btn primary" disabled={checked.size === 0} onClick={() => closeDialog('axisGroupMultiDelete')}>削除</button>
        </>
      }
    >
      {groups.map((g) => (
        <div key={g} className="ss-dlg-check-row">
          <input type="checkbox" id={`agmd-${g}`} checked={checked.has(g)} onChange={() => toggle(g)} />
          <label htmlFor={`agmd-${g}`} style={{ width: 'auto' }}>{g}</label>
        </div>
      ))}
    </Modal>
  )
}

// DLG-M-06: 軸設定 エクスポートダイアログボックス。UC-M06準拠。
export function AxisExportDialog() {
  return (
    <FileSelectDialog
      id="axisExport"
      title="軸設定のエクスポート"
      mode="export"
      defaultFileName="AxisSettings_Export.csv"
      filterLabel="CSVファイル (*.csv)"
      exportContent={['軸名,軸番号,実行タスク,軸種別', ...mockAxes.map((a, i) => `${a.name},${i},プライマリ定周期タスク,サーボ軸`)].join('\n')}
    />
  )
}
// DLG-M-07: 軸設定 インポートダイアログボックス。UC-M06準拠。
export function AxisImportDialog() {
  const openDialog = useDialogStore((s) => s.openDialog)
  return (
    <FileSelectDialog
      id="axisImport"
      title="軸設定のインポート"
      mode="import"
      filterLabel="CSVファイル (*.csv)"
      onConfirm={() => openDialog('axisImportDeviceCompare')}
    />
  )
}
// DLG-M-08: インポートファイルとプロジェクトのデバイス比較結果。UC-M06準拠。
export function AxisImportDeviceCompareDialog() {
  const closeDialog = useDialogStore((s) => s.closeDialog)
  return (
    <Modal
      id="axisImportDeviceCompare"
      title="インポートファイルとプロジェクトのデバイス比較結果"
      width={480}
      footer={
        <>
          <button className="ss-dlg-btn" onClick={() => closeDialog('axisImportDeviceCompare')}>キャンセル</button>
          <button className="ss-dlg-btn primary" onClick={() => closeDialog('axisImportDeviceCompare')}>インポート続行</button>
        </>
      }
    >
      <table className="ss-vartable">
        <thead><tr><th>項目</th><th>インポートファイル</th><th>プロジェクト</th></tr></thead>
        <tbody>
          <tr><td>デバイス</td><td>NX102</td><td>NX102</td></tr>
          <tr><td>バージョン</td><td>1.60</td><td>1.60</td></tr>
        </tbody>
      </table>
      <div className="ss-dlg-hint">デバイスは一致しています。インポートを続行できます。</div>
    </Modal>
  )
}
// DLG-M-09: 軸グループ設定 エクスポートダイアログボックス。UC-M06準拠。
export function AxisGroupExportDialog() {
  return (
    <FileSelectDialog
      id="axisGroupExport"
      title="軸グループ設定のエクスポート"
      mode="export"
      defaultFileName="AxisGroupSettings_Export.csv"
      filterLabel="CSVファイル (*.csv)"
      exportContent={'軸グループ名,モーション制御\nAxisGroup_0,MC1\n'}
    />
  )
}
