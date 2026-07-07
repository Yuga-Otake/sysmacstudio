import type { Idea } from './types'

// サンプルアイデア1: コマンドパレット
// Ctrl+Shift+P で中央上部にパレットを開き、ツリー項目・メニューコマンドを
// あいまい検索して即ジャンプ/実行できるようにする。
// 実装本体: src/components/CommandPalette.tsx（AppShell.tsx に常時マウントし、
// useIdea('command-palette') が true のときのみキーイベントを購読する）
export const commandPaletteIdea: Idea = {
  id: 'command-palette',
  title: 'コマンドパレット',
  description:
    'Ctrl+Shift+P で中央上部にパレットを開き、マルチビューエクスプローラのツリー項目やメニューコマンドをあいまい検索して即座にジャンプ/実行できるようにする。',
  category: 'UI',
  enabled: false,
}
