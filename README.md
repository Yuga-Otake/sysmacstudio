# Sysmac Studio ミラー（アイデア試作基盤）

## プロジェクト目的

オムロン Sysmac Studio（PLCエンジニアリングツール）の画面・操作感を Web 上に再現した「ミラー」アプリです。実機・実ライセンスは不要で、以下の2つを目的としています。

1. **標準UIの再現**: マニュアル（`NJ_NXｼﾘｰｽﾞ/Sysmac Studio Version 1 オペレーションマニュアル.pdf`）を根拠に、メインウィンドウ骨格・主要エディタ（ラダー、ST、変数テーブル、EtherCAT構成、CPU・増設ラック、I/Oマップ、タスク設定、軸設定、カムデータ）・オフライン/シミュレーション時の見た目の変化を忠実に再現する。
2. **改善アイデア・SoftPLC構想の試作**: 標準UIの上に「アイデアモード」を重ね、UI改善案やSoftPLC（PC上で動く仮想ランタイム）構想をすぐに試作してチーム内に見せられる状態にする。

## 構成

```
docs/                      設計資料・UI仕様書・各フェーズの指示書
app/                       Vite + React + TypeScript 製アプリ本体
  src/
    components/            シェル（メニューバー・ツールバー・エクスプローラ等）
    editors/                各エディタ（ラダー・ST・変数テーブル等）
    data/                   モックプロジェクトデータ
    state/                  zustand ストア（画面状態・タブ・シミュレーション状態）
    styles/theme.css        配色・寸法の CSS変数定義（Sysmac Studio 標準テーマ）
    ideas/                  アイデア登録フレームワーク + サンプルアイデア本体（後述）
```

## 起動方法

```bash
cd app
npm install
npm run dev       # 開発サーバー起動（http://localhost:5173）
npm run build     # 本番ビルド（tsc -b && vite build）
```

## HTMLファイル版（単一ファイル・どこでも開ける版）

サーバーもインストールも不要で、ダブルクリックするだけで開ける単一HTMLファイル版を用意しています。

- リポジトリ直下の [`sysmac-studio-mirror.html`](./sysmac-studio-mirror.html) をダウンロードし、そのままブラウザで開いてください（`file://` で動作します）。
- 最新版を作り直したい場合は次のコマンドでビルドできます。

```bash
cd app
npm install
npm run build:html   # app/dist-html/index.html に単一HTMLとして出力
```

JS/CSSはすべて1ファイルにインライン化されているため、USBメモリでの配布やメール添付、社内共有フォルダへの設置など、どんな環境でも開けます（外部サーバーへの通信は行いません）。

## アイデアモードとは

ツールバー右端の電球アイコン（💡）をクリックすると、右側に「改善アイデア」パネルが開きます。登録済みのアイデアがカテゴリ別（UI / エディタ / SoftPLC / ワークフロー）に一覧表示され、トグルスイッチで ON/OFF を切り替えると即座に画面へ反映されます。**すべてのアイデアは既定 OFF** で、OFF の状態では標準UIの再現と完全に同一の表示になります。

### 同梱のサンプルアイデア（3件）

| アイデア | カテゴリ | 内容 |
|---|---|---|
| コマンドパレット | UI | `Ctrl+Shift+P` で中央上部にパレットを表示。マルチビューエクスプローラのツリー項目・メニューコマンドをあいまい検索して即座にジャンプ/実行できる |
| ライトテーマ | UI | 標準テーマはダーク基調。`theme.css` の CSS変数を差し替えるライト配色を ON にすると全画面が即座に切り替わる |
| SoftPLCランタイムパネル | SoftPLC | 下部ペインに「SoftPLC」タブを追加。PC上で動く仮想ランタイムのコンセプト画面（状態、スキャンタイム推移グラフ、CPU/メモリ使用率、デプロイ先一覧、開始/停止ボタン）を表示。シミュレーション実行（ツールバーの ▶SIM）と連動して値が動く |

## ユーザビリティ評価の使い方

アイデアパネルの「ジャーニーマップ」と「UCガイド」を組み合わせることで、被験者タスクを使ったユーザビリティ評価をミラー上で進行できます。

1. アイデアパネル（💡）で「ジャーニーマップ」をONにすると、ツールバーに地図アイコンが現れます。クリックするとタブとして開き、6ステージ×4ペルソナ・全66UCのカスタマージャーニーマップが表示されます。ステージカードをクリックすると該当UC一覧・ペインポイント・改善アイデアが確認できます。
2. UCチップをクリックすると、実装済みの主要画面があればそのエディタタブが開き、`app/src/data/usecases.ts`（実体は `app/src/data/ucSteps/`）に手順データがあれば「UCガイド」パネルが自動でONになりそのUCが選択されます。
3. UCガイドパネル（画面右側）は手順をチェックリスト形式で表示します。被験者に実際の操作をしてもらいながら1ステップずつチェックを入れて進行できます。ミラー未実装の操作にはグレー表示＋「（ミラー未実装）」の注記が付き、評価対象外であることが一目でわかります。
4. 実際にクリックした回数はツールバー操作・メニュー操作・ダイアログ操作に連動して自動カウントされ、UCガイドパネル内のクリック数表示で確認できます（メモ欄に所見を記録可能）。UC文書記載の想定クリック数（`docs/usecases/`各UCの手順表）と実測値を比較し、迷いや手戻りの発生箇所を特定するのに使えます。
5. どのUCがミラーで「辿れる／一部／未対応」かはジャーニーマップの辿れる率バッジ、または `docs/verification-log.md`（全66UCのスモーク検証結果）で確認できます。

## 改善アイデアの追加手順

アイデアは `app/src/ideas/` に **1ファイル1アイデア** で登録します。以下は「ツリー項目のカラーコードをテキストラベル付きで表示する」という架空のアイデアを追加する例です。

### 1. アイデア定義ファイルを追加する

`app/src/ideas/colorCodeLabel.ts` を新規作成し、`Idea` 型を満たすオブジェクトを default ではなく named export します。

```ts
// app/src/ideas/colorCodeLabel.ts
import type { Idea } from './types'

export const colorCodeLabelIdea: Idea = {
  id: 'color-code-label',           // useIdea() から参照する一意なID
  title: 'カラーコードラベル表示',
  description: 'ツリー項目のカラーコードの横に分類名のテキストラベルを表示する。',
  category: 'UI',                    // 'UI' | 'エディタ' | 'SoftPLC' | 'ワークフロー'
  enabled: false,                    // 既定は必ず false (OFF) にする
}
```

### 2. レジストリに登録する

`app/src/ideas/registry.ts` の配列に1行追加するだけで、アイデアパネルの一覧に表示されるようになります。

```ts
import { colorCodeLabelIdea } from './colorCodeLabel'

export const ideaRegistry: Idea[] = [
  commandPaletteIdea,
  lightThemeIdea,
  softplcRuntimeIdea,
  colorCodeLabelIdea, // 追加
]
```

### 3. 対象コンポーネントに `useIdea` で分岐を入れる

表示を変えたいコンポーネント（例: `app/src/components/MultiviewExplorer.tsx`）で `useIdea('id')` を呼び、真偽値に応じて表示を分岐します。

```tsx
import { useIdea } from '../ideas/useIdeaStore'

function TreeNodeRow({ node }: { node: TreeNode }) {
  const colorLabelOn = useIdea('color-code-label')
  return (
    <div className="ss-tree-row">
      {/* ...既存の表示... */}
      {colorLabelOn && node.colorCode && <span className="ss-idea-color-label">{node.colorCode}</span>}
    </div>
  )
}
```

`useIdea('id')` は対象アイデアが ON のときだけ `true` を返す zustand セレクタフックです。OFF のときは何もレンダリングしない（＝標準UIのまま）ようにするのがルールです。

### 4. 配色を変える場合は CSS変数を使う

新しい色が必要な場合は、コンポーネント側にハードコードせず `app/src/styles/theme.css` に `--ss-*` 変数を追加するか、`app/src/ideas/lightTheme.css` のように「アイデア専用の上書きCSSファイル」を追加して既存変数を上書きする形にしてください。ハードコード色を増やさないことで、ライトテーマ等の他のアイデアと組み合わせても破綻しません。

### 5. 動作確認

```bash
npm run dev
```

アイデアパネルを開き、追加したアイデアが一覧に表示されること、トグル ON/OFF で表示が切り替わること、OFF に戻すと標準表示に戻ることを確認してください。

## 制約・設計方針

- 全アイデア OFF 時は既存の標準UI再現と完全に同一の表示になること
- 配色は `theme.css`（または各アイデアの上書きCSS）の CSS変数に集約し、コンポーニントにハードコード色を増やさないこと
- アイデアの有効/無効状態は `app/src/ideas/useIdeaStore.ts`（zustand ストア）が一元管理する
