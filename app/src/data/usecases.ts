// UCガイド用のユースケース手順データ。指示書07-3b: 66件全件化。
// docs/usecases/<B|M|N|S|O|P>/UC-*.md の「手順（クリック単位）」セクションから、
// 各UCの全ステップ（サブセクションA/B/C…がある場合は通し番号で連結）を転記したもの。
// 文言は元UC文書に準拠（要約・省略はしていない）。
//
// データ量が大きいためドメイン別ファイルに分割している（src/data/ucSteps/<domain>.ts）。
// 実データは src/data/ucSteps/index.ts で結合され、本ファイルの ucCases として再エクスポートする。
export interface UcStep {
  no: number
  action: string
  result: string
  /** true の場合、この操作・遷移先画面がミラー未実装であることを示す（UCガイド上でグレー表示＋注記） */
  unimplemented?: boolean
}

export interface UcCase {
  id: string
  title: string
  steps: UcStep[]
}

// eslint-disable-next-line import/no-cycle
import { allUcSteps } from './ucSteps/index'

export const ucCases: UcCase[] = allUcSteps
