import { useState } from 'react'
import { Modal } from './Modal'
import { GenericFormDialog } from './GenericFormDialog'
import { FileSelectDialog } from './FileSelectDialog'
import { useDialogStore } from '../../state/useDialogStore'
import { useAppStore } from '../../state/useAppStore'
import { mockAxes, mockAxisSettings, mockCamProfiles } from '../../data/mockProject'

// 指示書07-3a（継続実装分）: 前セッションが未完了のまま残した項目を追加する。
// gap-analysis.mdバッチ3リストのうち、Batch3Dialogs/Batch3OpcDialogs/Batch3PlaybackDialogsに
// 含まれていなかった残りの低頻度ダイアログ群。

// ===================== Sドメイン: Git連携（TortoiseGit）簡易画面 =====================

// DLG-S-05: リビジョン選択。UC-S07準拠。
// 実際の起動元はプロジェクトフォルダのTortoiseGitシェル拡張右クリックメニュー（外部ツール、スコープ外）だが、
// 結果画面（Sysmac Diff = SCR-S-05、詳細照合 = SCR-S-06）は既存のオフライン照合UI（DLG-B-08/offlineCompareResult）と
// 構造が同一（左右比較＋差分ハイライト＋詳細照合）のため、共通パターンとして流用する。
const mockRevisions = [
  { id: 'r1', label: 'r128 (2026-07-01 18:22, 田中)' },
  { id: 'r2', label: 'r119 (2026-06-20 10:05, 佐藤)' },
  { id: 'r3', label: 'r101 (2026-06-01 09:40, 田中)' },
]
export function RevisionSelectDialog() {
  const closeDialog = useDialogStore((s) => s.closeDialog)
  const openDialog = useDialogStore((s) => s.openDialog)
  const setCompareTargetProject = useAppStore((s) => s.setCompareTargetProject)
  const incrementClickCount = useAppStore((s) => s.incrementClickCount)
  const [selectedId, setSelectedId] = useState<string | null>(null)

  return (
    <Modal
      id="revisionSelect"
      title="特定のリビジョンと比較"
      width={480}
      footer={
        <>
          <button className="ss-dlg-btn" onClick={() => closeDialog('revisionSelect')}>キャンセル</button>
          <button
            className="ss-dlg-btn primary"
            disabled={!selectedId}
            onClick={() => {
              incrementClickCount()
              const rev = mockRevisions.find((r) => r.id === selectedId)
              setCompareTargetProject(rev ? `Gitリビジョン ${rev.label}` : 'Gitリビジョン')
              closeDialog('revisionSelect')
              openDialog('offlineCompareResult')
            }}
          >
            OK（Sysmac Diffを開く）
          </button>
        </>
      }
    >
      <div className="ss-dlg-hint" style={{ marginBottom: 8 }}>
        通常はプロジェクトフォルダのTortoiseGitシェル拡張右クリックメニュー［特定のリビジョンと比較］から起動します（外部ツールのメニュー自体はミラー対象外）。
        比較結果はSysmac Diffダイアログボックス（オフライン照合と同一構成のUIを流用）で表示します。
      </div>
      {mockRevisions.map((r) => (
        <div
          key={r.id}
          className={`ss-filelist-row ${selectedId === r.id ? 'selected' : ''}`}
          onClick={() => setSelectedId(r.id)}
        >
          🕒 {r.label}
        </div>
      ))}
    </Modal>
  )
}

// ===================== Sドメイン: ユーザアカウント・操作権限 =====================

// DLG-S-09: ユーザアカウントの設定。UC-S08準拠。
interface UserAccountRow {
  id: string
  name: string
  role: string
}
export function UserAccountSettingsDialog() {
  const closeDialog = useDialogStore((s) => s.closeDialog)
  const openDialog = useDialogStore((s) => s.openDialog)
  const [users, setUsers] = useState<UserAccountRow[]>([
    { id: 'u1', name: 'Administrator', role: '管理者' },
    { id: 'u2', name: 'operator1', role: '操作者' },
  ])
  return (
    <Modal
      id="userAccountSettings"
      title="ユーザアカウントの設定"
      width={520}
      footer={<button className="ss-dlg-btn primary" onClick={() => closeDialog('userAccountSettings')}>閉じる</button>}
    >
      <table className="ss-vartable">
        <thead><tr><th>ユーザ名</th><th>ロール</th><th></th></tr></thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.role}</td>
              <td>
                <button className="ss-iomap-btn" onClick={() => setUsers((prev) => prev.filter((x) => x.id !== u.id))}>削除</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="ss-dlg-row" style={{ marginTop: 8 }}>
        <label></label>
        <button
          className="ss-dlg-btn"
          onClick={() =>
            openDialog('confirm', {
              title: 'ユーザアカウント新規設定',
              message: '新規ユーザを追加します（モック: operator2 / 操作者 を追加）。',
              onConfirm: () => setUsers((prev) => [...prev, { id: `u${prev.length + 1}`, name: 'operator2', role: '操作者' }]),
            })
          }
        >
          新規追加
        </button>
      </div>
    </Modal>
  )
}

// DLG-S-10: 操作権限の設定。UC-S08準拠。
export function OperationPermissionSettingsDialog() {
  return (
    <GenericFormDialog
      id="operationPermissionSettings"
      title="操作権限の設定"
      width={460}
      hint="ロールごとに許可する操作を設定します。"
      fields={[
        { key: 'monitorPermission', label: 'モニタ操作を許可する', type: 'checkbox', defaultValue: true },
        { key: 'onlineEditPermission', label: 'オンラインエディットを許可する', type: 'checkbox', defaultValue: true },
        { key: 'forceRefreshPermission', label: '強制値リフレッシュを許可する', type: 'checkbox', defaultValue: false },
        { key: 'modeChangePermission', label: '動作モード切替を許可する', type: 'checkbox', defaultValue: false },
        { key: 'targetRole', label: '対象ロール', type: 'select', options: ['管理者', '操作者', '閲覧者'] },
      ]}
    />
  )
}

// ===================== Pドメイン: プレイバックチャート（簡易版） =====================

// SCR-P-03: プレイバックチャート画面（簡易版）。UC-P07/P09/P10/P11準拠。
// 本格的なグラフ描画エンジンの選定はP2バックログのSCR-S-01(データトレース)と合わせて別途検討する前提のため、
// 本バッチでは固定の折れ線イメージ＋ツールバー（変数選択／比較先データを開く）のみの簡易実装とする。(推測)
const mockChartPoints = [40, 55, 48, 62, 58, 70, 66, 74, 80, 76]
function chartPath(points: number[], width: number, height: number): string {
  const step = width / (points.length - 1)
  return points
    .map((v, i) => `${i === 0 ? 'M' : 'L'} ${(i * step).toFixed(1)} ${(height - (v / 100) * height).toFixed(1)}`)
    .join(' ')
}
export function PlaybackChartDialog() {
  const closeDialog = useDialogStore((s) => s.closeDialog)
  const openDialog = useDialogStore((s) => s.openDialog)
  const incrementClickCount = useAppStore((s) => s.incrementClickCount)
  const width = 520
  const height = 160

  return (
    <Modal
      id="playbackChart"
      title="プレイバックチャート"
      width={600}
      footer={<button className="ss-dlg-btn primary" onClick={() => closeDialog('playbackChart')}>閉じる</button>}
    >
      <div className="ss-dlg-row" style={{ marginBottom: 8 }}>
        <label></label>
        <button
          className="ss-dlg-btn"
          onClick={() => {
            incrementClickCount()
            openDialog('playbackVarSelectChart')
          }}
        >
          変数選択
        </button>
        <button
          className="ss-dlg-btn"
          onClick={() => {
            incrementClickCount()
            openDialog('playbackCompareDataOpen')
          }}
        >
          比較先データを開く
        </button>
      </div>
      <svg viewBox={`0 0 ${width} ${height}`} width="100%" height={height} style={{ background: 'var(--ss-editor-bg, #1e1e1e)', border: '1px solid var(--ss-border)' }}>
        <path d={chartPath(mockChartPoints, width, height)} fill="none" stroke="#5aa9ff" strokeWidth={2} />
      </svg>
      <div className="ss-dlg-hint" style={{ marginTop: 6 }}>
        (推測) 本格的なグラフ描画（カーソル計測・複数軸表示等）は未実装。プレイバック変数ログの傾向を示す簡易折れ線表示です。
      </div>
    </Modal>
  )
}

// ===================== Mドメイン: 全軸設定テーブル・軸ステータスモニタ =====================

// SCR-M-01: 全軸設定テーブル。UC-M04準拠。［軸設定］右クリック→［全軸設定テーブル］。
// 個別の軸設定エディタ（AxisSettingsEditor/SCR-AXIS）の主要項目を全軸横断で一覧表示する。
export function AxisAllSettingsTableDialog() {
  const closeDialog = useDialogStore((s) => s.closeDialog)
  const openDialog = useDialogStore((s) => s.openDialog)
  return (
    <Modal
      id="axisAllSettingsTable"
      title="全軸設定テーブル"
      width={760}
      footer={
        <>
          <button className="ss-dlg-btn" onClick={() => openDialog('axisDisplaySelect')}>軸の表示選択</button>
          <button className="ss-dlg-btn primary" onClick={() => closeDialog('axisAllSettingsTable')}>閉じる</button>
        </>
      }
    >
      <div className="ss-build-grid-wrap">
        <table className="ss-build-grid">
          <thead>
            <tr>
              <th>軸番号</th><th>軸名</th><th>実行タスク</th><th>軸種別</th><th>制御機能</th><th>チャネル</th><th>最大速度</th>
            </tr>
          </thead>
          <tbody>
            {mockAxes.map((a) => {
              const s = mockAxisSettings[a.id]
              return (
                <tr key={a.id}>
                  <td>{a.axisNumber}</td>
                  <td>{a.name}</td>
                  <td>{s?.executionTask ?? '-'}</td>
                  <td>{s?.axisType ?? '-'}</td>
                  <td>{s?.controlFunction ?? '-'}</td>
                  <td>{s?.channel ?? '-'}</td>
                  <td>{s ? `${s.maxVelocity} ${a.unit}/s` : '-'}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <div className="ss-dlg-hint">(推測) 列構成はマニュアル未確認のため仮仕様（軸番号/軸名/実行タスク/軸種別/制御機能/チャネル/最大速度）。</div>
    </Modal>
  )
}

// PANE-MCMON: 軸ステータスモニタ（MCモニタテーブル）。UC-M10準拠。
// メインメニュー［コントローラ(C)］-［MCモニタテーブル］から開く。(推測) 列構成は仮仕様。
export function McMonitorTableDialog() {
  const closeDialog = useDialogStore((s) => s.closeDialog)
  const openDialog = useDialogStore((s) => s.openDialog)
  const connectionState = useAppStore((s) => s.connectionState)
  const mcTrialAxisId = useAppStore((s) => s.mcTrialAxisId)
  const mcTrialPosition = useAppStore((s) => s.mcTrialPosition)
  const mcTrialServoOn = useAppStore((s) => s.mcTrialServoOn)
  const isOnline = connectionState !== 'offline'
  return (
    <Modal
      id="mcMonitorTable"
      title="MCモニタテーブル（軸ステータスモニタ）"
      width={640}
      footer={
        <>
          <button className="ss-dlg-btn" onClick={() => openDialog('axisDisplaySelect')}>軸の表示選択</button>
          <button className="ss-dlg-btn primary" onClick={() => closeDialog('mcMonitorTable')}>閉じる</button>
        </>
      }
    >
      {!isOnline && <div className="ss-output-muted" style={{ marginBottom: 8 }}>オフラインのため現在値はすべて初期値（0）で表示しています。</div>}
      <table className="ss-vartable">
        <thead><tr><th>軸名</th><th>軸番号</th><th>軸ステータス</th><th>指令位置</th><th>現在位置（フィードバック）</th><th>異常内容</th></tr></thead>
        <tbody>
          {mockAxes.map((a) => {
            const isTrialAxis = isOnline && mcTrialAxisId === a.id
            const pos = isTrialAxis ? mcTrialPosition : 0
            const status = isTrialAxis ? (mcTrialServoOn ? '軸起動準備完了' : 'サーボOFF') : isOnline ? '停止中' : '-'
            return (
              <tr key={a.id}>
                <td>{a.name}</td>
                <td>{a.axisNumber}</td>
                <td>{status}</td>
                <td>{pos.toFixed(2)} {a.unit}</td>
                <td>{pos.toFixed(2)} {a.unit}</td>
                <td>なし</td>
              </tr>
            )
          })}
        </tbody>
      </table>
      <div className="ss-dlg-hint">(推測) 列構成はマニュアル未確認のため仮仕様（軸名/軸番号/軸ステータス/指令位置/現在位置/異常内容）。</div>
    </Modal>
  )
}

// ===================== 指示書07-3b: 小粒の残課題の回収 =====================

// DLG-B-02: プロジェクトのエクスポートダイアログ。UC-B02準拠。
// DLG-B-01（ProjectListDialog）［エクスポート］、SCR-MAIN［ファイル］-［エクスポート］から開く。
// Webミラーの制約上、プロジェクト実データではなくプロジェクト概要のJSONをエクスポートする。
export function ProjectExportDialog() {
  const currentProjectName = useAppStore((s) => s.currentProjectName)
  const name = currentProjectName ?? 'Untitled'
  const content = JSON.stringify(
    { projectName: name, exportedAt: new Date().toISOString(), note: 'Webミラーのモックエクスポート（プロジェクト概要のみ）' },
    null,
    2,
  )
  return (
    <FileSelectDialog
      id="projectExport"
      title="プロジェクトのエクスポート"
      mode="export"
      defaultFileName={`${name}.smc2`}
      filterLabel="プロジェクトファイル (*.smc2, *.csm2)"
      exportContent={content}
      exportMimeType="application/json;charset=utf-8"
    />
  )
}

// DLG-B-03: ファイルをインポートダイアログ。UC-B02準拠。
// SCR-START［インポート］、SCR-MAIN［ファイル］-［インポート］から開く。
export function ProjectImportDialog() {
  const showToast = useAppStore((s) => s.showToast)
  return (
    <FileSelectDialog
      id="projectImport"
      title="ファイルをインポート"
      mode="import"
      filterLabel="プロジェクトファイル (*.smc2, *.csm2)"
      onConfirm={(fileName) => showToast(`「${fileName}」をインポートしました（モック）`)}
    />
  )
}

// DLG-B-04: 貼り付け時の照合ダイアログ。UC-B04準拠。
// POUのコピー＆貼り付け時、コピー元とコピー先でPOU属性（実行タスク等）が相違する場合に表示される。
// ラダー/STエディタでの実際のコピー元追跡は行わず、編集(E)-貼り付け操作から常に表示するモックとする。(推測)
export function PastePouAttrConfirmDialog() {
  const closeDialog = useDialogStore((s) => s.closeDialog)
  const [alignAttr, setAlignAttr] = useState(true)
  return (
    <Modal
      id="pastePouAttrConfirm"
      title="貼り付け時の照合"
      width={460}
      footer={
        <>
          <button className="ss-dlg-btn" onClick={() => closeDialog('pastePouAttrConfirm')}>キャンセル</button>
          <button className="ss-dlg-btn primary" onClick={() => closeDialog('pastePouAttrConfirm')}>貼り付け</button>
        </>
      }
    >
      <div className="ss-dlg-confirm-message">
        コピー元とコピー先でPOUの属性（実行タスク: MainTask_Program ≠ ConveyorControl）が異なります。
      </div>
      <div className="ss-dlg-check-row" style={{ marginTop: 8 }}>
        <input type="checkbox" id="paste-align-attr" checked={alignAttr} onChange={(e) => setAlignAttr(e.target.checked)} />
        <label htmlFor="paste-align-attr" style={{ width: 'auto' }}>貼り付け先の属性に揃える</label>
      </div>
      <div className="ss-dlg-hint" style={{ marginTop: 6 }}>
        チェックを外すと、コピー元の属性のまま貼り付けます（実行タスク不一致のままビルドするとエラーになる場合があります）。
      </div>
    </Modal>
  )
}

// SCR-M-03: カム定義編集画面（簡易版）。UC-M08 F節準拠。
// 本来はカム定義専用のエディットウィンドウだが、ミラーではCamDataEditor（SCR-CAM）から
// ［カム定義の作成/編集］ボタンで開くダイアログとして簡易実装する。(推測)
export function CamDefEditDialog() {
  const closeDialog = useDialogStore((s) => s.closeDialog)
  const profile = mockCamProfiles['cam-1']
  const [camPropName, setCamPropName] = useState('CamProp_0')
  const [camNodeName, setCamNodeName] = useState('CamNode_0')
  const [cycleTime, setCycleTime] = useState(profile?.cycleTime ?? 360)
  const [networkPublish, setNetworkPublish] = useState(false)
  return (
    <Modal
      id="camDefEdit"
      title="カム定義編集画面"
      width={520}
      footer={<button className="ss-dlg-btn primary" onClick={() => closeDialog('camDefEdit')}>閉じる</button>}
    >
      <div className="ss-dlg-hint" style={{ marginBottom: 8 }}>
        カムプロファイル「{profile?.name ?? 'CamProfile_0'}」から作成したカム定義の設定です。カム曲線に自由曲線は選択できません。
      </div>
      <div className="ss-dlg-section-title">カムプロパティ変数</div>
      <div className="ss-dlg-row">
        <label>カムプロパティ変数名</label>
        <input className="ss-cell-input" value={camPropName} onChange={(e) => setCamPropName(e.target.value)} />
      </div>
      <div className="ss-dlg-row">
        <label>カムサイクル時間</label>
        <input className="ss-cell-input" type="number" value={cycleTime} onChange={(e) => setCycleTime(Number(e.target.value))} />
      </div>
      <div className="ss-dlg-check-row">
        <input type="checkbox" id="camdef-netpub" checked={networkPublish} onChange={(e) => setNetworkPublish(e.target.checked)} />
        <label htmlFor="camdef-netpub" style={{ width: 'auto' }}>ネットワーク公開する</label>
      </div>
      <div className="ss-dlg-section-title">カムノード変数</div>
      <div className="ss-dlg-row">
        <label>カムノード変数名</label>
        <input className="ss-cell-input" value={camNodeName} onChange={(e) => setCamNodeName(e.target.value)} />
      </div>
      <div className="ss-dlg-row">
        <label>空きカムノード数</label>
        <span>{Math.max(0, 360 - (profile?.nodes.length ?? 0))}</span>
      </div>
    </Modal>
  )
}

// SCR-P-02: 動画再生ウィンドウ（モック）。UC-P06/P07/P10/P11準拠。
// ツール(T)-オートメーションプレイバック-動画再生ウィンドウ、およびプレイバック開始時（動画指定時）に開く想定。
// 実動画ファイルは扱わず、プレイバックの再生位置(playbackTimeSec)に連動したプレースホルダ表示のみ。
export function PlaybackVideoWindowDialog() {
  const closeDialog = useDialogStore((s) => s.closeDialog)
  const openDialog = useDialogStore((s) => s.openDialog)
  const playbackTimeSec = useAppStore((s) => s.playbackTimeSec)
  const playbackDurationSec = useAppStore((s) => s.playbackDurationSec)
  const playbackPlaying = useAppStore((s) => s.playbackPlaying)
  const playbackMode = useAppStore((s) => s.playbackMode)

  return (
    <Modal
      id="playbackVideoWindow"
      title="動画再生ウィンドウ"
      width={420}
      footer={
        <>
          <button className="ss-dlg-btn" onClick={() => openDialog('playbackVideoSettings')}>動画設定</button>
          <button className="ss-dlg-btn primary" onClick={() => closeDialog('playbackVideoWindow')}>閉じる</button>
        </>
      }
    >
      <div
        style={{
          width: '100%',
          height: 200,
          background: '#000',
          color: '#888',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 13,
        }}
      >
        {playbackMode ? (playbackPlaying ? '▶ 動画再生中（モック）' : '⏸ 一時停止中（モック）') : '（動画未指定）'}
      </div>
      <div className="ss-dlg-row" style={{ marginTop: 8 }}>
        <label>再生位置</label>
        <span>
          {playbackTimeSec.toFixed(1)}秒 / {playbackDurationSec.toFixed(1)}秒
        </span>
      </div>
      <div className="ss-dlg-hint">
        (推測) 実動画ファイルの再生・比較表示は行わず、プレイバック操作ダイアログ（DLG-P-06）の再生位置に連動したプレースホルダのみを表示します。
      </div>
    </Modal>
  )
}

// DLG-S-08: ユーザアカウント新規設定（初回オンライン接続時）。UC-S08準拠。
// 未設定コントローラへの初回オンライン接続時に自動表示される想定。
// DLG-S-09（ユーザアカウントの設定）の「新規追加」と項目は共通だが、初回接続フローとして
// 独立したダイアログにしている（キャンセル不可＝初回は最低1アカウントの設定が必須という仮仕様）。(推測)
export function FirstOnlineAccountSetupDialog() {
  const closeDialog = useDialogStore((s) => s.closeDialog)
  const completeFirstOnlineSetup = useAppStore((s) => s.completeFirstOnlineSetup)
  const [userName, setUserName] = useState('Administrator')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('管理者')

  return (
    <Modal
      id="firstOnlineAccountSetup"
      title="ユーザアカウント新規設定"
      width={440}
      footer={
        <button
          className="ss-dlg-btn primary"
          disabled={!userName || !password}
          onClick={() => {
            closeDialog('firstOnlineAccountSetup')
            completeFirstOnlineSetup()
          }}
        >
          設定してオンライン接続
        </button>
      }
    >
      <div className="ss-dlg-hint" style={{ marginBottom: 8 }}>
        このコントローラはユーザアカウント未設定です。初回オンライン接続時は管理者アカウントの新規設定が必要です。
      </div>
      <div className="ss-dlg-row">
        <label>ユーザ名</label>
        <input className="ss-cell-input" value={userName} onChange={(e) => setUserName(e.target.value)} />
      </div>
      <div className="ss-dlg-row">
        <label>パスワード</label>
        <input className="ss-cell-input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      </div>
      <div className="ss-dlg-row">
        <label>ロール</label>
        <select className="ss-cell-input" value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="管理者">管理者</option>
          <option value="操作者">操作者</option>
        </select>
      </div>
      <div className="ss-dlg-hint" style={{ marginTop: 6 }}>
        (推測) パスワードを忘れると復旧不能になるリスクの警告文言は一次資料未確認のため、UC-S08評価メモの指摘のみに留める。
      </div>
    </Modal>
  )
}
