// 架空プロジェクトのモックデータ
// コントローラ: NX102 / プログラム2本 / FB数個 / 軸2軸 / EtherCATスレーブ3台程度

export type TreeNodeKind =
  | 'folder'
  | 'ethercat'
  | 'rack'
  | 'iomap'
  | 'controllerSettings'
  | 'motionSettings'
  | 'axis'
  | 'camdata'
  | 'eventSettings'
  | 'taskSettings'
  | 'datatrace'
  | 'opcua'
  | 'program'
  | 'function'
  | 'functionblock'
  | 'datatype'
  | 'globalvars'
  | 'task'
  | 'slave'
  | 'unit'

export type EditorKind =
  | 'ladder'
  | 'st'
  | 'globalvars'
  | 'datatype'
  | 'ethercat'
  | 'rack'
  | 'iomap'
  | 'taskSettings'
  | 'axisSettings'
  | 'camdata'
  | 'ctrlOpSettings'
  | 'eipSettings'
  | 'datatrace'
  | 'opcua'
  | 'mcTrial'
  | 'axisGroup'
  | 'placeholder'

export interface TreeNode {
  id: string
  label: string
  kind: TreeNodeKind
  /** ダブルクリックで開くエディタ種別。無ければ開かない（フォルダ等） */
  editor?: EditorKind
  colorCode?: 'red' | 'yellow' | 'green' | 'blue' | 'purple'
  hasError?: boolean
  children?: TreeNode[]
}

export interface DeviceInfo {
  id: string
  name: string
  model: string
}

export const mockDevice: DeviceInfo = {
  id: 'dev-1',
  name: 'NX102_Line3',
  model: 'NX102-9000',
}

// 構成・設定ツリー
export const configTree: TreeNode = {
  id: 'config-root',
  label: '構成・設定',
  kind: 'folder',
  children: [
    { id: 'cfg-ethercat', label: 'EtherCAT', kind: 'ethercat', editor: 'ethercat',
      children: [
        { id: 'slave-1', label: 'GX-ID1611 (Node#1)', kind: 'slave' },
        { id: 'slave-2', label: 'GX-OC1611 (Node#2)', kind: 'slave' },
        { id: 'slave-3', label: 'R88D-1SN10H-ECT (Node#3)', kind: 'slave' },
      ],
    },
    { id: 'cfg-rack', label: 'CPU・増設ラック', kind: 'folder',
      children: [
        { id: 'cfg-cpurack', label: 'CPUラック: NXバス', kind: 'rack', editor: 'rack' },
        { id: 'cfg-exprack', label: '増設ラック', kind: 'rack', editor: 'rack' },
      ],
    },
    { id: 'cfg-iomap', label: 'I/Oマップ', kind: 'iomap', editor: 'iomap' },
    { id: 'cfg-ctrlsettings', label: 'コントローラ設定', kind: 'folder',
      children: [
        { id: 'cfg-opsettings', label: '動作設定', kind: 'controllerSettings', editor: 'ctrlOpSettings' },
        { id: 'cfg-eip', label: '内蔵EtherNet/IPポート設定', kind: 'controllerSettings', editor: 'eipSettings' },
      ],
    },
    { id: 'cfg-motion', label: 'モーション制御設定', kind: 'folder',
      children: [
        { id: 'cfg-axissettings', label: '軸設定', kind: 'motionSettings',
          children: [
            { id: 'axis-0', label: 'MC_Axis000(0,MC1)', kind: 'axis', editor: 'axisSettings' },
            { id: 'axis-1', label: 'MC_Axis001(1,MC1)', kind: 'axis', editor: 'axisSettings' },
          ],
        },
        { id: 'cfg-axisgroup', label: '軸グループ設定', kind: 'motionSettings',
          children: [
            { id: 'axisgroup-0', label: 'MC_Group000(0,MC1)', kind: 'motionSettings', editor: 'axisGroup' },
          ],
        },
      ],
    },
    { id: 'cfg-camdata', label: 'カムデータ設定', kind: 'camdata',
      children: [
        { id: 'cam-1', label: 'CamProfile_0', kind: 'camdata', editor: 'camdata' },
      ],
    },
    { id: 'cfg-events', label: 'イベント設定', kind: 'eventSettings', editor: 'placeholder' },
    { id: 'cfg-tasks', label: 'タスク設定', kind: 'taskSettings', editor: 'taskSettings' },
    { id: 'cfg-datatrace', label: 'データトレース設定', kind: 'datatrace',
      children: [
        { id: 'datatrace-0', label: 'データトレース0', kind: 'datatrace', editor: 'datatrace' },
      ],
    },
    { id: 'cfg-opcua', label: 'OPC UA設定', kind: 'folder',
      children: [
        { id: 'cfg-opcuaserver', label: 'OPC UAサーバ設定', kind: 'opcua', editor: 'opcua' },
      ],
    },
  ],
}

// プログラミングツリー
export const programmingTree: TreeNode = {
  id: 'prog-root',
  label: 'プログラミング',
  kind: 'folder',
  children: [
    { id: 'prog-pou', label: 'POU', kind: 'folder',
      children: [
        { id: 'pou-program', label: 'プログラム', kind: 'folder',
          children: [
            { id: 'prog-main', label: 'MainTask_Program', kind: 'program', editor: 'ladder' },
            { id: 'prog-conveyor', label: 'ConveyorControl', kind: 'program', editor: 'ladder' },
          ],
        },
        { id: 'pou-function', label: 'ファンクション', kind: 'folder',
          children: [
            { id: 'fun-calc', label: 'FUN_CalcSpeed', kind: 'function', editor: 'st' },
          ],
        },
        { id: 'pou-fb', label: 'ファンクションブロック', kind: 'folder',
          children: [
            { id: 'fb-axis', label: 'FB_AxisJog', kind: 'functionblock', editor: 'ladder' },
            { id: 'fb-alarm', label: 'FB_AlarmMonitor', kind: 'functionblock', editor: 'st', hasError: true },
            { id: 'fb-sensor', label: 'FB_SensorFilter', kind: 'functionblock', editor: 'ladder' },
          ],
        },
      ],
    },
    { id: 'prog-data', label: 'データ', kind: 'folder',
      children: [
        { id: 'data-datatype', label: 'データ型', kind: 'datatype', editor: 'datatype' },
        { id: 'data-globalvars', label: 'グローバル変数', kind: 'globalvars', editor: 'globalvars' },
      ],
    },
    { id: 'prog-task', label: 'タスク', kind: 'folder',
      children: [
        { id: 'task-primary', label: 'プライマリ定周期タスク', kind: 'task', editor: 'placeholder' },
        { id: 'task-event1', label: 'EventTask_1', kind: 'task', editor: 'placeholder' },
      ],
    },
  ],
}

export interface GlobalVar {
  name: string
  dataType: string
  initialValue: string
  assignment: string
  retain: boolean
  constant: boolean
  networkPublish: string
  comment: string
}

export const mockGlobalVars: GlobalVar[] = [
  { name: 'bMotorRun', dataType: 'BOOL', initialValue: 'FALSE', assignment: '', retain: false, constant: false, networkPublish: '公開しない', comment: 'モータ運転指令' },
  { name: 'rConveyorSpeed', dataType: 'REAL', initialValue: '0.0', assignment: '', retain: false, constant: false, networkPublish: '公開しない', comment: 'コンベア速度指令値' },
  { name: 'iAlarmCode', dataType: 'INT', initialValue: '0', assignment: '', retain: true, constant: false, networkPublish: '公開する（出力）', comment: '現在のアラームコード' },
  { name: 'axis0_Pos', dataType: 'LREAL', initialValue: '0.0', assignment: 'ECAT://node#3/AxisPosition', retain: false, constant: false, networkPublish: '公開しない', comment: '軸0現在位置' },
  { name: 'bEStop', dataType: 'BOOL', initialValue: 'FALSE', assignment: '%D100.00', retain: false, constant: false, networkPublish: '公開しない', comment: '非常停止入力' },
  { name: 'nCycleCount', dataType: 'DINT', initialValue: '0', assignment: '', retain: true, constant: false, networkPublish: '公開しない', comment: '生産カウンタ' },
]

export interface BuildResultRow {
  id: string
  severity: 'error' | 'warning'
  message: string
  location: string
}

export const mockBuildResults: BuildResultRow[] = [
  { id: 'b1', severity: 'error', message: "変数 'bSensorInput' が定義されていません。", location: 'FB_AlarmMonitor (ST)' },
  { id: 'b2', severity: 'error', message: 'データ型の不一致です。REAL型にINT型は代入できません。', location: 'FB_AlarmMonitor (ST) : 行12' },
  { id: 'b3', severity: 'warning', message: '未使用のローカル変数 tmpValue があります。', location: 'ConveyorControl (LD)' },
  { id: 'b4', severity: 'warning', message: 'タスク周期に対して実行時間が長い可能性があります。', location: 'MainTask_Program' },
]

export const mockAxes = [
  { id: 'axis-0', name: 'MC_Axis000', axisNumber: 0, type: 'モーション制御軸', unit: 'mm' },
  { id: 'axis-1', name: 'MC_Axis001', axisNumber: 1, type: 'モーション制御軸', unit: 'deg' },
]

// ===================== ラダープログラム（モック） =====================
// 回路部品モデル（最低限の描画に必要な情報のみ）
export type LadderElementKind =
  | 'contact_a'
  | 'contact_b'
  | 'coil'
  | 'coil_not'
  | 'fb'

export interface LadderElement {
  id: string
  kind: LadderElementKind
  /** ラング内でのカラム位置（0始まり、左母線からの段） */
  col: number
  /** 上下に並ぶOR分岐の行位置（0が基準行） */
  row: number
  varName: string
  comment?: string
  /** FBの場合の定義名・入出力ラベル */
  fbName?: string
  fbInputs?: string[]
  fbOutputs?: string[]
}

export interface LadderRung {
  id: string
  no: number
  comment?: string
  hasError?: boolean
  /** 行数（OR分岐がある場合2以上） */
  rows: number
  elements: LadderElement[]
  /** コイル列（右母線直前） */
  coil: LadderElement | null
}

export interface LadderProgram {
  sections: { id: string; label: string; rungs: LadderRung[] }[]
}

export const mockLadderPrograms: Record<string, LadderProgram> = {
  'prog-main': {
    sections: [
      {
        id: 'sec-1',
        label: 'セクション1',
        rungs: [
          {
            id: 'rung-0',
            no: 0,
            comment: '運転指令とE-Stopからモータ運転出力を生成',
            rows: 2,
            elements: [
              { id: 'e1', kind: 'contact_a', col: 0, row: 0, varName: 'bMotorRun', comment: 'モータ運転指令' },
              { id: 'e2', kind: 'contact_b', col: 1, row: 0, varName: 'bEStop', comment: '非常停止入力' },
              { id: 'e3', kind: 'contact_a', col: 0, row: 1, varName: 'bManualRun', comment: '手動運転' },
            ],
            coil: { id: 'c1', kind: 'coil', col: 2, row: 0, varName: 'bMotorOutput', comment: 'モータ出力リレー' },
          },
          {
            id: 'rung-1',
            no: 1,
            rows: 1,
            elements: [
              { id: 'e4', kind: 'contact_a', col: 0, row: 0, varName: 'bMotorOutput', comment: 'モータ出力リレー' },
            ],
            coil: {
              id: 'fb1',
              kind: 'fb',
              col: 1,
              row: 0,
              varName: 'Timer0',
              fbName: 'TON',
              fbInputs: ['IN', 'PT'],
              fbOutputs: ['Q', 'ET'],
            },
          },
          {
            id: 'rung-2',
            no: 2,
            hasError: true,
            rows: 1,
            elements: [
              { id: 'e5', kind: 'contact_a', col: 0, row: 0, varName: 'bSensorInput', comment: '（未登録変数）' },
            ],
            coil: { id: 'c2', kind: 'coil_not', col: 1, row: 0, varName: 'iAlarmCode', comment: '現在のアラームコード' },
          },
        ],
      },
      {
        id: 'sec-2',
        label: 'セクション2',
        rungs: [
          {
            id: 'rung-3',
            no: 3,
            rows: 1,
            elements: [],
            coil: null,
          },
        ],
      },
    ],
  },
  'prog-conveyor': {
    sections: [
      {
        id: 'sec-1',
        label: 'セクション1',
        rungs: [
          {
            id: 'rung-0',
            no: 0,
            comment: 'コンベア速度指令',
            rows: 1,
            elements: [
              { id: 'e1', kind: 'contact_a', col: 0, row: 0, varName: 'bMotorRun', comment: 'モータ運転指令' },
            ],
            coil: { id: 'c1', kind: 'coil', col: 1, row: 0, varName: 'rConveyorSpeed', comment: 'コンベア速度指令値' },
          },
          {
            id: 'rung-1',
            no: 1,
            rows: 1,
            elements: [
              { id: 'e2', kind: 'contact_a', col: 0, row: 0, varName: 'bMotorRun', comment: 'モータ運転指令' },
            ],
            coil: { id: 'c2', kind: 'coil', col: 1, row: 0, varName: 'nCycleCount', comment: '生産カウンタ' },
          },
        ],
      },
    ],
  },
  'fb-axis': {
    sections: [
      {
        id: 'sec-1',
        label: 'セクション1',
        rungs: [
          {
            id: 'rung-0',
            no: 0,
            rows: 1,
            elements: [
              { id: 'e1', kind: 'contact_a', col: 0, row: 0, varName: 'bJogFwd', comment: '正転ジョグ入力' },
            ],
            coil: {
              id: 'fb1',
              kind: 'fb',
              col: 1,
              row: 0,
              varName: 'MC_Jog_0',
              fbName: 'MC_Jog',
              fbInputs: ['Execute', 'Axis', 'JogForward', 'JogBackward'],
              fbOutputs: ['Busy', 'CommandAborted', 'Error'],
            },
          },
        ],
      },
    ],
  },
  'fb-sensor': {
    sections: [
      {
        id: 'sec-1',
        label: 'セクション1',
        rungs: [
          {
            id: 'rung-0',
            no: 0,
            rows: 1,
            elements: [
              { id: 'e1', kind: 'contact_a', col: 0, row: 0, varName: 'bSensorRaw', comment: 'センサ生入力' },
            ],
            coil: { id: 'c1', kind: 'coil', col: 1, row: 0, varName: 'bSensorFiltered', comment: 'フィルタ後出力' },
          },
        ],
      },
    ],
  },
}

// ===================== STプログラム（モック） =====================
export const mockStPrograms: Record<string, string[]> = {
  'fun-calc': [
    '(* コンベア速度を入力パラメータから算出するファンクション *)',
    'IF bMotorRun THEN',
    '    rConveyorSpeed := rInputRatio * 100.0;',
    'ELSE',
    '    rConveyorSpeed := 0.0;',
    'END_IF;',
    '',
    '// 上限リミットのクランプ処理',
    'IF rConveyorSpeed > 100.0 THEN',
    '    rConveyorSpeed := 100.0;',
    'ELSIF rConveyorSpeed < 0.0 THEN',
    '    rConveyorSpeed := 0.0;',
    'END_IF;',
  ],
  'fb-alarm': [
    '(* アラーム監視FB *)',
    'IF bSensorInput AND NOT bAlarmAck THEN',
    '    iAlarmCode := WORD#16#0001;',
    '    bAlarmActive := TRUE;',
    'ELSIF bAlarmAck THEN',
    '    iAlarmCode := 0;',
    '    bAlarmActive := FALSE;',
    'END_IF;',
    '',
    'FOR nIndex := 0 TO 9 DO',
    '    aAlarmHistory[nIndex] := aAlarmHistory[nIndex];',
    'END_FOR;',
  ],
}

// ===================== EtherCAT構成（モック） =====================
export interface EtherCatNode {
  id: string
  name: string
  model: string
  nodeAddress: number
  children?: EtherCatNode[]
}

export const mockEtherCatTree: EtherCatNode = {
  id: 'master',
  name: 'EtherCAT マスタ',
  model: 'NX102 内蔵EtherCATポート',
  nodeAddress: 0,
  children: [
    { id: 'slave-1', name: 'GX-ID1611', model: 'GX-ID1611 (16点入力)', nodeAddress: 1 },
    { id: 'slave-2', name: 'GX-OC1611', model: 'GX-OC1611 (16点出力)', nodeAddress: 2 },
    { id: 'slave-3', name: 'R88D-1SN10H-ECT', model: 'ACサーボドライバ R88D-1SN10H-ECT', nodeAddress: 3 },
  ],
}

export interface EtherCatToolboxDevice {
  id: string
  label: string
  category: string
}

export const mockEtherCatCatalog: EtherCatToolboxDevice[] = [
  { id: 'cat-gx-id1611', label: 'GX-ID1611', category: 'リモートI/O' },
  { id: 'cat-gx-id1621', label: 'GX-ID1621', category: 'リモートI/O' },
  { id: 'cat-gx-oc1611', label: 'GX-OC1611', category: 'リモートI/O' },
  { id: 'cat-gx-oc2601', label: 'GX-OC2601', category: 'リモートI/O' },
  { id: 'cat-r88d-1sn', label: 'R88D-1SN□-ECT', category: 'ACサーボドライバ' },
  { id: 'cat-r88d-kn', label: 'R88D-KN□-ECT', category: 'ACサーボドライバ' },
]

// ===================== I/Oマップ（モック） =====================
export interface IoMapRow {
  id: string
  deviceName: string
  portName: string
  position: string
  portDescription: string
  rwAttr: 'IN' | 'OUT'
  dataType: string
  variable: string
  variableComment: string
  variableKind: string
}

export const mockIoMap: IoMapRow[] = [
  { id: 'io-1', deviceName: 'GX-ID1611 (Node#1)', portName: 'Input Bit00', position: '0', portDescription: '入力0', rwAttr: 'IN', dataType: 'BOOL', variable: 'bEStop', variableComment: '非常停止入力', variableKind: 'グローバル' },
  { id: 'io-2', deviceName: 'GX-ID1611 (Node#1)', portName: 'Input Bit01', position: '1', portDescription: '入力1', rwAttr: 'IN', dataType: 'BOOL', variable: 'bSensorRaw', variableComment: 'センサ生入力', variableKind: 'グローバル' },
  { id: 'io-3', deviceName: 'GX-ID1611 (Node#1)', portName: 'Input Bit02', position: '2', portDescription: '入力2', rwAttr: 'IN', dataType: 'BOOL', variable: '', variableComment: '', variableKind: '' },
  { id: 'io-4', deviceName: 'GX-OC1611 (Node#2)', portName: 'Output Bit00', position: '0', portDescription: '出力0', rwAttr: 'OUT', dataType: 'BOOL', variable: 'bMotorOutput', variableComment: 'モータ出力リレー', variableKind: 'グローバル' },
  { id: 'io-5', deviceName: 'GX-OC1611 (Node#2)', portName: 'Output Bit01', position: '1', portDescription: '出力1', rwAttr: 'OUT', dataType: 'BOOL', variable: '', variableComment: '', variableKind: '' },
  { id: 'io-6', deviceName: 'R88D-1SN10H-ECT (Node#3)', portName: 'AxisPosition', position: '-', portDescription: '現在位置', rwAttr: 'IN', dataType: 'LREAL', variable: 'axis0_Pos', variableComment: '軸0現在位置', variableKind: 'グローバル' },
]

// ===================== タスク設定（モック） =====================
export interface TaskDefRow {
  id: string
  name: string
  type: string
  priority: string
  period: string
  overrunDetect: boolean
  timeout: string
  varAccessPercent: number
  deletable: boolean
}

export const mockTasks: TaskDefRow[] = [
  { id: 'task-primary', name: 'プライマリ定周期タスク', type: '定周期タスク', priority: '4', period: '1.00 ms', overrunDetect: true, timeout: '10.00 ms', varAccessPercent: 20, deletable: false },
  { id: 'task-periodic16', name: 'PeriodicTask_16', type: '定周期タスク', priority: '16', period: '4.00 ms', overrunDetect: true, timeout: '20.00 ms', varAccessPercent: 15, deletable: true },
  { id: 'task-event1', name: 'EventTask_1', type: 'イベントタスク', priority: '8', period: '(イベント起動)', overrunDetect: false, timeout: '50.00 ms', varAccessPercent: 10, deletable: true },
]

export interface TaskIoAssignRow {
  unitName: string
  assignedTask: string
}

export const mockTaskIoAssign: TaskIoAssignRow[] = [
  { unitName: 'GX-ID1611 (Node#1)', assignedTask: 'プライマリ定周期タスク' },
  { unitName: 'GX-OC1611 (Node#2)', assignedTask: 'プライマリ定周期タスク' },
  { unitName: 'R88D-1SN10H-ECT (Node#3)', assignedTask: 'プライマリ定周期タスク' },
]

export interface TaskProgramAssignRow {
  task: string
  programs: string[]
}

export const mockTaskProgramAssign: TaskProgramAssignRow[] = [
  { task: 'プライマリ定周期タスク', programs: ['MainTask_Program', 'ConveyorControl'] },
  { task: 'PeriodicTask_16', programs: [] },
  { task: 'EventTask_1', programs: [] },
]

// ===================== モーション軸設定（モック） =====================
export interface AxisSettings {
  id: string
  name: string
  axisNumber: number
  // 軸基本設定
  executionTask: string
  used: boolean
  axisType: string
  controlFunction: string
  inputDevice: string
  outputDevice: string
  channel: string
  // 単位変換設定
  displayUnit: string
  gearRatioNumerator: number
  gearRatioDenominator: number
  // 動作設定
  maxVelocity: number
  maxAcceleration: number
  maxDeceleration: number
  torqueWarning: number
  // リミット設定
  softLimitPositive: number
  softLimitNegative: number
  positionDeviationLimit: number
}

export const mockAxisSettings: Record<string, AxisSettings> = {
  'axis-0': {
    id: 'axis-0',
    name: 'MC_Axis000',
    axisNumber: 0,
    executionTask: 'プライマリ定周期タスク',
    used: true,
    axisType: 'サーボ軸',
    controlFunction: '標準',
    inputDevice: 'R88D-1SN10H-ECT (Node#3)',
    outputDevice: 'R88D-1SN10H-ECT (Node#3)',
    channel: '0',
    displayUnit: 'mm',
    gearRatioNumerator: 10000,
    gearRatioDenominator: 1,
    maxVelocity: 200.0,
    maxAcceleration: 2000.0,
    maxDeceleration: 2000.0,
    torqueWarning: 300,
    softLimitPositive: 1000.0,
    softLimitNegative: -1000.0,
    positionDeviationLimit: 10.0,
  },
  'axis-1': {
    id: 'axis-1',
    name: 'MC_Axis001',
    axisNumber: 1,
    executionTask: 'プライマリ定周期タスク',
    used: true,
    axisType: 'サーボ軸',
    controlFunction: '標準',
    inputDevice: '未割付',
    outputDevice: '未割付',
    channel: '1',
    displayUnit: 'deg',
    gearRatioNumerator: 36000,
    gearRatioDenominator: 1,
    maxVelocity: 360.0,
    maxAcceleration: 3600.0,
    maxDeceleration: 3600.0,
    torqueWarning: 300,
    softLimitPositive: 360.0,
    softLimitNegative: 0.0,
    positionDeviationLimit: 5.0,
  },
}

// ===================== 軸グループ設定（モック、SCR-M-02 / UC-M05） =====================
export interface AxisGroupSettings {
  id: string
  name: string
  groupNumber: number
  motionControl: 'MC1' | 'MC2'
  used: boolean
  memberAxisIds: string[]
  interpolationVelocity: number
  interpolationAcceleration: number
  interpolationDeceleration: number
}

export const mockAxisGroupSettings: Record<string, AxisGroupSettings> = {
  'axisgroup-0': {
    id: 'axisgroup-0',
    name: 'MC_Group000',
    groupNumber: 0,
    motionControl: 'MC1',
    used: true,
    memberAxisIds: ['axis-0', 'axis-1'],
    interpolationVelocity: 200.0,
    interpolationAcceleration: 2000.0,
    interpolationDeceleration: 2000.0,
  },
}

// ===================== カムデータ設定（モック） =====================
export interface CamNode {
  id: string
  master: number // 主軸位相 (deg)
  slave: number // 従軸変位 (%)
  curve: string
}

export interface CamProfile {
  id: string
  name: string
  masterUnit: string
  slaveUnit: string
  cycleTime: number
  maxVelocity: number
  maxAcceleration: number
  maxJerk: number
  nodes: CamNode[]
}

export const mockCamProfiles: Record<string, CamProfile> = {
  'cam-1': {
    id: 'cam-1',
    name: 'CamProfile_0',
    masterUnit: '度',
    slaveUnit: '%',
    cycleTime: 360,
    maxVelocity: 120.0,
    maxAcceleration: 800.0,
    maxJerk: 5000.0,
    nodes: [
      { id: 'n0', master: 0, slave: 0, curve: '変形台形' },
      { id: 'n1', master: 90, slave: 50, curve: '変形正弦' },
      { id: 'n2', master: 180, slave: 100, curve: '変形台形' },
      { id: 'n3', master: 270, slave: 50, curve: '変形正弦' },
      { id: 'n4', master: 360, slave: 0, curve: '変形台形' },
    ],
  },
}

// ===================== ラック: I/O割付設定・ユニット動作設定（モック） =====================
// UC-N06手順8/9（DLG-N-09 I/O割付設定の編集、DLG-N-10 ユニット動作設定の編集）用。(推測)：列構成は一次資料未確認のため仮仕様。
export interface RackIoAssignRow {
  id: string
  portName: string
  rwAttr: 'IN' | 'OUT'
  variable: string
  comment: string
}

export const mockRackIoAssign: Record<string, RackIoAssignRow[]> = {
  'slot-1': [
    { id: 'r1', portName: 'Input Bit00', rwAttr: 'IN', variable: 'bDoorSensor', comment: 'ドアセンサ入力' },
    { id: 'r2', portName: 'Input Bit01', rwAttr: 'IN', variable: '', comment: '' },
    { id: 'r3', portName: 'Input Bit02', rwAttr: 'IN', variable: '', comment: '' },
  ],
  'slot-2': [
    { id: 'r4', portName: 'Output Bit00', rwAttr: 'OUT', variable: 'bLampGreen', comment: '緑ランプ出力' },
    { id: 'r5', portName: 'Output Bit01', rwAttr: 'OUT', variable: 'bLampRed', comment: '赤ランプ出力' },
  ],
}

export interface RackUnitOpParam {
  id: string
  label: string
  value: string
  defaultValue: string
}

export const mockRackUnitOpSettings: Record<string, RackUnitOpParam[]> = {
  'slot-1': [
    { id: 'p1', label: '入力応答時間', value: '8ms', defaultValue: '8ms' },
    { id: 'p2', label: '割込み入力設定', value: '使用しない', defaultValue: '使用しない' },
  ],
  'slot-2': [
    { id: 'p3', label: '出力OFF時の状態保持', value: 'しない', defaultValue: 'しない' },
    { id: 'p4', label: '出力遅延時間', value: '0ms', defaultValue: '0ms' },
  ],
}

// ===================== コントローラ設定: 動作設定・FINS設定・異常重要度設定（モック） =====================
// UC-N09準拠。SCR-N-07（全般設定/FINS設定）+ SCR-N-08（異常重要度設定）。
export interface CtrlGeneralSettings {
  startupMode: 'RUN' | 'PROGRAM'
  startupWaitTime: number
  batteryErrorDetect: boolean
  sdCardUse: boolean
  virtualSdCardUse: boolean
  systemServiceMonitorTime: number
  shutdownWaitTime: number
  eventLogFullAction: 'overwrite' | 'stop'
  writeProtectAtPowerOn: boolean
  sdBackupProhibit: boolean
}

export const mockCtrlGeneralSettings: CtrlGeneralSettings = {
  startupMode: 'PROGRAM',
  startupWaitTime: 0,
  batteryErrorDetect: true,
  sdCardUse: true,
  virtualSdCardUse: false,
  systemServiceMonitorTime: 20,
  shutdownWaitTime: 0,
  eventLogFullAction: 'overwrite',
  writeProtectAtPowerOn: false,
  sdBackupProhibit: false,
}

export interface FinsNetworkRow {
  id: string
  unitType: string
  unitNo: string
  unitPort: string
  ownNetwork: string
}

export const mockFinsOwnNetwork: FinsNetworkRow[] = [
  { id: 'fins-1', unitType: '内蔵EtherNet/IPポート', unitNo: '0', unitPort: 'ポート1', ownNetwork: '1' },
]

export interface FinsRelayRow {
  id: string
  finalNetwork: string
  relayNetwork: string
  relayNode: string
  gatewayCounter: string
}

export const mockFinsRelayNetwork: FinsRelayRow[] = []

export interface EventSeverityRow {
  id: string
  eventName: string
  eventCode: string
  severity: '全停止フォールト' | '部分停止フォールト' | '軽度フォールト' | '観察' | '情報'
}

export const mockEventSeverities: EventSeverityRow[] = [
  { id: 'ev-1', eventName: 'I/Oバスエラー', eventCode: '84200000H', severity: '全停止フォールト' },
  { id: 'ev-2', eventName: 'メモリ異常', eventCode: '81000000H', severity: '全停止フォールト' },
  { id: 'ev-3', eventName: 'タスク周期オーバー', eventCode: 'A0210000H', severity: '軽度フォールト' },
  { id: 'ev-4', eventName: 'EtherCAT通信タイムアウト', eventCode: '64200000H', severity: '部分停止フォールト' },
  { id: 'ev-5', eventName: 'バッテリ電圧低下', eventCode: '48200000H', severity: '観察' },
]

// ===================== 内蔵EtherNet/IPポート設定（モック） =====================
// UC-N10準拠。SCR-N-09のカテゴリボタン切替。TCP/IP・LINK設定を優先実装。
export interface EipTcpIpSettings {
  ipAddressMethod: 'fixed' | 'bootp' | 'auto'
  ipAddress: string
  subnetMask: string
  defaultGateway: string
}

export const mockEipTcpIp: EipTcpIpSettings = {
  ipAddressMethod: 'fixed',
  ipAddress: '192.168.250.1',
  subnetMask: '255.255.255.0',
  defaultGateway: '0.0.0.0',
}

export interface EipLinkSettings {
  speedDuplex: string
  useLldp: boolean
}

export const mockEipLink: EipLinkSettings = {
  speedDuplex: '自動検知',
  useLldp: true,
}

export interface EipFinsSettings {
  nodeAddress: number
  udpUse: boolean
  udpPort: number
  tcpUse: boolean
  tcpPort: number
  addressConversion: '自動生成方式' | '併用方式' | 'IPアドレステーブル方式'
}

export const mockEipFins: EipFinsSettings = {
  nodeAddress: 1,
  udpUse: true,
  udpPort: 9600,
  tcpUse: false,
  tcpPort: 9600,
  addressConversion: '自動生成方式',
}

export interface EipMiscToggle {
  ftpUse: boolean
  ntpUse: boolean
  snmpUse: boolean
  snmpTrapUse: boolean
  cipMessageUse: boolean
}

export const mockEipMisc: EipMiscToggle = {
  ftpUse: true,
  ntpUse: false,
  snmpUse: false,
  snmpTrapUse: false,
  cipMessageUse: true,
}

// ===================== トラブルシュート・イベントログ（モック） =====================
// UC-S01/S02準拠。DLG-S-01の4タブ構成。
export interface ControllerFaultRow {
  id: string
  severity: '全停止フォールト' | '部分停止フォールト' | '軽度フォールト'
  source: string
  sourceDetail: string
  eventName: string
  eventCode: string
  detail: string
  attached1: string
  actionItems: string[]
  errJumpTarget?: { nodeId: string; label: string }
}

export const mockControllerFaults: ControllerFaultRow[] = [
  {
    id: 'flt-1',
    severity: '部分停止フォールト',
    source: 'EtherCATマスタ',
    sourceDetail: 'Node#3 R88D-1SN10H-ECT',
    eventName: 'EtherCAT通信タイムアウト',
    eventCode: '64200000H',
    detail: 'EtherCATスレーブとの通信がタイムアウトしました。通信周期の設定またはケーブル接続を確認してください。',
    attached1: 'Node#3',
    actionItems: [
      'EtherCATケーブルの接続を確認する',
      'EtherCAT構成エディタで通信周期の設定を確認・修正する',
      '修正後、同期でコントローラへ再転送する',
    ],
    errJumpTarget: { nodeId: 'cfg-ethercat', label: 'EtherCAT' },
  },
  {
    id: 'flt-2',
    severity: '軽度フォールト',
    source: 'コントローラ',
    sourceDetail: 'プライマリ定周期タスク',
    eventName: 'タスク周期オーバー',
    eventCode: 'A0210000H',
    detail: 'タスクの実行時間が設定周期を超過しました。タスク設定でタスク周期を見直してください。',
    attached1: '実行時間: 1.24ms (周期1.00ms)',
    actionItems: [
      'タスク設定でタスク周期を延長する',
      '不要なプログラム処理を他タスクへ移動する',
    ],
    errJumpTarget: { nodeId: 'cfg-tasks', label: 'タスク設定' },
  },
  {
    id: 'flt-3',
    severity: '軽度フォールト',
    source: 'CPUユニット',
    sourceDetail: '-',
    eventName: 'バッテリ電圧低下',
    eventCode: '48200000H',
    detail: 'バックアップ用バッテリの電圧が低下しています。バッテリを交換してください。',
    attached1: '-',
    actionItems: ['バッテリを交換する（形NX-BAT01等）'],
  },
]

export interface ControllerEventLogRow {
  id: string
  entry: string
  datetime: string
  severity: string
  source: string
  sourceDetail: string
  eventName: string
  eventCode: string
  userName: string
}

export const mockControllerEventLog: ControllerEventLogRow[] = [
  { id: 'evl-1', entry: 'C_0001S', datetime: '2026-07-06 08:12:03', severity: '部分停止フォールト', source: 'EtherCATマスタ', sourceDetail: 'Node#3', eventName: 'EtherCAT通信タイムアウト', eventCode: '64200000H', userName: '-' },
  { id: 'evl-2', entry: 'C_0002I', datetime: '2026-07-06 08:12:10', severity: '情報', source: 'コントローラ', sourceDetail: '-', eventName: 'オンライン接続', eventCode: '00000000H', userName: 'yugao' },
  { id: 'evl-3', entry: 'C_0003S', datetime: '2026-07-06 08:20:41', severity: '軽度フォールト', source: 'コントローラ', sourceDetail: 'プライマリ定周期タスク', eventName: 'タスク周期オーバー', eventCode: 'A0210000H', userName: '-' },
  { id: 'evl-4', entry: 'C_0004I', datetime: '2026-07-06 09:03:55', severity: '情報', source: 'コントローラ', sourceDetail: '-', eventName: '動作モード変更（プログラム→運転）', eventCode: '00000000H', userName: 'yugao' },
  { id: 'evl-5', entry: 'C_0005S', datetime: '2026-07-06 09:15:02', severity: '軽度フォールト', source: 'CPUユニット', sourceDetail: '-', eventName: 'バッテリ電圧低下', eventCode: '48200000H', userName: '-' },
]

// ===================== データトレース設定（モック） =====================
// UC-S04/S05準拠。SCR-S-01。
export interface DataTraceTargetVar {
  id: string
  kind: 'digital' | 'analog'
  varName: string
  max: string
  min: string
  avg: string
  color: string
}

export const mockDataTraceTargets: DataTraceTargetVar[] = [
  { id: 'dt-1', kind: 'digital', varName: 'bMotorRun', max: '1', min: '0', avg: '0.62', color: '#4fd15b' },
  { id: 'dt-2', kind: 'digital', varName: 'bEStop', max: '0', min: '0', avg: '0.00', color: '#e03c31' },
  { id: 'dt-3', kind: 'analog', varName: 'rConveyorSpeed', max: '100.0', min: '0.0', avg: '48.3', color: '#5aa9ff' },
  { id: 'dt-4', kind: 'analog', varName: 'axis0_Pos', max: '820.4', min: '0.0', avg: '410.2', color: '#f0b93a' },
]

// ===================== MC試運転（モック） =====================
// UC-M09準拠。SCR-M-04。
export interface McSensorInputs {
  posLimit: boolean
  negLimit: boolean
  immediateStop: boolean
  originProximity: boolean
  origin: boolean
  externalLatch1: boolean
  externalLatch2: boolean
}

export const mockMcSensorInputs: McSensorInputs = {
  posLimit: false,
  negLimit: false,
  immediateStop: false,
  originProximity: false,
  origin: true,
  externalLatch1: false,
  externalLatch2: false,
}

export interface McMotionFault {
  id: string
  message: string
  detail: string
  countermeasure: string
}

export const mockMcMotionFaults: McMotionFault[] = [
  { id: 'mf-1', message: '軟ウェアリミット超過（正方向）', detail: '軸の現在位置がソフトウェアリミット（正方向）を超過しました。', countermeasure: '軸を負方向にジョグ送りしてリミット範囲内に戻してから異常解除してください。' },
]

// ===================== OPC UAサーバ設定（モック） =====================
// UC-O01/O02準拠。SCR-O-01。
export interface OpcUaServerSettings {
  serverEnabled: boolean
  portNo: number
  execLogEnabled: boolean
  execLogFileCount: number
  execLogRecordCount: number
  serverStatus: '停止中' | '初期化中' | '構築中' | '稼働中'
}

export const mockOpcUaSettings: OpcUaServerSettings = {
  serverEnabled: false,
  portNo: 4840,
  execLogEnabled: false,
  execLogFileCount: 24,
  execLogRecordCount: 12000,
  serverStatus: '停止中',
}

export interface OpcUaCertificate {
  id: string
  name: string
  issuedTo: string
  validFrom: string
  validTo: string
  status: 'ok' | 'expiring' | 'expired'
}

export const mockOpcUaCertificates: OpcUaCertificate[] = [
  { id: 'cert-1', name: 'サーバ証明書（自己署名）', issuedTo: '192.168.250.1', validFrom: '2026-01-10', validTo: '2031-01-09', status: 'ok' },
]

// ===================== プレイバック（モック） =====================
// UC-P06/P08/P09準拠。DLG-P-06/SCR-P-01。
export interface PlaybackVarLogInfo {
  fileName: string
  programHash: string
  startTime: string
  durationSec: number
  sizeMb: number
}

export const mockPlaybackVarLog: PlaybackVarLogInfo = {
  fileName: 'VarLog_20260705_183000.vlg',
  programHash: 'A1B2C3D4E5F6',
  startTime: '2026-07-05 18:30:00',
  durationSec: 120,
  sizeMb: 4.8,
}

export interface PlaybackChangePoint {
  id: string
  timeSec: number
  varName: string
  fromValue: string
  toValue: string
}

export const mockPlaybackChangePoints: PlaybackChangePoint[] = [
  { id: 'cp-1', timeSec: 3.2, varName: 'bMotorRun', fromValue: 'FALSE', toValue: 'TRUE' },
  { id: 'cp-2', timeSec: 3.2, varName: 'nCycleCount', fromValue: '41', toValue: '42' },
  { id: 'cp-3', timeSec: 18.6, varName: 'iAlarmCode', fromValue: '0', toValue: '1' },
  { id: 'cp-4', timeSec: 19.1, varName: 'iAlarmCode', fromValue: '1', toValue: '0' },
  { id: 'cp-5', timeSec: 47.9, varName: 'bMotorRun', fromValue: 'TRUE', toValue: 'FALSE' },
  { id: 'cp-6', timeSec: 90.4, varName: 'rConveyorSpeed', fromValue: '0.0', toValue: '80.0' },
]
