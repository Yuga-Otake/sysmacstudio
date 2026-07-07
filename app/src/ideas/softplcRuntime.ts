import type { Idea } from './types'

// サンプルアイデア3: SoftPLCランタイムパネル
// 下部ペインに「SoftPLC」タブを追加し、PC上で動く仮想ランタイムのコンセプト画面
// （ランタイム状態、スキャンタイム推移のミニグラフ、CPU/メモリ使用率、
// デプロイ先一覧、開始/停止ボタン）をモックで表示する。
// シミュレーション実行(simState)と連動して値が動く。
// 実装本体: src/components/SoftPlcPanel.tsx、BottomPane.tsx でタブ追加分岐
// （useIdea('softplc-runtime')）
export const softplcRuntimeIdea: Idea = {
  id: 'softplc-runtime',
  title: 'SoftPLCランタイムパネル',
  description:
    '下部ペインに「SoftPLC」タブを追加。PC上で動く仮想ランタイムのコンセプト画面（ランタイム状態、スキャンタイム推移のミニグラフ、CPU/メモリ使用率、デプロイ先一覧（ローカル/IPC/コンテナ）、開始/停止ボタン）をモックで表示する。シミュレーション実行と連動して値が動く。',
  category: 'SoftPLC',
  enabled: false,
}
