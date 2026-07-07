import type { Idea } from './types'

// アイデア: UCガイド。
// ONにすると画面右側に小パネルが出て、docs/usecases/ のUC一覧（B/M/N/S/O/P全66件）から
// 1つ選ぶと手順チェックリストを表示し、チェックを付けながら被験者タスクを進行できる。
// ミラー未実装のステップはグレー表示＋「（ミラー未実装）」注記が付く。
// 評価用のクリック数メモ欄付き（useAppStore.clickCountと連動）。
// 実装本体: src/ideas/UcGuidePanel.tsx、data: src/data/usecases.ts（src/data/ucSteps/配下に分割）
export const ucGuideIdea: Idea = {
  id: 'uc-guide',
  title: 'UCガイド（ユーザビリティ評価支援）',
  description:
    '画面右側に小パネルを表示し、ユースケース文書（B/M/N/S/O/P全66件）から1つ選んで手順チェックリストを表示。チェックを付けながら被験者タスクを進行できる。ミラー未実装のステップはグレー表示され注記が付く。実クリック数の自動カウンタとメモ欄付き。',
  category: 'ワークフロー',
  enabled: false,
}
