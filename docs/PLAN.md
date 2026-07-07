# Sysmac Studio ミラー計画書（設計・段取り）

## 目的
- Sysmac Studio の画面・操作を模したWebアプリ（ミラー）を作り、UI改善アイデアやSoftPLC構想をすぐ試作できる土台にする。
- 実機・実ライセンス不要でチーム内にアイデアを見せられる状態にする。

## 成果物
`app/` 配下の Vite + React + TypeScript 製シングルページアプリ。実制御はしない「見た目と操作感のミラー」+ アイデア試作用の拡張ポイント。

## 技術方針
- Vite + React + TypeScript（Node 22 確認済み）
- 状態管理: zustand（軽量・アイデア差し替えが容易）
- 配色・寸法は CSS変数に集約（テーマ差し替え＝改善アイデア試作を容易に）
- 各エディタは独立コンポーネント（`src/editors/`）。モックデータは `src/data/` に分離。
- 「アイデアモード」トグルを設け、標準UIと改善案UIを切替表示できる構造にする（後続フェーズ）。

## 画面スコープ（ミラー対象）
1. メインウィンドウ骨格: メニューバー / ツールバー / マルチビューエクスプローラ / エディットペイン（タブ） / ツールボックス / 下部タブ（出力・ウォッチ・ビルド等）/ ステータスバー / コントローラ状態ペイン
2. エディタ群: ラダー(LD) / ST / グローバル変数・データ型テーブル / EtherCAT構成 / CPU・増設ラック / I/Oマップ / タスク設定 / モーション軸設定 / カムデータ
3. 動作モック: オフライン⇔オンライン（シミュレーション）切替時の色・状態変化、ウォッチ値の擬似更新

## フェーズと分担（実作業は全て Sonnet サブエージェント）
| フェーズ | 内容 | 指示書 | 状態 |
|---|---|---|---|
| 1 | オペレーションマニュアルからUI仕様抽出 → `docs/ui-spec.md` | `docs/instructions/01_ui_spec_scout.md` | 完了 |
| 2 | メインウィンドウ骨格の実装（シェル） | `docs/instructions/02_shell_builder.md` | 完了 |
| 3 | 各エディタ実装 | `docs/instructions/03_editors.md` | 完了 |
| 4 | アイデアモード（アイデア登録フレームワーク＋サンプル3件）+ 仕上げ（README作成等） | `docs/instructions/04_idea_mode.md` | 完了 |
| 5 | 実機スクリーンショットに基づく配色・スタイル補正（標準＝ダーク化） | `docs/instructions/05_theme_correction.md` | 完了 |
| 6 | ユースケース洗い出し＋クリック単位手順＋画面遷移の文書化（6ドメイン並列、UC66件） → `docs/usecases/` | `docs/instructions/06_usecase_scouts.md` | 完了 |
| 6z | 画面台帳の統合（正規132画面）・全体遷移図・実装ギャップ分析 → `docs/usecases/README.md`, `docs/screen-map.md`, `docs/gap-analysis.md` | `docs/instructions/06z_consolidation.md` | 完了 |
| 7-1 | 遷移実装バッチ1: モーダル基盤＋スタートページ＋共通ダイアログ（通信設定/同期/新規作成/モード切替等）＋UC-B01〜B11完走＋UCガイドidea | `docs/instructions/07_transitions_batch1.md` | 完了 |
| 7-2 | 遷移実装バッチ2: 各ドメイン主要画面（データトレース/トラブルシュート/MC試運転/OPC UA設定/プレイバック等）＋UCガイド・辿れる率更新 | `docs/instructions/07_transitions_batch2.md` | 完了 |
| 7-3a | 遷移実装バッチ3a: 低頻度ダイアログ一括（汎用フォーム/ファイル選択モックで量産）→ 実装済み107/部分4/未実装21に到達 | `docs/instructions/07_transitions_batch3a.md` | 完了 |
| 7-3b | 遷移実装バッチ3b: UCガイド手順データ66件全件化＋辿れる率最終更新＋小粒残課題回収＋全UCスモーク検証（`docs/verification-log.md`） | `docs/instructions/07_transitions_batch3b.md` | 完了 |
| 8a | カスタマージャーニーマップ文書（ライフサイクル6ステージ×ペルソナ4種、ペインポイント73件・改善アイデア34件、66UCマッピング）→ `docs/journey.md` | `docs/instructions/08a_journey_doc.md` | 完了 |
| 8b | ミラー内インタラクティブジャーニーマップ（アイデア「ジャーニーマップ」: ステージ→UC→画面ジャンプ、UCガイド連動） | `docs/instructions/08b_journey_map_ui.md` | 完了 |

全フェーズ完了（2026-07-08）。`app/` は実機準拠ダーク配色の標準UI再現＋アイデアモード（コマンドパレット／ライトテーマ／SoftPLCランタイムパネル／UCガイド／ジャーニーマップ）まで実装済み。UCガイド手順データは66件全件化済み（`app/src/data/ucSteps/`）、全66UCのスモーク検証結果は `docs/verification-log.md` を参照。改善アイデアの追加手順はリポジトリルートの `README.md` を参照。

## 一次資料
- `NJ_NXｼﾘｰｽﾞ/Sysmac Studio Version 1 オペレーションマニュアル.pdf`（UIの主資料）
- 補助: ソフトウェア編 / モーション制御編 / EtherCATポート編
