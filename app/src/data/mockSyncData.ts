// DLG-SYNC 同期ウィンドウ用の照合結果モックデータ。
// UC-B08記載の仮仕様（パソコン側/コントローラ側データ名・更新日時、赤字=相違/緑字=片側のみ/グレー=対象外）に準拠。(推測箇所あり)
export type SyncDiffStatus = 'same' | 'diff' | 'onlyPc' | 'onlyController' | 'disabled'

export interface SyncRow {
  id: string
  label: string
  pcName: string
  pcUpdatedAt: string
  ctrlName: string
  ctrlUpdatedAt: string
  status: SyncDiffStatus
  hasDetail: boolean
  depth: number
  children?: SyncRow[]
}

export const mockSyncTree: SyncRow[] = [
  {
    id: 'sync-ecat',
    label: 'EtherCATマスタ設定',
    pcName: 'EtherCATマスタ設定',
    pcUpdatedAt: '2026-07-01 17:32',
    ctrlName: 'EtherCATマスタ設定',
    ctrlUpdatedAt: '2026-06-20 09:11',
    status: 'diff',
    hasDetail: true,
    depth: 0,
  },
  {
    id: 'sync-rack',
    label: 'CPU・増設ラック',
    pcName: 'CPU・増設ラック',
    pcUpdatedAt: '2026-07-01 17:32',
    ctrlName: 'CPU・増設ラック',
    ctrlUpdatedAt: '2026-07-01 17:32',
    status: 'same',
    hasDetail: false,
    depth: 0,
  },
  {
    id: 'sync-ctrlsettings',
    label: 'コントローラ設定',
    pcName: 'コントローラ設定',
    pcUpdatedAt: '2026-07-01 17:32',
    ctrlName: 'コントローラ設定',
    ctrlUpdatedAt: '2026-06-20 09:11',
    status: 'same',
    hasDetail: false,
    depth: 0,
  },
  {
    id: 'sync-motion',
    label: 'モーション制御設定',
    pcName: 'モーション制御設定',
    pcUpdatedAt: '2026-07-01 17:32',
    ctrlName: 'モーション制御設定',
    ctrlUpdatedAt: '2026-06-20 09:11',
    status: 'same',
    hasDetail: false,
    depth: 0,
  },
  {
    id: 'sync-camdata',
    label: 'カムデータ設定',
    pcName: 'CamProfile_0',
    pcUpdatedAt: '2026-07-01 17:32',
    ctrlName: '（コントローラ側に存在しない）',
    ctrlUpdatedAt: '',
    status: 'onlyPc',
    hasDetail: false,
    depth: 0,
  },
  {
    id: 'sync-task',
    label: 'タスク設定',
    pcName: 'タスク設定',
    pcUpdatedAt: '2026-07-01 17:32',
    ctrlName: 'タスク設定',
    ctrlUpdatedAt: '2026-07-01 17:32',
    status: 'same',
    hasDetail: false,
    depth: 0,
  },
  {
    id: 'sync-pou-main',
    label: 'MainTask_Program (POU)',
    pcName: 'MainTask_Program',
    pcUpdatedAt: '2026-07-01 17:32',
    ctrlName: 'MainTask_Program',
    ctrlUpdatedAt: '2026-06-20 09:11',
    status: 'diff',
    hasDetail: true,
    depth: 0,
  },
  {
    id: 'sync-pou-conveyor',
    label: 'ConveyorControl (POU)',
    pcName: 'ConveyorControl',
    pcUpdatedAt: '2026-07-01 17:32',
    ctrlName: 'ConveyorControl',
    ctrlUpdatedAt: '2026-07-01 17:32',
    status: 'same',
    hasDetail: false,
    depth: 0,
  },
  {
    id: 'sync-eip',
    label: 'EtherNet/IPコネクション設定',
    pcName: '（対象外）',
    pcUpdatedAt: '',
    ctrlName: '（対象外）',
    ctrlUpdatedAt: '',
    status: 'disabled',
    hasDetail: false,
    depth: 0,
  },
]

export interface SyncDiffLine {
  no: number
  pcText: string
  ctrlText: string
  kind: 'same' | 'diff' | 'onlyleft' | 'onlyright'
}

export const mockSyncDiffDetail: Record<string, SyncDiffLine[]> = {
  'sync-ecat': [
    { no: 0, pcText: 'スレーブ数: 3台', ctrlText: 'スレーブ数: 3台', kind: 'same' },
    { no: 1, pcText: 'GX-ID1611 (Node#1)', ctrlText: 'GX-ID1611 (Node#1)', kind: 'same' },
    { no: 2, pcText: 'GX-OC1611 (Node#2)', ctrlText: 'GX-OC1611 (Node#2)', kind: 'same' },
    { no: 3, pcText: 'R88D-1SN10H-ECT (Node#3): 通信周期 1ms', ctrlText: 'R88D-1SN10H-ECT (Node#3): 通信周期 2ms', kind: 'diff' },
  ],
  'sync-pou-main': [
    { no: 0, pcText: 'LD bMotorRun', ctrlText: 'LD bMotorRun', kind: 'same' },
    { no: 1, pcText: 'ANDN bEStop', ctrlText: 'ANDN bEStop', kind: 'same' },
    { no: 2, pcText: 'OR bManualRun', ctrlText: '（コントローラ側になし）', kind: 'onlyleft' },
    { no: 3, pcText: 'OUT bMotorOutput', ctrlText: 'OUT bMotorOutput', kind: 'same' },
  ],
}
