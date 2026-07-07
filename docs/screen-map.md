# 統合画面台帳・全体遷移図

`docs/usecases/<B|M|N|S|O|P>/screens.md`（6ファイル、計142行）を1つの画面台帳に統合したもの。ID重複の正規化方針・全体遷移図・実装状況を示す。実装状況の判定は `app/src/components/`, `app/src/editors/`, `app/src/state/useAppStore.ts`, `app/src/state/useDialogStore.ts`, `app/src/data/mockProject.ts` を読んで行った（2026-07-07時点、指示書07-3b バッチ3b完了時点のコード）。

関連文書:
- ユースケース総索引: `docs/usecases/README.md`
- フェーズ7実装計画の材料: `docs/gap-analysis.md`
- 画面遷移実装 バッチ3a: `docs/instructions/07_transitions_batch3a.md`
- 画面遷移実装 バッチ3b（仕上げ）: `docs/instructions/07_transitions_batch3b.md`

## サマリ

| 区分 | 件数 |
|---|---|
| 統合後の正規画面ID総数 | 132 |
| うち実装済み | 115 |
| うち部分実装 | 3 |
| うち未実装 | 14 |
| 元データ行数（6ファイル合計、突合用） | 142 |
| 正規化により統合した別名の組数 | 6組（対象10行を統合、正規画面側に6行として集約） |

内訳の突合: 元142行のうち、SCR-MAIN・DLG-SYNC・DLG-COMM・PANE-WATCH・DLG-NEWPROJ・SCR-START・SCR-LD・SCR-ST・PANE-OUTPUT等の「共通画面（複数ドメインが同一IDを重複記載）」を1行に集約し、かつ「別名対応表」の6組（SCR-IOMAP拠出1行、SCR-N-07→SCR-CTRLCFG統合1行、SCR-S-02→DLG-B-07統合1行、SCR-S-03→DLG-B-08統合1行、SCR-S-04→詳細照合統合1行、DLG-M-11→DLG-M-03統合1行）を正規側の6行に集約した結果、統合画面台帳は132行になった。

**2026-07-07時点（バッチ1〜3b完了）の実装済み(115件)の内訳**: 基本フロー一式（SCR-START/SCR-MAIN/DLG-NEWPROJ/DLG-B-01/SCR-VAR/SCR-DT/SCR-LD/SCR-ST/PANE-BUILD/DLG-COMM/DLG-SYNC/DLG-B-05/PANE-WATCH/SCR-IOMAP/PANE-SEARCH/DLG-B-06/PANE-SEARCHRESULT/DLG-B-07/DLG-B-08/詳細照合画面/DLG-B-09/DLG-SIMSTART/DLG-B-02/DLG-B-03/DLG-B-04）、Mドメイン全件（SCR-AXIS/SCR-M-01/SCR-M-02/SCR-M-03/SCR-CAM/SCR-M-04/PANE-MCMON/DLG-M-02〜10）、Nドメインの主要部（SCR-ECAT/DLG-N-01〜05/SCR-RACK/DLG-N-09/DLG-N-10/DLG-N-12/SCR-N-08/SCR-N-09/SCR-N-10/DLG-N-16）、Sドメイン全件（DLG-S-01/DLG-S-02/DLG-S-03/SCR-S-01/SCR-S-02〜04/DLG-S-05/SCR-S-05/SCR-S-06/DLG-S-07/DLG-S-08/DLG-S-09〜14）、OPC UAドメイン全件（SCR-O-01/DLG-O-03〜09/DLG-O-11a〜e）、プレイバックドメイン全件（SCR-CTRLCFG/DLG-P-01〜10/DLG-P-11〜13/DLG-OPTION/SCR-P-02）、SCR-TASK。詳細は各ドメイン表を参照。

**部分実装(3件)の内訳**: PANE-OUTPUT, PANE-SIM, PANE-CTRLSTATUS（状態表示・固定ログのみ）

**未実装(14件)の内訳**: SCR-N-01, DLG-N-06, DLG-N-07, SCR-N-02, SCR-N-03, DLG-N-08, SCR-N-04, SCR-N-05, SCR-N-06, DLG-N-11, DLG-N-13, SCR-N-11, DLG-N-14, DLG-N-15（N、EtherCAT/ラック配下の二次画面群、DLG-N-13以降のEtherNet/IPコネクション設定系。gap-analysis.md記載のとおり優先度低のため引き続きスコープ外）

実装状況の判定基準:
- **実装済み**: 対応する専用コンポーネント（`app/src/editors/` のエディタ、または `app/src/components/dialogs/` のダイアログ）が存在し、UC文書の手順表どおりの入口（メニュー/右クリック/ボタン）から開閉でき、画面の主要素（一覧・入力欄・基本操作）が動作する。複数の正規画面IDを1つのコンポーネントが束ねて実装している場合（例: `CtrlOpSettingsEditor`がSCR-CTRLCFG/SCR-N-08を、`EipSettingsEditor`がSCR-N-09/SCR-N-10を兼ねる）や、既存の類似ダイアログを流用している場合（例: DLG-S-05選択後にDLG-B-08を流用、DLG-O-11d/eがDLG-O-03/DLG-O-06を流用）、簡易フォーム・簡易ダイアログとして実装している場合（例: バッチ3bのSCR-M-02/SCR-M-03/SCR-P-02）も実装済みとして計上している。
- **部分実装**: 状態表示・固定ログ等、画面の骨格のみで主要な操作ができない（PANE-OUTPUT/PANE-SIM/PANE-CTRLSTATUS）。
- **未実装**: コード内に対応するコンポーネント・プレースホルダが一切ない。バッチ3bの時点では、EtherCAT/ラック配下の二次的な詳細画面群（スレーブターミナル・ドライブ・NJユニットエディタ・EtherNet/IPコネクション設定、gap-analysis.md記載のとおり優先度が低いため意図的にスコープ外としている）のみが残っている。

## 統合画面台帳

正規化した画面IDを軸に、ドメイン横断でマージした表。「登場UC」は全ドメインの合算。「実装状況」は前述基準による。

### 共通・基本フロー（Bドメイン中心）

| 正規画面ID | 名称 | 種別 | 遷移元 | 登場UC | 実装状況 |
|---|---|---|---|---|---|
| SCR-START | スタートページ | 画面 | Sysmac Studio起動直後 | UC-B01, UC-B02, UC-P07 | 実装済み（StartPage） |
| SCR-MAIN | メインウィンドウ | 画面 | 全UCの起点 | 全UC共通 | 実装済み（AppShell） |
| DLG-NEWPROJ | プロジェクトのプロパティ画面 | ダイアログ | SCR-START［新規プロジェクト］、DLG-B-01［プロパティ］等 | UC-B01, UC-B02, UC-S06, UC-P07 | 実装済み（NewProjectDialog） |
| DLG-B-01 | プロジェクト一覧画面 | ダイアログ | SCR-START［プロジェクトを開く］ | UC-B02 | 実装済み（ProjectListDialog） |
| DLG-B-02 | プロジェクトをエクスポートダイアログ | ダイアログ（ファイル保存） | DLG-B-01［エクスポート］、SCR-MAIN［ファイル］-［エクスポート］ | UC-B02 | 実装済み（ProjectExportDialog、バッチ3b対応。FileSelectDialogのexportモードを流用） |
| DLG-B-03 | ファイルをインポートダイアログ | ダイアログ（ファイル選択） | SCR-START［インポート］、SCR-MAIN［ファイル］-［インポート］ | UC-B02 | 実装済み（ProjectImportDialog、バッチ3b対応。FileSelectDialogのimportモードを流用） |
| SCR-VAR | グローバル変数テーブル | 画面（エディットウィンドウ） | マルチビューエクスプローラ［データ］-［グローバル変数］ | UC-B03, UC-B09, UC-N08, UC-N11, UC-O07 | 実装済み（GlobalVarsEditor） |
| SCR-DT | データ型エディタ | 画面（エディットウィンドウ） | マルチビューエクスプローラ［データ］-［データ型］ | UC-B03 | 実装済み（DataTypeEditor） |
| SCR-LD | ラダーエディタ | 画面（エディットウィンドウ） | マルチビューエクスプローラ［POU］配下ラダーPOU | UC-B04, UC-B06, UC-B09, UC-P08 | 実装済み（LadderEditor） |
| SCR-ST | STエディタ | 画面（エディットウィンドウ） | マルチビューエクスプローラ［POU］配下STPOU | UC-B05, UC-B06, UC-B09, UC-P08 | 実装済み（StEditor） |
| PANE-BUILD | ビルドウィンドウ | ペイン（下部） | プログラムチェック/ビルド実行時に自動表示 | UC-B06 | 実装済み（BottomPane内BuildTab、エラー行ダブルクリックで該当箇所ジャンプ対応済み） |
| PANE-OUTPUT | アウトプットウィンドウ | ペイン（下部） | ビルド/リビルド実行時に自動表示 | UC-B06, UC-N12, UC-S10 | 部分実装（BottomPane内、固定テキストログ） |
| PANE-SIM | シミュレーションウィンドウ | ペイン（オフライン時のみ） | メインメニュー［表示］-［シミュレーションウィンドウ］ | UC-B07 | 部分実装（simState管理のみ、専用ペインUIなし） |
| PANE-CTRLSTATUS | コントローラステータスウィンドウ | ペイン（オンライン/シミュレータ時） | オンライン/シミュレータ接続完了時に自動表示 | UC-B07, UC-B08 | 部分実装（ControllerStatus、ランプ表示のみ） |
| DLG-COMM | 通信設定ダイアログ | ダイアログ | メインメニュー［コントローラ］-［通信設定］ | UC-B08, UC-S03, UC-O01 | 実装済み（CommDialog） |
| DLG-SYNC | 同期ウィンドウ | ダイアログ | メインメニュー［コントローラ］-［同期］ | UC-B08, UC-M08, UC-N02/04/06/09/10/11, UC-O01/02/07, UC-P01 | 実装済み（SyncDialog） |
| DLG-B-05 | 詳細照合ウィンドウ（同期） | ダイアログ | DLG-SYNC対象行［詳細照合］ | UC-B08 | 実装済み（SyncDetailDialog） |
| PANE-WATCH | ウォッチウィンドウ | ペイン | メインメニュー［表示］-［ウォッチウィンドウ］ | UC-B09, UC-O10, UC-P08 | 実装済み（BottomPane内WatchTab、右クリックのセット/リセット/強制値リフレッシュ・テーブル形式切替・プレイバック再生位置連動まで対応済み） |
| SCR-IOMAP | I/Oマップ | 画面（エディットウィンドウ） | マルチビューエクスプローラ［I/Oマップ］ | UC-B09, UC-N08 | 実装済み（IoMapEditor） |
| PANE-SEARCH | 検索／置換ウィンドウ | ペイン | メインメニュー［編集］-［検索／置換］ | UC-B10 | 実装済み（SearchPane） |
| DLG-B-06 | 検索／置換範囲の選択ダイアログ | ダイアログ | PANE-SEARCH検索範囲「選択項目」 | UC-B10 | 実装済み（SearchScopeDialog） |
| PANE-SEARCHRESULT | 検索／置換結果ウィンドウ | ペイン（下部） | PANE-SEARCH［すべて検索］［すべて置換］ | UC-B10 | 実装済み（SearchResultPane） |
| DLG-B-07 | 照合対象プロジェクト選択ウィンドウ ※統合 | ダイアログ | メインメニュー［ファイル］-［オフライン照合］ | UC-B11, UC-S06 | 実装済み（OfflineCompareSelectDialog） |
| DLG-B-08 | オフライン照合ウィンドウ ※統合 | ダイアログ | DLG-B-07［開く］ | UC-B11, UC-S06 | 実装済み（OfflineCompareResultDialog） |
| （詳細照合画面／オフライン照合） | 詳細照合画面（オフライン照合内） ※統合 | 画面内切替 | DLG-B-08対象行［詳細照合］ | UC-B11, UC-S06 | 実装済み（OfflineCompareResultDialog内切替表示） |
| DLG-B-09 | 印刷ダイアログ（オフライン照合結果） | ダイアログ | DLG-B-08［印刷］ | UC-B11 | 実装済み（PrintDialog） |
| DLG-B-04 | 貼り付け時の照合ダイアログ | ダイアログ | POUコピー＆貼り付け時、属性相違時 | UC-B04 | 実装済み（PastePouAttrConfirmDialog、バッチ3b対応。編集(E)-貼り付け操作から常時表示するモック実装） |
| DLG-SIMSTART | シミュレーション開始ダイアログ | ダイアログ | メインメニュー［シミュレーション］-［実行］ | UC-B07, UC-O11 | 実装済み（SimStartDialog） |

### モーション・カム（Mドメイン）

| 正規画面ID | 名称 | 種別 | 遷移元 | 登場UC | 実装状況 |
|---|---|---|---|---|---|
| SCR-AXIS | 軸パラメータ設定ビュー | 画面（エディットウィンドウ） | マルチビューエクスプローラ［軸設定］配下の軸 | UC-M01, UC-M02, UC-M03 | 実装済み（AxisSettingsEditor） |
| SCR-M-01 | 全軸設定テーブル | 画面（エディットウィンドウ） | ［軸設定］右クリック→［全軸設定テーブル］ | UC-M04 | 実装済み（AxisAllSettingsTableDialog。仕様上は専用エディットウィンドウだが、本実装ではダイアログ形式で代替） |
| SCR-M-02 | 軸グループパラメータ設定 | 画面（エディットウィンドウ） | マルチビューエクスプローラ［軸グループ設定］配下 | UC-M05 | 実装済み（AxisGroupEditor、バッチ3b対応。軸グループ基本設定/動作設定の切替フォーム。モーション制御欄変更時にDLG-M-04を呼び出す導線を実装） |
| SCR-CAM | カムエディタ | 画面（エディットウィンドウ） | カムプロファイル右クリック→［編集］ | UC-M07, UC-M08 | 実装済み（CamDataEditor） |
| SCR-M-03 | カム定義編集画面 | 画面（エディットウィンドウ） | カム定義右クリック→［編集］ | UC-M08 | 実装済み（CamDefEditDialog、バッチ3b対応。SCR-CAM(CamDataEditor)の［カム定義の作成/編集］ボタンから開くダイアログとして簡易実装） |
| SCR-M-04 | MC試運転画面 | 画面（ツール占有） | 軸右クリック→［MC試運転を開始する］ | UC-M09 | 実装済み（McTrialEditor） |
| PANE-MCMON | 軸ステータスモニタ（MCモニタテーブル） | ペイン（ツールウィンドウ） | ［軸設定］右クリック→［MCモニタテーブル］ | UC-M10 | 実装済み（McMonitorTableDialog。仕様上は専用ツールウィンドウだが、本実装ではダイアログ形式で代替） |
| DLG-M-02 | 軸設定をドライブのデータで更新: 実行確認 | ダイアログ | ［軸設定］右クリック→［軸設定をドライブのデータで更新］ | UC-M02 | 実装済み（AxisUpdateFromDriveDialog） |
| DLG-M-03 | 軸の表示選択ダイアログボックス ※統合（DLG-M-11を吸収） | ダイアログ | 全軸設定テーブル／MCモニタテーブル右クリック→［軸の表示選択］ | UC-M04, UC-M10 | 実装済み（AxisDisplaySelectDialog） |
| DLG-M-04 | 軸グループ 実行タスク一括変更確認ダイアログ | ダイアログ | 軸グループ基本設定［モーション制御］欄変更（形NX701のみ） | UC-M05 | 実装済み（AxisGroupTaskChangeConfirmDialog。SCR-M-02（AxisGroupEditor）の［モーション制御］欄変更操作から実際にUI経由で到達可能なことを07-3b検証で確認済み） |
| DLG-M-05 | 軸グループ設定 複数選択削除ダイアログボックス | ダイアログ | ［軸グループ設定］右クリック→［複数選択削除］ | UC-M05 | 実装済み（AxisGroupMultiDeleteDialog） |
| DLG-M-06 | 軸設定 エクスポートダイアログボックス | ダイアログ | ［軸設定］右クリック→［エクスポート］ | UC-M06 | 実装済み（AxisExportDialog） |
| DLG-M-07 | 軸設定 インポートダイアログボックス | ダイアログ | ［軸設定］右クリック→［インポート］ | UC-M06 | 実装済み（AxisImportDialog） |
| DLG-M-08 | インポートファイルとプロジェクトのデバイス比較結果 | ダイアログ | DLG-M-07［実行］、デバイス相違時 | UC-M06 | 実装済み（AxisImportDeviceCompareDialog） |
| DLG-M-09 | 軸グループ設定 エクスポートダイアログボックス | ダイアログ | ［軸グループ設定］右クリック→［エクスポート］ | UC-M06 | 実装済み（AxisGroupExportDialog） |
| DLG-M-10 | MC試運転 開始時の安全確認警告ダイアログ | ダイアログ | 軸右クリック→［MC試運転を開始する］ | UC-M09 | 実装済み（McTrialWarningDialog、キャンセルボタンあり＝安全側の仮仕様で実装） |

### ネットワーク構成（Nドメイン）

| 正規画面ID | 名称 | 種別 | 遷移元 | 登場UC | 実装状況 |
|---|---|---|---|---|---|
| SCR-ECAT | EtherCAT構成編集画面 | 画面（エディットウィンドウ） | マルチビューエクスプローラ［EtherCAT］ | UC-N01, UC-N02, UC-N03, UC-N04, UC-N05, UC-N08, UC-N12 | 実装済み（EtherCatEditor） |
| DLG-N-01 | スレーブノードアドレス書込み | ダイアログ | SCR-ECATマスタ右クリック→［スレーブノードアドレス書込み］ | UC-N02 | 実装済み（SlaveNodeAddrWriteDialog） |
| DLG-N-02 | 実ネットワーク構成と比較・マージ | ダイアログ | SCR-ECATマスタ右クリック→［実ネットワーク構成と比較・マージ］ | UC-N02 | 実装済み（NetworkCompareMergeDialog） |
| DLG-N-03 | PDOマッピング設定の編集 | ダイアログ | SCR-ECATスレーブ選択→［PDOマッピング設定の編集］ | UC-N03 | 実装済み（PdoMappingEditDialog） |
| DLG-N-04 | 初期化パラメータ設定の編集 | ダイアログ | SCR-ECATスレーブ選択→［初期化パラメータの設定編集］ | UC-N03 | 実装済み（InitParamEditDialog） |
| DLG-N-05 | バックアップパラメータ設定の編集 | ダイアログ | SCR-ECATスレーブ選択→［バックアップパラメータ設定の編集］ | UC-N03 | 実装済み（BackupParamEditDialog） |
| SCR-N-01 | EtherCATスレーブターミナル構成編集画面 | 画面（エディットウィンドウ） | EtherCATカプラユニットをダブルクリック | UC-N04 | 未実装（gap-analysis.md記載のとおり優先度低のため意図的に後回し） |
| DLG-N-06 | I/O割付設定の編集画面（スレーブターミナル） | ダイアログ | SCR-N-01ユニット選択→［I/O割付設定の編集］ | UC-N04 | 未実装（起点のSCR-N-01が未実装のため） |
| DLG-N-07 | ユニット動作設定の編集画面（スレーブターミナル） | ダイアログ | SCR-N-01ユニットダブルクリック | UC-N04 | 未実装（起点のSCR-N-01が未実装のため） |
| SCR-N-02 | ドライブ設定ウィンドウ（全般） | 画面（エディットウィンドウ） | EtherCATドライブスレーブをダブルクリック | UC-N05 | 未実装（gap-analysis.md記載のとおり優先度低のため意図的に後回し） |
| SCR-N-03 | ドライブパラメータ設定画面 | 画面（エディットウィンドウ） | ドライブスレーブ右クリック→［パラメータ］ | UC-N05 | 未実装（同上） |
| DLG-N-08 | 照合結果ダイアログ（ドライブ） | ダイアログ | SCR-N-03［照合］ボタン | UC-N05 | 未実装（起点のSCR-N-03が未実装のため） |
| SCR-N-04 | アラーム画面（EtherCATドライブ） | 画面（エディットウィンドウ） | ドライブスレーブ右クリック→［アラーム］ | UC-N05 | 未実装（同上） |
| SCR-RACK | CPU・増設ラック構成編集画面（Xバス／NXバス） | 画面（エディットウィンドウ） | マルチビューエクスプローラ［CPUラック］ | UC-N06 | 実装済み（RackEditor。EditPaneのswitch文にcase 'rack'を追加済み） |
| DLG-N-09 | I/O割付設定の編集画面（CPU・増設ラック） | ダイアログ | SCR-RACKユニット選択→［I/O割付設定の編集］ | UC-N06 | 実装済み（IoAssignDialog） |
| DLG-N-10 | ユニット動作設定の編集画面（CPU・増設ラック） | ダイアログ | SCR-RACKユニットダブルクリック | UC-N06 | 実装済み（UnitOpSettingsDialog） |
| SCR-N-05 | EtherNet/IPポート設定画面（Xバスユニット） | 画面（エディットウィンドウ） | ユニット配下［EtherNet/IPポート設定］ | UC-N06 | 未実装 |
| SCR-N-06 | ユニットエディタ（NJシリーズ CPU・増設ラック） | 画面（エディットウィンドウ） | マルチビューエクスプローラ［CPU・増設ラック］（NJ系） | UC-N07 | 未実装（gap-analysis.md記載のとおり優先度低のため意図的に後回し） |
| DLG-N-11 | 高機能ユニット設定の編集ウィンドウ | ダイアログ | SCR-N-06ユニットダブルクリック | UC-N07 | 未実装（起点のSCR-N-06が未実装のため） |
| DLG-N-12 | 接頭語を指定してデバイス変数生成 | ダイアログ | SCR-IOMAP行選択→右クリック | UC-N08 | 実装済み（DeviceVarGenPrefixDialog） |
| （SCR-N-07 → 正規ID SCR-CTRLCFG、下記Pドメイン表に集約） | 動作設定ビュー（全般設定／FINS設定） | 画面（エディットウィンドウ） | マルチビューエクスプローラ［コントローラ設定］-［動作設定］ | UC-N09 | 統合表本体はPドメイン表のSCR-CTRLCFG行を参照（実装済み） |
| SCR-N-08 | 異常重要度設定画面 | 画面（エディットウィンドウ内切替） | SCR-N-07異常重要度設定ボタン | UC-N09 | 実装済み（CtrlOpSettingsEditor内のボタン切替で実装） |
| SCR-N-09 | 内蔵EtherNet/IPポート設定ビュー | 画面（エディットウィンドウ） | マルチビューエクスプローラ［内蔵EtherNet/IPポート設定］ | UC-N10, UC-N11 | 実装済み（EipSettingsEditor、TCP/IP・LINK・FTP・NTP・SNMP・FINS・CIPの7カテゴリ切替） |
| SCR-N-10 | FINS設定画面（内蔵EtherNet/IPポート配下） | 画面（エディットウィンドウ内切替） | SCR-N-09［FINS設定］ボタン | UC-N10 | 実装済み（EipSettingsEditor内のボタン切替で実装） |
| DLG-N-13 | EtherNet/IPデバイスリスト画面 | 画面/ダイアログ | メインメニュー［ツール］-［EtherNet/IPコネクション設定］ | UC-N11 | 未実装（メニュー項目は外部ツール起動トーストのみ） |
| SCR-N-11 | EtherNet/IPコネクション設定画面 | 画面（エディットウィンドウ） | DLG-N-13デバイス選択→［編集］ | UC-N11 | 未実装 |
| DLG-N-14 | タグセット一括登録設定画面 | ダイアログ | SCR-N-11右クリック→［タグセットの一括登録］ | UC-N11 | 未実装（起点のSCR-N-11が未実装のため） |
| DLG-N-15 | デバイス帯域使用状況画面 | ダイアログ | SCR-N-11［デバイス帯域使用状況］ボタン | UC-N11 | 未実装（同上） |
| DLG-N-16 | ESIライブラリ | ダイアログ | SCR-ECATマスタ右クリック→［ESIライブラリ表示］ | UC-N12 | 実装済み（EsiLibraryDialog） |

### 保守・トラブルシュート（Sドメイン）

| 正規画面ID | 名称 | 種別 | 遷移元 | 登場UC | 実装状況 |
|---|---|---|---|---|---|
| DLG-S-01 | トラブルシュート・イベントログ | ダイアログ | ツールバー［トラブルシュート、異常履歴］ | UC-S01, UC-S02 | 実装済み（TroubleshootDialog） |
| DLG-S-02 | イベントログビューア | ダイアログ | メニュー［ツール］-［イベントログビューア］ | UC-S02 | 実装済み（EventLogViewerDialog、バッチ2積み残し対応） |
| DLG-S-03 | オンライン接続エラーメッセージ | ダイアログ（推測） | オンライン接続失敗時に自動表示 | UC-S03 | 実装済み（CommDialog内、通信テスト失敗シミュレート時に共通confirmダイアログを流用して表示。バッチ3aで着手済みだったが本書への反映漏れをバッチ3bで是正） |
| SCR-S-01 | データトレース設定・グラフ表示画面 | 画面（エディットウィンドウ） | マルチビューエクスプローラ［データトレース設定］ | UC-S04, UC-S05 | 実装済み（DataTraceEditor、トレース結果のCSVエクスポート機能を含む＝バッチ2積み残し対応） |
| SCR-S-02（=DLG-B-07） ※統合 | 照合対象プロジェクト選択ウィンドウ | ウィンドウ | メニュー［ファイル］-［オフライン照合］ | UC-S06 | 実装済み（DLG-B-07参照） |
| SCR-S-03（=DLG-B-08） ※統合 | 照合ウィンドウ（オフライン照合結果） | 画面 | SCR-S-02［開く］ | UC-S06 | 実装済み（DLG-B-08参照） |
| SCR-S-04（=詳細照合／オフライン照合） ※統合 | 詳細照合画面（オフライン照合） | 画面 | SCR-S-03対象行［詳細照合］ | UC-S06 | 実装済み（OfflineCompareResultDialog内切替表示） |
| DLG-S-05 | リビジョン選択 | ダイアログ | プロジェクトフォルダ右クリック［特定のリビジョンと比較］ | UC-S07 | 実装済み（RevisionSelectDialog） |
| SCR-S-05 | Sysmac Diffダイアログボックス（プロジェクトの比較画面） | ダイアログ | DLG-S-05［OK］、TortoiseGitリビジョン比較 | UC-S07 | 実装済み（DLG-S-05選択後、既存のDLG-B-08/offlineCompareResultを同一構成のため流用実装） |
| SCR-S-06 | 詳細照合画面（Sysmac Diff内） | 画面 | SCR-S-05［詳細照合］ | UC-S07 | 実装済み（同上、OfflineCompareResultDialog内切替表示を流用） |
| DLG-S-07 | コントローラ時計 | ダイアログ | メニュー［コントローラ］-［コントローラ時計］ | UC-S08 | 実装済み（CtrlClockDialog） |
| DLG-S-08 | ユーザアカウント新規設定 | ダイアログ | 未設定コントローラへ初回オンライン接続時 | UC-S08 | 実装済み（FirstOnlineAccountSetupDialog、バッチ3b対応。accountConfigured状態フラグを追加し、初回goOnline()実行時に自動表示するフローを実装） |
| DLG-S-09 | ユーザアカウントの設定 | ダイアログ | メニュー［コントローラ］-［セキュリティ］-［ユーザアカウントの設定］ | UC-S08 | 実装済み（UserAccountSettingsDialog） |
| DLG-S-10 | 操作権限の設定 | ダイアログ | メニュー［コントローラ］-［セキュリティ］-［操作権限の設定］ | UC-S08 | 実装済み（OperationPermissionSettingsDialog） |
| DLG-S-11 | データプロテクト設定 | ダイアログ | 対象データ右クリック［データプロテクトの設定/解除］ | UC-S09 | 実装済み（DataProtectDialog） |
| DLG-S-12 | バックアップダイアログ（コントローラバックアップ） | ダイアログ | メニュー［ツール］-［バックアップ］-［コントローラのバックアップ］ | UC-S10 | 実装済み（BackupDialog） |
| DLG-S-13 | リストアダイアログ（コントローラリストア） | ダイアログ | メニュー［ツール］-［バックアップ］-［コントローラのリストア］ | UC-S10 | 実装済み（RestoreDialog） |
| DLG-S-14 | 照合ダイアログ（バックアップファイル照合） | ダイアログ | メニュー［ツール］-［バックアップ］-［バックアップファイルの照合］ | UC-S10 | 実装済み（BackupVerifyDialog） |
| SCR-S-08 | SDメモリカードウィンドウ | ウィンドウ | オンライン時メニュー［コントローラ］-［SDメモリカード］ | UC-S10 | 実装済み（SdCardWindowDialog） |

### OPC UA（Oドメイン）

| 正規画面ID | 名称 | 種別 | 遷移元 | 登場UC | 実装状況 |
|---|---|---|---|---|---|
| SCR-O-01 | OPC UAサーバ設定画面 | 画面（エディットウィンドウ） | マルチビューエクスプローラ［OPC UAサーバ設定］ | UC-O01, UC-O02, UC-O07, UC-O10 | 実装済み（OpcUaEditor） |
| DLG-O-03 | サーバ証明書画面 | ダイアログ | SCR-O-01右クリック→［サーバ証明書］ | UC-O03 | 実装済み（OpcServerCertDialog） |
| DLG-O-03a | サーバ証明書のエクスポートダイアログ | ダイアログ（ファイル保存） | DLG-O-03［エクスポート］ | UC-O03 | 実装済み（OpcServerCertExportDialog） |
| DLG-O-03b | 証明書の再生成ダイアログ（サーバ証明書用） | ダイアログ | DLG-O-03［証明書の再生成］ | UC-O03 | 実装済み（OpcServerCertRegenDialog） |
| DLG-O-04 | クライアント認証画面 | ダイアログ | マルチビューエクスプローラ右クリック→［クライアント認証］ | UC-O04, UC-O05 | 実装済み（OpcClientAuthDialog） |
| DLG-O-04a | 証明書の追加登録ダイアログ（クライアント認証・信頼リスト用） | ダイアログ（ファイル選択） | DLG-O-04［追加登録］ | UC-O04, UC-O05 | 実装済み（OpcCertRegisterImportDialog、DLG-O-05aと共用） |
| DLG-O-04b | 証明書失効リストの追加登録ダイアログ（クライアント認証用） | ダイアログ（ファイル選択） | DLG-O-04証明書失効リスト［追加登録］ | UC-O05 | 実装済み（OpcCrlRegisterImportDialog） |
| DLG-O-05 | 発行者認証画面 | ダイアログ | マルチビューエクスプローラ右クリック→［発行者認証］ | UC-O05 | 実装済み（OpcIssuerAuthDialog） |
| DLG-O-05a | 証明書の追加登録ダイアログ（発行者認証・信頼リスト用） | ダイアログ（ファイル選択） | DLG-O-05［追加登録］ | UC-O05 | 実装済み（OpcCertRegisterImportDialog、DLG-O-04aと共用） |
| DLG-O-06 | セキュリティ設定ダイアログ | ダイアログ | マルチビューエクスプローラ右クリック→［セキュリティ設定］ | UC-O06 | 実装済み（OpcSecuritySettingsDialog） |
| DLG-O-06a | ユーザの追加ダイアログ | ダイアログ | DLG-O-06［追加登録］ | UC-O06 | 実装済み（OpcUserAddDialog） |
| DLG-O-06b | ロール変更ダイアログ | ダイアログ | DLG-O-06［ロール変更］ | UC-O06 | 実装済み（OpcRoleChangeDialog） |
| DLG-O-06c | パスワードの変更ダイアログ | ダイアログ | DLG-O-06［パスワードの変更］ | UC-O06 | 実装済み（OpcPasswordChangeDialog） |
| DLG-O-07a | 公開する名前空間を選択ダイアログ | ダイアログ | SCR-O-01［公開する名前空間を選択］ | UC-O07 | 実装済み（OpcNamespaceSelectDialog） |
| DLG-O-07b | 公開するファンクションブロックインスタンスを選択ダイアログ | ダイアログ | SCR-O-01［公開するファンクションブロックインスタンスを選択］ | UC-O07 | 実装済み（OpcFbInstanceSelectDialog） |
| DLG-O-08 | サーバステータス画面 | ダイアログ | マルチビューエクスプローラ右クリック→［サーバステータス］ | UC-O01, UC-O08 | 実装済み（OpcServerStatusDialog、バッチ2積み残し対応） |
| DLG-O-09 | 稼働ログ画面 | ダイアログ | マルチビューエクスプローラ右クリック→［稼働ログ表示］ | UC-O09, UC-O10 | 実装済み（OpcEventLogDialog） |
| DLG-O-11a | シミュレータ用OPC UAサーバの公開変数選択ウィンドウ | ダイアログ（ウィザード的） | メニュー［シミュレーション］-［シミュレータ用OPC UAサーバを使用する］ | UC-O11 | 実装済み（OpcSimServerVarSelectDialog） |
| DLG-O-11b | シミュレータ用OPC UAサーバのエンドポイント設定ウィンドウ | ダイアログ | DLG-O-11a［エンドポイント設定に進む］ | UC-O11 | 実装済み（OpcSimServerEndpointDialog） |
| DLG-O-11c | シミュレータ用OPC UAサーバウィンドウ | ウィンドウ（稼働中メイン画面） | DLG-O-11b［OPC UAサーバの使用開始］ | UC-O11 | 実装済み（OpcSimServerWindowDialog、本セッションで新規追加） |
| DLG-O-11d | シミュレータ用OPC UAサーバのサーバ証明書ウィンドウ | ダイアログ | DLG-O-11c［証明書管理］-［サーバ証明書］ | UC-O11 | 実装済み（DLG-O-11cから既存のOpcServerCertDialog(DLG-O-03)を流用表示。専用ウィンドウ内メニュー構成は一次資料未確認のため簡易実装） |
| DLG-O-11e | シミュレータ用OPC UAサーバのセキュリティ設定ウィンドウ | ダイアログ | DLG-O-11c［セキュリティ］-［セキュリティ設定］ | UC-O11 | 実装済み（同上、既存のOpcSecuritySettingsDialog(DLG-O-06)を流用表示） |

### オートメーションプレイバック（Pドメイン）

| 正規画面ID | 名称 | 種別 | 遷移元 | 登場UC | 実装状況 |
|---|---|---|---|---|---|
| SCR-CTRLCFG（=SCR-N-07） ※統合 | 動作設定ビュー（共通、オートメーションプレイバック設定含む） | 画面（エディットウィンドウ） | マルチビューエクスプローラ［コントローラ設定］-［動作設定］ | UC-P01, UC-P02, UC-P04, UC-N09 | 実装済み（CtrlOpSettingsEditor、全般設定/FINS設定/異常重要度設定をボタン切替で実装） |
| DLG-P-01 | オートメーションプレイバック設定画面 | ダイアログ | SCR-CTRLCFG［オートメーションプレイバック設定］ | UC-P01, UC-P02, UC-P04 | 実装済み（PlaybackSettingsDialog。ただし現状の入口はメニュー［ツール］-［オートメーションプレイバック］経由で、SCR-CTRLCFG内には未配置） |
| DLG-P-02 | 収集設定画面 | ダイアログ | DLG-P-01［収集設定1］/［収集設定2］ | UC-P02, UC-P03, UC-P12 | 実装済み（PlaybackCollectSettingsDialog） |
| DLG-P-03 | 収集対象の変数選択ダイアログボックス | ダイアログ | DLG-P-02［収集対象の変数選択］ | UC-P02, UC-P12 | 実装済み（PlaybackCollectVarSelectDialog） |
| DLG-P-04 | 変数ログ出力設定画面 | ダイアログ | DLG-P-02［変数ログ出力設定］［+］/［編集］ | UC-P03 | 実装済み（PlaybackVarLogOutputSettingsDialog） |
| DLG-P-05 | SDメモリカードダイアログボックス | ダイアログ | メニュー［ツール］-［オートメーションプレイバック］-［コントローラから変数ログを取得］ | UC-P05 | 実装済み（PlaybackSdCardDialog） |
| DLG-P-06 | プレイバック操作ダイアログボックス | ダイアログ | プレイバック開始時に自動表示 | UC-P06, UC-P07, UC-P08, UC-P09, UC-P11 | 実装済み（PlaybackPanel。プレイバック再生中のウォッチ値連動＝バッチ2積み残し対応も本セッションで追加） |
| SCR-P-01 | プレイバックデータ検索ウィンドウ | ペイン（フローティング可） | プレイバック開始時に自動表示 | UC-P06, UC-P07, UC-P09 | 実装済み（PlaybackPanel内データ検索ウィンドウ） |
| DLG-P-07 | プレイバックを開始ダイアログボックス | ダイアログ | メニュー［ツール］-［オートメーションプレイバック］-［プレイバックを開始］ | UC-P06 | 実装済み（PlaybackStartDialog） |
| DLG-P-08 | バックアップファイルのインポート用フォルダ選択ダイアログ | ダイアログ（OS標準相当） | メニュー［ツール］-［バックアップ］-［バックアップファイルのインポート］ | UC-P07 | 実装済み（PlaybackBackupImportFolderDialog） |
| SCR-P-02 | 動画再生ウィンドウ | ペイン（フローティング可） | プレイバック開始時（動画指定時）に自動表示 | UC-P06, UC-P07, UC-P10, UC-P11 | 実装済み（PlaybackVideoWindowDialog、バッチ3b対応。ツール(T)-オートメーションプレイバック-動画再生ウィンドウから開くモック実装。実動画ファイルは扱わずプレイバック再生位置に連動したプレースホルダのみ） |
| DLG-P-11 | 動画設定ダイアログボックス | ダイアログ | SCR-P-02設定ボタン、DLG-P-07/DLG-P-10動画詳細設定ボタン | UC-P06, UC-P10, UC-P11 | 実装済み（PlaybackVideoSettingsDialog） |
| SCR-P-03 | プレイバックチャート画面 | 画面（フローティング可） | メニュー［ツール］-［オートメーションプレイバック］-［プレイバックチャート］ | UC-P07, UC-P09, UC-P10, UC-P11 | 実装済み（PlaybackChartDialog、簡易折れ線表示で代替実装。本格的なグラフ描画・カーソル計測は未実装） |
| DLG-P-09 | 変数選択ダイアログボックス（プレイバックチャート用） | ダイアログ | SCR-P-03ツールバー［変数選択］ | UC-P10 | 実装済み（PlaybackVarSelectChartDialog） |
| DLG-P-10 | 比較先データを開くダイアログボックス | ダイアログ | SCR-P-03ツールバー［比較先データを開く］ | UC-P10 | 実装済み（PlaybackCompareDataOpenDialog） |
| DLG-P-12 | オートメーションプレイバック動作モニタ画面 | ダイアログ | SCR-TASK［オートメーションプレイバック動作モニタ］ボタン | UC-P12 | 実装済み（PlaybackMonitorDialog） |
| DLG-P-13 | メモリ使用状況画面 | ダイアログ（共通） | メインメニュー［プロジェクト］-［メモリ使用状況］ | UC-P12 | 実装済み（MemoryUsageDialog） |
| DLG-OPTION | オプションダイアログボックス（共通） | ダイアログ（共通） | メインメニュー［ツール］-［オプション］ | UC-P12 | 実装済み（OptionsDialog） |

### その他の実装済み共通画面（screens.mdの「共通画面参考」由来）

| 正規画面ID | 名称 | 種別 | 遷移元 | 登場UC | 実装状況 |
|---|---|---|---|---|---|
| SCR-TASK | タスク設定ビュー | 画面（エディットウィンドウ） | マルチビューエクスプローラ［タスク設定］ | UC-M10, UC-N09(参考), UC-P12 | 実装済み（TaskSettingsEditor） |

## 別名対応表（正規化した組）

UC文書66件は書き換えていない。以下の対応表で読み替えること。

| 別名ID（出典ドメイン） | 正規ID | 統合理由 |
|---|---|---|
| SCR-IOMAP（Nドメイン記載分） | SCR-IOMAP（Bドメイン記載分と同一） | 両ドメインとも同一のマルチビューエクスプローラ［構成・設定］-［I/Oマップ］画面を指しており、画面ID自体が最初から一致しているため単純な重複記載（ID変更なし、統合表では1行に集約） |
| SCR-N-07（動作設定ビュー、Nドメイン） | SCR-CTRLCFG（Pドメインが採番） | 両者とも「マルチビューエクスプローラ［構成・設定］-［コントローラ設定］-［動作設定］」から開く同一のエディットウィンドウ。Nドメインは全般設定/FINS設定/異常重要度設定に着目、Pドメインはオートメーションプレイバック設定ボタンに着目しているが、開き方・画面本体は同一 |
| SCR-S-02（照合対象プロジェクト選択ウィンドウ、Sドメイン） | DLG-B-07（照合対象プロジェクト選択ウィンドウ、Bドメイン） | いずれもメインメニュー［ファイル］-［オフライン照合］から開く同一画面。UC-B11とUC-S06は同じ機能を別の利用文脈（版数比較 vs バックアップ照合）で説明しているのみ |
| SCR-S-03（照合ウィンドウ、Sドメイン） | DLG-B-08（オフライン照合ウィンドウ、Bドメイン） | 上記に続く同一画面（DLG-B-07/SCR-S-02の［開く］ボタンから遷移） |
| SCR-S-04（詳細照合画面、オフライン照合、Sドメイン） | 詳細照合画面（オフライン照合、Bドメイン、UC-B11内で独立ID未採番） | DLG-B-08/SCR-S-03の［詳細照合］ボタンから開く同一画面。Bドメインでは独立IDを採番していなかったため、統合表では「（詳細照合画面／オフライン照合）」という説明的IDで代表させた |
| DLG-M-11（軸の表示選択ダイアログボックス、MCモニタテーブル用） | DLG-M-03（軸の表示選択ダイアログボックス、全軸設定テーブル用） | Mドメインのscreens.md自身が「DLG-M-03と同一構成」と明記しており、ボタン構成（MC1/MC2選択、すべて選択/解除、個別チェック、OK/キャンセル）が完全一致するため統合 |

**要確認（統合を見送り、別々のIDのまま保持した候補）**:
- `DLG-B-05`（B、同期の詳細照合）と `SCR-S-04`/`SCR-S-06`（S、オフライン照合・Sysmac Diffの詳細照合）: いずれも「詳細照合」という名称・左右比較UIという構造は類似するが、起点となる機能（同期 vs オフライン照合 vs Git版比較）が異なり、対象データ・遷移元ボタンが異なるため統合せず別々のまま維持。
- `DLG-S-01`（トラブルシュート・イベントログ）と `SCR-N-08`（異常重要度設定画面）: いずれも「異常」を扱うが、前者は実行時の異常発生確認・解除、後者はオフラインでの重要度設定であり機能が異なるため別々のまま維持。
- `DLG-B-09`（B、オフライン照合結果の印刷ダイアログ）とS/M/N各ドメインの印刷操作（OS標準ダイアログ相当、専用ID化されていないもの）: OS標準ダイアログの可能性が高く、B側のみ専用IDが振られているため統合せず維持。

## 全体画面遷移図（トップレベル）

SCR-MAINを中心に、ドメインごとの構成・設定エディタ群、共通ダイアログ、運用系機能への導線を示す。ドメイン別の詳細遷移はUC文書内の個別遷移図（各`UC-*.md`のMermaid図）を参照。

```mermaid
flowchart TB
  START[SCR-START] -->|新規/開く| MAIN[SCR-MAIN]

  subgraph CommonDialogs["共通ダイアログ"]
    NEWPROJ[DLG-NEWPROJ]
    COMM[DLG-COMM]
    SYNC[DLG-SYNC]
    SIMSTART[DLG-SIMSTART]
  end
  MAIN --> NEWPROJ
  MAIN -->|コントローラ-通信設定| COMM
  MAIN -->|コントローラ-同期| SYNC
  MAIN -->|シミュレーション-実行| SIMSTART

  subgraph BasicEditors["基本設計フロー（B）エディタ群"]
    VAR[SCR-VAR]
    DT[SCR-DT]
    LD[SCR-LD]
    ST[SCR-ST]
    IOMAP[SCR-IOMAP]
  end
  MAIN --> VAR
  MAIN --> DT
  MAIN --> LD
  MAIN --> ST
  MAIN --> IOMAP

  subgraph MotionDomain["モーション・カム（M）"]
    AXIS[SCR-AXIS]
    M01T[SCR-M-01 全軸設定テーブル]
    M02G[SCR-M-02 軸グループ]
    CAM[SCR-CAM]
    M04[SCR-M-04 MC試運転]
    MCMON[PANE-MCMON]
  end
  MAIN --> AXIS
  AXIS --> M01T
  MAIN --> M02G
  MAIN --> CAM
  AXIS -->|MC試運転を開始する| M04
  MAIN --> MCMON

  subgraph NetworkDomain["ネットワーク構成（N）"]
    ECAT[SCR-ECAT]
    N01T[SCR-N-01 スレーブターミナル]
    N02D[SCR-N-02/N-03/N-04 ドライブ]
    RACK[SCR-RACK]
    N06U[SCR-N-06 ユニットエディタNJ]
    CTRLCFG[SCR-CTRLCFG 動作設定]
    N09E[SCR-N-09 内蔵EIPポート設定]
    N11C[SCR-N-11 EIPコネクション設定]
  end
  MAIN --> ECAT
  ECAT --> N01T
  ECAT --> N02D
  MAIN --> RACK
  MAIN --> N06U
  MAIN --> CTRLCFG
  MAIN --> N09E
  MAIN --> N11C
  IOMAP -.デバイス変数割付.-> ECAT
  IOMAP -.デバイス変数割付.-> RACK

  subgraph MaintDomain["保守・トラブルシュート（S）"]
    S01D[DLG-S-01 トラブルシュート]
    S04T[SCR-S-01 データトレース]
    S07D[DLG-S-07 コントローラ時計]
    S09D[DLG-S-11 データプロテクト]
    S10B[DLG-S-12/13/14 バックアップ系]
  end
  MAIN --> S01D
  MAIN --> S04T
  MAIN --> S07D
  MAIN --> S09D
  MAIN --> S10B
  MAIN -->|ファイル-オフライン照合| B07[DLG-B-07/08 オフライン照合]

  subgraph OpcUaDomain["OPC UA（O）"]
    O01S[SCR-O-01 OPC UAサーバ設定]
    O03C[DLG-O-03 サーバ証明書]
    O04C[DLG-O-04 クライアント認証]
    O06S[DLG-O-06 セキュリティ設定]
    O08S[DLG-O-08 サーバステータス]
  end
  MAIN --> O01S
  O01S --> O03C
  O01S --> O04C
  O01S --> O06S
  O01S --> O08S
  SIMSTART -.シミュレータ用OPC UA.-> O11A[DLG-O-11a〜e]

  subgraph PlaybackDomain["オートメーションプレイバック（P）"]
    P01D[DLG-P-01 プレイバック設定]
    P06D[DLG-P-06 プレイバック操作]
    P01S[SCR-P-01 データ検索]
    P02S[SCR-P-02 動画再生]
    P03S[SCR-P-03 プレイバックチャート]
  end
  CTRLCFG --> P01D
  MAIN -->|プレイバックを開始| P06D
  P06D --> P01S
  P06D --> P02S
  MAIN -->|プレイバックチャート| P03S
```

### ドメイン別詳細遷移図

各UC文書に既存のMermaid図が個別遷移として整備済みのため、本書での重複記載は避ける。参照先:
- 基本設計フロー: `docs/usecases/B/UC-B01_*.md` 〜 `UC-B11_*.md` 各文書内の画面遷移図
- モーション・カム: `docs/usecases/M/UC-M01_*.md` 〜 `UC-M10_*.md`
- ネットワーク構成: `docs/usecases/N/UC-N01_*.md` 〜 `UC-N12_*.md`
- 保守・トラブルシュート: `docs/usecases/S/UC-S01_*.md` 〜 `UC-S10_*.md`
- OPC UA: `docs/usecases/O/UC-O01_*.md` 〜 `UC-O11_*.md`
- オートメーションプレイバック: `docs/usecases/P/UC-P01_*.md` 〜 `UC-P12_*.md`
