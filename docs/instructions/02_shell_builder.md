# 指示書02: メインウィンドウ骨格（シェル）の実装

**あなた（Sonnet）自身が実作業担当者です。** この指示書に従い、自分でツールを使って実装・検証まで完遂してください。他者への再委任はしないこと。

## 目的
`C:\Users\yugao\Downloads\sysmacstudio\app\` に Sysmac Studio のメインウィンドウを模した Web アプリの骨格を作る。見た目の忠実度を最優先。実制御は不要。

## 必読
- 仕様書: `C:\Users\yugao\Downloads\sysmacstudio\docs\ui-spec.md`（画面の文言・構造・配色はすべてこれに従う）
- 計画書: `C:\Users\yugao\Downloads\sysmacstudio\docs\PLAN.md`

## 技術要件
- Vite + React + TypeScript（`npm create vite@latest app -- --template react-ts` 相当。作業ディレクトリ直下に `app/` を作る）
- 状態管理: zustand
- 配色・寸法は `src/styles/theme.css` の CSS変数に集約（ui-spec.md 第8章の変数案を採用）
- UIフォントは `"Meiryo UI", "Yu Gothic UI", sans-serif` 系。Windowsデスクトップアプリらしい密度（小さめフォント、細いボーダー）
- 外部UIライブラリ（MUI等)は使わない。自前CSSで再現する

## 実装スコープ（このフェーズ）
1. **アプリ全体レイアウト**: メニューバー / ツールバー / 左: マルチビューエクスプローラ + コントローラ状態ペイン / 中央: エディットペイン（タブ切替） / 右: ツールボックス / 下部: タブ付きペイン（出力・ビルド・ウォッチ） / ステータスバー。ペイン境界はドラッグでリサイズ可能に（自前実装でよい）
2. **メニューバー**: ui-spec.md のメニュー階層をそのまま表示（クリックでドロップダウン表示。ほとんどの項目は動作せずでよいが、後述の動作項目のみ機能させる）
3. **マルチビューエクスプローラ**: ui-spec.md のツリーを完全再現（展開/折りたたみ、選択、ダブルクリックでエディットペインにタブを開く）。アイコンはインラインSVGで雰囲気を再現
4. **エディットペイン**: タブバー（開いたエディタのタブ、閉じるボタン）。エディタ本体は各種プレースホルダ（「◯◯エディタ（フェーズ3で実装）」表示）でよいが、タブ機構は完成させる
5. **下部ペイン**: 出力/ビルド/ウォッチのタブ切替。ビルドタブはエラー一覧のグリッド（モック行数件）
6. **動作させる項目**: 表示メニューからの各ペイン表示切替、プロジェクト→ビルド（下部ビルドタブにモック結果を出す）、シミュレーション→実行/停止（ステータスバーとウィンドウの配色がオンライン系表示に変わる）
7. **モックデータ**: `src/data/mockProject.ts` に架空プロジェクト（NX102、プログラム2本、FB数個、軸2軸、EtherCATスレーブ3台程度）を定義し、ツリーに反映
8. **プレビュー設定**: `C:\Users\yugao\Downloads\sysmacstudio\.claude\launch.json` を作成（name: "app", npm run dev, Viteのポート）

## ディレクトリ構成（従うこと）
```
app/src/
  components/   # MenuBar, Toolbar, MultiviewExplorer, EditPane, Toolbox, BottomPane, StatusBar, ControllerStatus
  editors/      # フェーズ3用（今回はプレースホルダのみ）
  state/        # zustand ストア（開いているタブ、ペイン表示状態、オンライン状態）
  data/         # mockProject.ts
  styles/       # theme.css ほか
```

## 検証（必須）
- `npm run build` が警告なしで通ること
- `npm run dev` を起動し、preview ツール群（preview_start / preview_screenshot / preview_snapshot）で: 全ペインが表示される / ツリーのダブルクリックでタブが開く / シミュレーション実行で配色が変わる、を確認すること

## 完了報告
最終メッセージに: 作成ファイル一覧の要約、検証結果（ビルド可否・確認した動作）、ui-spec.md との差異や未再現点のリストを返すこと。
