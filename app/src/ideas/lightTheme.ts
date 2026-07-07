import type { Idea } from './types'

// サンプルアイデア2: ライトテーマ
// 標準テーマがダーク基調になったため、旧来のライト配色をアイデアとして提供する。
// theme.css のCSS変数を差し替えるライト配色。ONにすると全画面が即座に切り替わる。
// 実装本体: src/ideas/lightTheme.css（CSS変数の上書き）+ AppShell.tsx でルート要素に
// クラス付与する分岐（useIdea('light-theme')）
export const lightThemeIdea: Idea = {
  id: 'light-theme',
  title: 'ライトテーマ',
  description:
    'theme.css のCSS変数を差し替えるライト配色。ONにすると全画面が即座に切り替わる。標準のダーク配色に対して、明るい環境での視認性を優先したい場合の代替案。',
  category: 'UI',
  enabled: false,
}
