// UC-B11 オフライン照合用のモックデータ。
export interface CompareRow {
  id: string
  label: string
  status: 'same' | 'diff' | 'onlyCurrent' | 'onlyTarget'
  hasDetail: boolean
}

export const mockCompareRows: CompareRow[] = [
  { id: 'cmp-globalvars', label: 'グローバル変数', status: 'diff', hasDetail: true },
  { id: 'cmp-datatype', label: 'データ型', status: 'same', hasDetail: false },
  { id: 'cmp-main', label: 'MainTask_Program (LD)', status: 'diff', hasDetail: true },
  { id: 'cmp-conveyor', label: 'ConveyorControl (LD)', status: 'same', hasDetail: false },
  { id: 'cmp-fbalarm', label: 'FB_AlarmMonitor (ST)', status: 'onlyCurrent', hasDetail: false },
  { id: 'cmp-ecat', label: 'EtherCAT構成', status: 'same', hasDetail: false },
  { id: 'cmp-oldtask', label: 'LegacyTask_Old (旧版のみ)', status: 'onlyTarget', hasDetail: false },
]

export interface CompareDiffLine {
  no: number
  currentText: string
  targetText: string
  kind: 'same' | 'diff' | 'onlyleft' | 'onlyright'
}

export const mockCompareDiffDetail: Record<string, CompareDiffLine[]> = {
  'cmp-globalvars': [
    { no: 0, currentText: 'bMotorRun: BOOL := FALSE', targetText: 'bMotorRun: BOOL := FALSE', kind: 'same' },
    { no: 1, currentText: 'rConveyorSpeed: REAL := 0.0', targetText: 'rConveyorSpeed: REAL := 0.0', kind: 'same' },
    { no: 2, currentText: 'iAlarmCode: INT (RETAIN)', targetText: 'iAlarmCode: INT (RETAIN無)', kind: 'diff' },
    { no: 3, currentText: 'nCycleCount: DINT (RETAIN)', targetText: '（旧版に存在しない）', kind: 'onlyleft' },
  ],
  'cmp-main': [
    { no: 0, currentText: 'LD bMotorRun', targetText: 'LD bMotorRun', kind: 'same' },
    { no: 1, currentText: 'ANDN bEStop', targetText: 'ANDN bEStop', kind: 'same' },
    { no: 2, currentText: 'OR bManualRun', targetText: '（旧版に存在しない）', kind: 'onlyleft' },
    { no: 3, currentText: 'OUT bMotorOutput', targetText: 'OUT bMotorOutput', kind: 'same' },
  ],
}
