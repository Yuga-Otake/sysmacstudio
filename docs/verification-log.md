# 全66UCスモーク検証ログ（指示書07-3b 作業3）

検証日: 2026-07-08。検証環境: `app/`（バッチ3b完了時点コード）を `npm run build` 成功確認後、開発サーバー（Vite）上でブラウザプレビューにより実施。

## 検証方法

- **B/M/N/S/O/P各ドメイン代表1件（計6件）**: UC-B01, UC-M05, UC-N01, UC-S08, UC-O01, UC-P06 は実際のメニュー操作・ツリーのダブルクリック・フォーム入力・ボタンクリックを通じて全ステップを実操作で完走確認した（詳細は各行の備考）。
- **残り60件**: 「入口操作→主要画面が開く」ことを確認する。具体的には、各UCの主要画面（`docs/screen-map.md` 記載の正規画面ID）に対応する実装コンポーネントを、実際のUI入口が呼び出すのと同一のストア操作（`useAppStore.openTab()` によるエディタタブオープン、`useDialogStore.openDialog()` によるダイアログオープン、`goOnline()`/`startPlayback()`/`runBuild()` 等の実操作関数呼び出し）を用いて起動し、対象コンポーネントが例外なくレンダリングされること、ストアの状態（`activeTabId`／ダイアログスタック／`playbackMode`等）が期待どおり変化することを確認した。これらの呼び出しは、対応する実UI操作（メニュー項目・ツリーのダブルクリック・ツールバーボタン）が内部的に実行するコードパスと同一である（`src/components/menuData.ts`・`src/components/MenuBar.tsx`・`src/components/MultiviewExplorer.tsx`・`src/components/Toolbar.tsx` で使用箇所を確認済み）。
- 全件の検証中、ブラウザコンソールにエラーは出力されなかった（`preview_console_logs` で確認）。
- EtherCAT/ラック配下の二次詳細画面群（UC-N04, UC-N05, UC-N07, UC-N11）は指示書のとおりスコープ外として扱い、「対象外」と記載する（`docs/gap-analysis.md`・`docs/screen-map.md` に記載の優先度低のため意図的に未実装）。

## 判定基準

- **OK**: 主要画面（8割以上）がミラーで実際に開く。
- **一部**: 主要画面は開くが一部ダイアログ・機能が欠ける（`docs/screen-map.md` の部分実装/未実装項目を含む場合）。
- **NG（対象外）**: 入口から開けない。本バッチではスコープ外化されたEtherCAT詳細系のみ該当。

## 結果一覧

### S1: 構想・機器選定

| UC-ID | 入口 | 到達確認 | 判定 | 備考 |
|---|---|---|---|---|
| UC-B01 | デスクトップ起動→SCR-START［新規プロジェクト］ | SCR-START→DLG-NEWPROJ（プロジェクト名入力）→［作成］→SCR-MAIN表示まで実UI操作で完走確認 | OK | **代表UC（B）。全10ステップ実操作で完走。** |
| UC-B02 | SCR-START［プロジェクトを開く］ | DLG-B-01（`projlist`）オープン確認。DLG-B-02/DLG-B-03（エクスポート/インポート、3.5回収項目）も実装済みで到達可能 | OK | DLG-B-02/DLG-B-03はバッチ3bで新規実装（`ProjectExportDialog`/`ProjectImportDialog`、`FileSelectDialog`流用） |

### S2: システム構成設計

| UC-ID | 入口 | 到達確認 | 判定 | 備考 |
|---|---|---|---|---|
| UC-N01 | マルチビューエクスプローラ［EtherCAT］ダブルクリック | 実UIでツリーの「EtherCAT」をダブルクリックしSCR-ECAT（`EtherCatEditor`）が開くことを確認 | OK | **代表UC（N）。実ダブルクリック操作で確認。** |
| UC-N02 | SCR-ECATマスタ右クリック→［スレーブノードアドレス書込み］ | DLG-N-01（`slaveNodeAddrWrite`）オープン確認 | OK | DLG-N-02（`networkCompareMerge`）も実装済み |
| UC-N03 | SCR-ECATスレーブ選択→［PDOマッピング設定の編集］ | DLG-N-03（`pdoMappingEdit`）オープン確認 | OK | DLG-N-04/N-05も実装済み |
| UC-N04 | EtherCATカプラユニットをダブルクリック | SCR-N-01未実装のため到達不可 | NG（対象外） | EtherCAT詳細系。指示書どおりスコープ外 |
| UC-N05 | EtherCATドライブスレーブをダブルクリック | SCR-N-02/03/04未実装のため到達不可 | NG（対象外） | 同上 |
| UC-N06 | マルチビューエクスプローラ［CPUラック］ | SCR-RACK（`RackEditor`）オープン確認 | 一部 | SCR-N-05（EtherNet/IPポート設定）・実構成比較/マージ（オンライン時）が未実装のため部分判定を維持 |
| UC-N07 | マルチビューエクスプローラ［CPU・増設ラック］（NJ系） | SCR-N-06未実装のため到達不可 | NG（対象外） | EtherCAT詳細系。指示書どおりスコープ外 |
| UC-N08 | マルチビューエクスプローラ［I/Oマップ］ | SCR-IOMAP（`IoMapEditor`）オープン確認 | OK | |
| UC-N09 | マルチビューエクスプローラ［コントローラ設定］-［動作設定］ | SCR-N-07/SCR-N-08（`CtrlOpSettingsEditor`）オープン確認 | OK | |
| UC-N10 | マルチビューエクスプローラ［内蔵EtherNet/IPポート設定］ | SCR-N-09/SCR-N-10（`EipSettingsEditor`）オープン確認 | OK | |
| UC-N12 | SCR-ECATマスタ右クリック→［ESIライブラリ表示］ | DLG-N-16（`esiLibrary`）オープン確認 | OK | |
| UC-M01 | マルチビューエクスプローラ［軸設定］配下の軸 | SCR-AXIS（`AxisSettingsEditor`）オープン確認 | OK | |
| UC-M02 | 同上（軸右クリック→［軸設定をドライブのデータで更新］） | SCR-AXIS＋DLG-M-02（`axisUpdateFromDrive`）オープン確認 | OK | |
| UC-M03 | マルチビューエクスプローラ［軸設定］配下の軸 | SCR-AXIS（`AxisSettingsEditor`）オープン確認 | OK | |
| UC-M04 | ［軸設定］右クリック→［全軸設定テーブル］ | SCR-M-01（`axisAllSettingsTable`）オープン確認 | OK | |
| UC-M05 | マルチビューエクスプローラ［軸グループ設定］配下 | SCR-M-02（`AxisGroupEditor`）を実際にツリー経由で開き、［モーション制御］欄をMC1→MC2に実UI操作で変更してDLG-M-04（実行タスクの一括変更確認）が実際に表示されることを確認 | OK | **代表UC（M）。DLG-M-04は`docs/screen-map.md`の旧記載で「到達不可」とされていたが、本検証で実UI経由の到達を確認したため同ドキュメントを是正した。** |
| UC-M06 | ［軸設定］右クリック→［エクスポート］等 | DLG-M-06〜DLG-M-09（`axisExport`等）オープン確認 | OK | |

### S3: 詳細設計・プログラミング

| UC-ID | 入口 | 到達確認 | 判定 | 備考 |
|---|---|---|---|---|
| UC-B03 | マルチビューエクスプローラ［データ］-［グローバル変数］ | SCR-VAR（`GlobalVarsEditor`）オープン確認 | OK | |
| UC-B04 | マルチビューエクスプローラ［POU］配下ラダーPOU | SCR-LD（`LadderEditor`）オープン確認。DLG-B-04（貼り付け時の照合、3.5回収項目）は編集(E)-貼り付け操作から表示 | OK | DLG-B-04はバッチ3bで新規実装（`PastePouAttrConfirmDialog`） |
| UC-B05 | マルチビューエクスプローラ［POU］配下STPOU | SCR-ST（`StEditor`）オープン確認 | OK | |
| UC-B10 | メインメニュー［編集］-［検索／置換］ | PANE-SEARCH（`SearchPane`）表示、`activeBottomTab==='search'`確認 | OK | |
| UC-M07 | カムプロファイル右クリック→［編集］ | SCR-CAM（`CamDataEditor`）オープン確認 | OK | |
| UC-M08 | 同上＋SCR-CAM［カム定義の作成/編集］ボタン | SCR-CAM＋SCR-M-03（`camDefEdit`、3.5回収項目）オープン確認 | OK | SCR-M-03はバッチ3bで新規実装（`CamDefEditDialog`、簡易版） |
| UC-N11 | メニュー［ツール］-［EtherNet/IPコネクション設定］ | DLG-N-13/SCR-N-11未実装のため到達不可（メニュー項目は外部ツール起動トーストのみ） | NG（対象外） | EtherCAT詳細系。指示書どおりスコープ外 |
| UC-O01 | マルチビューエクスプローラ［OPC UAサーバ設定］ | 実UIでツリーの「OPC UAサーバ設定」をダブルクリックしSCR-O-01（`OpcUaEditor`）が開くことを確認 | OK | **代表UC（O）。実ダブルクリック操作で確認。** |
| UC-O02 | 同上 | SCR-O-01（`OpcUaEditor`）オープン確認 | OK | |
| UC-O07 | マルチビューエクスプローラ［グローバル変数］／［OPC UAサーバ設定］ | SCR-VAR＋SCR-O-01の両タブオープン確認 | OK | |
| UC-P01 | マルチビューエクスプローラ［コントローラ設定］-［動作設定］ | SCR-CTRLCFG（`CtrlOpSettingsEditor`）オープン確認 | OK | DLG-P-01の入口はメニュー経由が実態（screen-map.md記載のとおり） |
| UC-P02 | DLG-P-01［収集設定1］/［収集設定2］ | DLG-P-01（`playbackSettings`）オープン確認 | OK | |
| UC-P03 | DLG-P-02［変数ログ出力設定］ | DLG-P-02（`playbackCollectSettings`）オープン確認 | OK | |
| UC-P04 | メニュー［ツール］-［オートメーションプレイバック］-［プレイバック設定］ | DLG-P-01（`playbackSettings`）オープン確認 | OK | |

### S4: オフラインデバッグ

| UC-ID | 入口 | 到達確認 | 判定 | 備考 |
|---|---|---|---|---|
| UC-B06 | ツールバー［ビルド］ | `runBuild()`実行で`activeBottomTab==='build'`・`isBuilding=true`を確認（PANE-BUILD） | OK | |
| UC-B07 | メインメニュー［シミュレーション］-［実行］ | `startSimulation()`実行で`simState`遷移を確認（PANE-SIM/PANE-CTRLSTATUS） | 一部 | `docs/screen-map.md`のとおりPANE-OUTPUT/PANE-SIM/PANE-CTRLSTATUSは状態表示のみの部分実装 |
| UC-B11 | メインメニュー［ファイル］-［オフライン照合］ | DLG-B-07（`offlineCompareSelect`）オープン確認 | OK | DLG-B-08/DLG-B-09も実装済み |

### S5: 現地立上げ・試運転

| UC-ID | 入口 | 到達確認 | 判定 | 備考 |
|---|---|---|---|---|
| UC-B08 | メインメニュー［コントローラ］-［通信設定］ | DLG-COMM（`comm`）オープン確認 | OK | DLG-SYNC/DLG-B-05も実装済み |
| UC-B09 | マルチビューエクスプローラ［POU］配下ラダーPOU | SCR-LD（`LadderEditor`）オープン確認 | OK | |
| UC-M09 | 軸右クリック→［MC試運転を開始する］ | SCR-AXIS（試運転対象軸）オープン確認 | OK | |
| UC-M10 | ［軸設定］右クリック→［MCモニタテーブル］ | SCR-TASK（`TaskSettingsEditor`）オープン確認 | OK | |
| UC-O03 | SCR-O-01右クリック→［サーバ証明書］ | DLG-O-03（`opcServerCert`）オープン確認 | OK | |
| UC-O04 | マルチビューエクスプローラ右クリック→［クライアント認証］ | DLG-O-04（`opcClientAuth`）オープン確認 | OK | |
| UC-O05 | 同上 | DLG-O-04（`opcClientAuth`）オープン確認 | OK | |
| UC-O06 | マルチビューエクスプローラ右クリック→［セキュリティ設定］ | DLG-O-06（`opcSecuritySettings`）オープン確認 | OK | |
| UC-O10 | マルチビューエクスプローラ［OPC UAサーバ設定］ | SCR-O-01オープン＋PANE-WATCH（`activeBottomTab==='watch'`）を確認 | OK | |
| UC-O11 | メインメニュー［シミュレーション］-［実行］ | DLG-SIMSTART（`simstart`）オープン確認 | OK | DLG-O-11a〜eも実装済み |
| UC-P05 | メニュー［ツール］-［オートメーションプレイバック］-［コントローラから変数ログを取得］ | DLG-P-05（`playbackSdCard`）オープン確認 | OK | |
| UC-P06 | メニュー［ツール］-［オートメーションプレイバック］-［プレイバックを開始］ | 実UIでメニューをたどりDLG-P-07（プレイバックを開始）を開き、ファイルパス選択→［プレイバックを開始］でDLG-P-06/SCR-P-01が表示、さらに［動画再生ウィンドウ］メニューからSCR-P-02（動画再生ウィンドウ、3.5回収項目）が実際に開くことを確認 | OK | **代表UC（P）。全ステップ実操作で完走。SCR-P-02はバッチ3bで新規実装（`PlaybackVideoWindowDialog`、モック実装）** |
| UC-P07 | メニュー［ツール］-［バックアップ］-［バックアップファイルのインポート］ | DLG-P-08（`playbackBackupImportFolder`）オープン確認 | OK | |
| UC-P08 | プレイバック開始時に自動表示 | `startPlayback()`実行で`playbackMode=true`（DLG-P-06/SCR-LD/SCR-ST/PANE-WATCH）を確認 | OK | |
| UC-P09 | 同上 | `playbackMode=true`（SCR-P-01はPlaybackPanel内に実装）を確認 | OK | |
| UC-P10 | メニュー［ツール］-［オートメーションプレイバック］-［プレイバックチャート］ | SCR-P-03（`playbackChart`）オープン確認 | OK | |
| UC-P11 | プレイバック開始時（動画指定時）に自動表示 | SCR-P-02（`playbackVideoWindow`）オープン確認（UC-P06の実操作でも確認済み） | OK | |

### S6: 運用・保守

| UC-ID | 入口 | 到達確認 | 判定 | 備考 |
|---|---|---|---|---|
| UC-S01 | ツールバー［トラブルシュート、異常履歴］ | DLG-S-01（`troubleshoot`）オープン確認 | OK | |
| UC-S02 | 同上＋メニュー［ツール］-［イベントログビューア］ | DLG-S-01＋DLG-S-02（`eventLogViewer`）オープン確認 | OK | |
| UC-S03 | メインメニュー［コントローラ］-［通信設定］（未接続状態から） | DLG-COMM（`comm`）オープン確認。DLG-S-03は通信テスト失敗シミュレート時にCommDialog内で共通confirmダイアログとして表示（実装済み） | OK | |
| UC-S04 | マルチビューエクスプローラ［データトレース設定］ | SCR-S-01（`DataTraceEditor`）オープン確認 | OK | |
| UC-S05 | 同上 | SCR-S-01（`DataTraceEditor`）オープン確認 | OK | |
| UC-S06 | メインメニュー［ファイル］-［オフライン照合］ | DLG-NEWPROJ（`newproj`、履歴管理側）＋SCR-S-02(=DLG-B-07)オープン確認 | OK | |
| UC-S07 | プロジェクトフォルダ右クリック［特定のリビジョンと比較］ | DLG-S-05（`revisionSelect`）オープン確認 | OK | |
| UC-S08 | ツールバー［オンライン］ボタン（初回・未設定コントローラへの接続） | 実UIでツールバーの［オンライン］ボタンをクリックし、`accountConfigured=false`状態でDLG-S-08（ユーザアカウント新規設定）が実際に自動表示されることを確認。パスワード入力→［設定してオンライン接続］でオンライン状態に遷移することも確認 | OK | **代表UC（S）。全ステップ実操作で完走。DLG-S-08はバッチ3bで新規実装（`FirstOnlineAccountSetupDialog`、`accountConfigured`フラグ連動）** |
| UC-S09 | 対象データ右クリック［データプロテクトの設定/解除］ | DLG-S-11（`dataProtect`）オープン確認 | OK | |
| UC-S10 | メニュー［ツール］-［バックアップ］-［コントローラのバックアップ］ | DLG-S-12（`backupDlg`）オープン確認 | OK | DLG-S-13/S-14/SCR-S-08も実装済み |
| UC-O08 | マルチビューエクスプローラ右クリック→［サーバステータス］ | DLG-O-08（`opcServerStatus`）オープン確認 | OK | |
| UC-O09 | マルチビューエクスプローラ右クリック→［稼働ログ表示］ | DLG-O-09（`opcEventLog`）オープン確認 | OK | |
| UC-P12 | SCR-TASK［オートメーションプレイバック動作モニタ］ボタン | SCR-TASK（`TaskSettingsEditor`）オープン確認 | OK | |

## 判定内訳

| 判定 | 件数 | UC-ID |
|---|---|---|
| OK | 60 | 上記表参照（一部・NGを除く全件） |
| 一部 | 2 | UC-N06, UC-B07 |
| NG（対象外） | 4 | UC-N04, UC-N05, UC-N07, UC-N11 |
| **合計** | **66** | |

## 修正した不具合

1. **`docs/screen-map.md` DLG-M-04の記載是正**: 「トリガ元のSCR-M-02が部分実装のため現状UIからは到達不可」という記載が、SCR-M-02のバッチ3b実装後（`AxisGroupEditor`の［モーション制御］欄に実際に`handleMotionControlChange`ハンドラが配線済み）は事実と異なっていた。本検証でUC-M05の実UI操作によりDLG-M-04が実際に開くことを確認し、記載を「実装済み・到達可能」に修正した。
2. **`app/src/ideas/ucGuide.ts` の説明文更新**: 「ドメインBの11件」という説明がUCガイド66件全件化後も残っていたため、「B/M/N/S/O/P全66件」に更新した。

## 残課題

- UC-N06（CPU・増設ラック構成 NX502/NX102/NX1P2）: SCR-N-05（EtherNet/IPポート設定）と実ユニット構成との比較・マージ（オンライン時）が未実装のため「一部」のまま。優先度が低いため本バッチではスコープ外。
- UC-B07（シミュレーションによるオフラインデバッグ）: PANE-OUTPUT/PANE-SIM/PANE-CTRLSTATUSが状態表示・固定ログのみの部分実装で「一部」のまま。専用ペインUIの本実装は今後の検討課題。
- UC-N04/N05/N07/N11（EtherCAT詳細系）: `docs/gap-analysis.md`記載のとおり優先度低のため引き続き意図的にスコープ外。
