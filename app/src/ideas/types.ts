// アイデア登録フレームワークの型定義。
// 新しいアイデアを追加する場合は、この Idea 型を満たすオブジェクトを
// 1ファイル1アイデアで `src/ideas/` に追加し、`registry.ts` に登録する。
// 詳細な手順は README.md の「改善アイデアの追加手順」を参照。

export type IdeaCategory = 'UI' | 'エディタ' | 'SoftPLC' | 'ワークフロー'

export interface Idea {
  /** 一意なID。useIdea('id') で参照する。 */
  id: string
  /** アイデアパネルに表示するタイトル */
  title: string
  /** 何をどう改善するかの説明文 */
  description: string
  /** カテゴリ */
  category: IdeaCategory
  /** 既定の有効/無効状態。既存の標準UIを壊さないため既定は false (OFF) を推奨 */
  enabled: boolean
}
