// ドメイン別UCステップデータの結合。指示書07-3b: 66件全件化。
import type { UcCase } from '../usecases'
import { ucStepsB } from './B'
import { ucStepsM } from './M'
import { ucStepsN } from './N'
import { ucStepsS } from './S'
import { ucStepsO } from './O'
import { ucStepsP } from './P'

export const allUcSteps: UcCase[] = [
  ...ucStepsB,
  ...ucStepsM,
  ...ucStepsN,
  ...ucStepsS,
  ...ucStepsO,
  ...ucStepsP,
]
