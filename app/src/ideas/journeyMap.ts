import type { Idea } from './types'

// アイデア: ジャーニーマップ。
// ONにするとツールバー右側に地図アイコンのボタンが現れ、クリックでミラー内の
// インタラクティブジャーニーマップ（6ステージ×4ペルソナ、66UC）タブが開く。
// メニュー[ツール(T)]にも[ジャーニーマップ]項目が追加される（アイデアON時のみ有効）。
// ステージ→UC→実装済みエディタ／UCガイドへとクリックで辿れる、ユーザビリティ評価の入口。
// 実装本体: src/components/JourneyMap.tsx、data: src/data/journey.ts
export const journeyMapIdea: Idea = {
  id: 'journey-map',
  title: 'ジャーニーマップ（ユーザビリティ評価の入口）',
  description:
    'ツールバーとメニュー[ツール(T)]から、6ステージ×4ペルソナ・66UCのカスタマージャーニーマップをタブとして開く。ステージクリックで詳細（UC・ペインポイント・改善アイデア）を表示し、UCチップから実装済み画面やUCガイドへ直接遷移できる。',
  category: 'ワークフロー',
  enabled: false,
}
