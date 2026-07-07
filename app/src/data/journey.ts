// カスタマージャーニーマップのデータ定義（docs/journey.md からの転記）。
// ジャーニーマップ画面（src/components/JourneyMap.tsx）の表示に用いる。
// 66UCのメタデータは docs/usecases/README.md（一覧）と docs/screen-map.md（実装状況）を
// 突き合わせて「辿れる/一部/未対応」を判定した（判定根拠は各UCの note を参照）。

export type ReachStatus = 'reachable' | 'partial' | 'unreachable'

export interface JourneyStage {
  id: string // S1〜S6
  name: string
  purpose: string
}

export interface JourneyPersona {
  id: string // P1〜P4
  name: string
  description: string
  /** ペルソナ色（CSS変数名） */
  colorVar: string
}

export interface JourneyUc {
  id: string // UC-B01 等
  title: string
  /** 所属ステージ（複数可） */
  stageIds: string[]
  /** 関与ペルソナ（複数可） */
  personaIds: string[]
  /** 主要画面ID（先頭が最重要） */
  mainScreens: string[]
  /** クリック負荷（表示用の文字列。UCによって幅があるためstring） */
  clickLoad: string
  /** モード前提 */
  modePrereq: string
  /** ミラーで辿れるか */
  reach: ReachStatus
  /** 対応するエディタ種別（openTabできる場合）。無ければ undefined */
  editorKind?: string
  /** 対応するツリーノードID（openTab時に使用） */
  nodeId?: string
}

export interface JourneyPainPoint {
  text: string
  ucId: string
}

export interface JourneyIdea {
  id: string // JN-01 等
  summary: string
}

export interface JourneyStageDetail {
  stageId: string
  painPoints: JourneyPainPoint[]
  ideas: JourneyIdea[]
}

export const journeyStages: JourneyStage[] = [
  { id: 'S1', name: '構想・機器選定', purpose: '装置要件を整理し、コントローラ・サーボ・スレーブの機種を選定する。' },
  { id: 'S2', name: 'システム構成設計', purpose: 'EtherCAT構成、ラック構成、I/Oマップ、コントローラ設定、軸・軸グループ構成など、装置のハードウェア接続情報を構築する。' },
  { id: 'S3', name: '詳細設計・プログラミング', purpose: '変数・データ型を定義し、ラダー/STプログラムを作成し、タスク・カムプロファイル・OPC UA公開設計などを作り込む。' },
  { id: 'S4', name: 'オフラインデバッグ', purpose: '実機投入前にプログラムの書式誤りを検出し、シミュレータ上で動作ロジックを検証する。' },
  { id: 'S5', name: '現地立上げ・試運転', purpose: '実機コントローラとの接続を確立し、配線・MC試運転・実構成取込みなど現地でしかできない検証を行う。' },
  { id: 'S6', name: '運用・保守', purpose: '稼働中の設備を監視し、異常発生時にトラブルシュートし、変更管理とデータ分析を行う。' },
]

export const journeyPersonas: JourneyPersona[] = [
  { id: 'P1', name: '制御設計者', description: '装置の制御仕様をオフラインで作り込み、実機投入前にロジックの正しさを検証する。主担当S1〜S4。', colorVar: '--ss-persona-p1' },
  { id: 'P2', name: '立上げ調整員', description: 'プロジェクトを実機コントローラへ転送し、配線・センサ・モータの動作を現地で確認する。主担当S5。', colorVar: '--ss-persona-p2' },
  { id: 'P3', name: '保全・生産技術', description: '稼働中の設備を止めずに維持し、異常発生時に迅速に復旧させる。主担当S6。', colorVar: '--ss-persona-p3' },
  { id: 'P4', name: 'ITエンジニア', description: '制御層と上位システムを接続し、生産データの収集・可視化基盤を構築・維持する。S3/S5/S6に関与。', colorVar: '--ss-persona-p4' },
]

// 66UC全件のメタデータ。
export const journeyUcs: JourneyUc[] = [
  // ---- S1 ----
  { id: 'UC-B01', title: 'プロジェクトの新規作成', stageIds: ['S1'], personaIds: ['P1'], mainScreens: ['SCR-START', 'DLG-NEWPROJ', 'SCR-MAIN'], clickLoad: '約5', modePrereq: 'オフライン', reach: 'reachable' },
  { id: 'UC-B02', title: 'プロジェクトを開く・保存・管理', stageIds: ['S1'], personaIds: ['P1'], mainScreens: ['SCR-START', 'DLG-B-01', 'DLG-NEWPROJ', 'DLG-B-02', 'DLG-B-03'], clickLoad: '2〜4', modePrereq: 'オフライン', reach: 'reachable' },

  // ---- S2 ----
  { id: 'UC-N01', title: 'EtherCAT構成の新規作成（オフライン）', stageIds: ['S2'], personaIds: ['P1'], mainScreens: ['SCR-ECAT'], clickLoad: '約2/台', modePrereq: 'オフライン専用', reach: 'reachable', editorKind: 'ethercat', nodeId: 'cfg-ethercat' },
  { id: 'UC-N02', title: 'EtherCAT実ネットワーク構成の自動取込み', stageIds: ['S2', 'S5'], personaIds: ['P1', 'P2'], mainScreens: ['DLG-N-01', 'DLG-N-02'], clickLoad: '5〜', modePrereq: 'オンライン専用', reach: 'reachable' },
  { id: 'UC-N03', title: 'EtherCATスレーブのPDO/初期化/バックアップパラメータ', stageIds: ['S2'], personaIds: ['P1'], mainScreens: ['DLG-N-03', 'DLG-N-04', 'DLG-N-05'], clickLoad: '4/項目', modePrereq: 'オフライン（転送はオンライン）', reach: 'reachable' },
  { id: 'UC-N04', title: 'EtherCATスレーブターミナル構成・設定', stageIds: ['S2'], personaIds: ['P1'], mainScreens: ['SCR-N-01', 'DLG-N-06', 'DLG-N-07'], clickLoad: '1〜4', modePrereq: 'オフライン（比較・マージはオンライン）', reach: 'unreachable' },
  { id: 'UC-N05', title: 'EtherCATドライブの形式・パラメータ設定', stageIds: ['S2'], personaIds: ['P1'], mainScreens: ['SCR-N-02', 'SCR-N-03', 'DLG-N-08', 'SCR-N-04'], clickLoad: '2〜3', modePrereq: 'オフライン編集/オンライン転送', reach: 'unreachable' },
  { id: 'UC-N06', title: 'CPU・増設ラック構成（NX502/NX102/NX1P2）', stageIds: ['S2', 'S5'], personaIds: ['P1', 'P2'], mainScreens: ['SCR-RACK', 'DLG-N-09', 'DLG-N-10', 'SCR-N-05'], clickLoad: '1〜4', modePrereq: 'オフライン（比較・マージはオンライン）', reach: 'partial', editorKind: 'rack', nodeId: 'cfg-cpurack' },
  // reach='partial'を維持: I/O割付設定・ユニット動作設定ダイアログは実装済みだが、SCR-N-05(EtherNet/IPポート設定)と
  // 実ユニット構成と比較・マージ（オンライン時）は未実装のため full reachable にはしない。
  { id: 'UC-N07', title: 'CPU・増設ラック構成（NJシリーズ）', stageIds: ['S2', 'S5'], personaIds: ['P1', 'P2'], mainScreens: ['SCR-N-06', 'DLG-N-11'], clickLoad: '1〜2+', modePrereq: 'オフライン（比較・マージはオンライン）', reach: 'unreachable' },
  { id: 'UC-N08', title: 'I/Oマップでのデバイス変数登録・割付', stageIds: ['S2'], personaIds: ['P1'], mainScreens: ['SCR-IOMAP', 'DLG-N-12'], clickLoad: '3', modePrereq: 'オフライン', reach: 'reachable', editorKind: 'iomap', nodeId: 'cfg-iomap' },
  { id: 'UC-N09', title: 'コントローラ設定（動作設定・FINS・異常重要度）', stageIds: ['S2'], personaIds: ['P1'], mainScreens: ['SCR-N-07', 'SCR-N-08', 'DLG-SYNC'], clickLoad: '3/項目', modePrereq: 'オフライン編集/オンライン転送', reach: 'reachable', editorKind: 'ctrlOpSettings', nodeId: 'cfg-opsettings' },
  { id: 'UC-N10', title: '内蔵EtherNet/IPポート設定', stageIds: ['S2'], personaIds: ['P1'], mainScreens: ['SCR-N-09', 'SCR-N-10', 'DLG-SYNC'], clickLoad: '1/カテゴリ', modePrereq: 'オフライン編集/オンライン転送', reach: 'reachable', editorKind: 'eipSettings', nodeId: 'cfg-eip' },
  { id: 'UC-N12', title: 'ESIファイル管理・エクスポート/インポート・印刷', stageIds: ['S2'], personaIds: ['P1'], mainScreens: ['DLG-N-16'], clickLoad: '4', modePrereq: 'オフライン専用', reach: 'reachable' },
  { id: 'UC-M01', title: '軸の追加と軸基本設定', stageIds: ['S2'], personaIds: ['P1'], mainScreens: ['SCR-AXIS'], clickLoad: '約7', modePrereq: 'オフライン', reach: 'reachable', editorKind: 'axisSettings', nodeId: 'axis-0' },
  { id: 'UC-M02', title: '軸パラメータ詳細設定', stageIds: ['S2'], personaIds: ['P1'], mainScreens: ['SCR-AXIS', 'DLG-M-02'], clickLoad: '3〜10+', modePrereq: 'オフライン（一部オンライン）', reach: 'reachable', editorKind: 'axisSettings', nodeId: 'axis-0' },
  { id: 'UC-M03', title: '軸変数とサーボドライブの割付', stageIds: ['S2'], personaIds: ['P1'], mainScreens: ['SCR-AXIS'], clickLoad: '約3', modePrereq: 'オフライン', reach: 'reachable', editorKind: 'axisSettings', nodeId: 'axis-0' },
  { id: 'UC-M04', title: '全軸設定テーブルでの一括編集', stageIds: ['S2'], personaIds: ['P1'], mainScreens: ['SCR-M-01', 'DLG-M-03'], clickLoad: '2〜4', modePrereq: 'オフライン', reach: 'reachable' },
  { id: 'UC-M05', title: '軸グループの設定', stageIds: ['S2'], personaIds: ['P1'], mainScreens: ['SCR-M-02', 'DLG-M-04', 'DLG-M-05'], clickLoad: '約7', modePrereq: 'オフライン', reach: 'reachable', editorKind: 'axisGroup', nodeId: 'axisgroup-0' },
  { id: 'UC-M06', title: '軸・軸グループ設定のエクスポート/インポート', stageIds: ['S2'], personaIds: ['P1'], mainScreens: ['DLG-M-06', 'DLG-M-07', 'DLG-M-08', 'DLG-M-09'], clickLoad: '6〜9', modePrereq: 'オフライン', reach: 'reachable' },

  // ---- S3 ----
  { id: 'UC-B03', title: '変数・データ型の定義', stageIds: ['S3'], personaIds: ['P1'], mainScreens: ['SCR-VAR', 'SCR-DT', 'SCR-LD', 'SCR-ST'], clickLoad: '5〜9', modePrereq: 'オフライン', reach: 'reachable', editorKind: 'globalvars', nodeId: 'data-globalvars' },
  { id: 'UC-B04', title: 'POU登録とラダー回路作成', stageIds: ['S3'], personaIds: ['P1'], mainScreens: ['SCR-LD', 'DLG-B-04'], clickLoad: '約7', modePrereq: 'オフライン', reach: 'reachable', editorKind: 'ladder', nodeId: 'prog-main' },
  { id: 'UC-B05', title: 'STプログラムの作成', stageIds: ['S3'], personaIds: ['P1'], mainScreens: ['SCR-ST'], clickLoad: '約6', modePrereq: 'オフライン', reach: 'reachable', editorKind: 'st', nodeId: 'fun-calc' },
  { id: 'UC-B10', title: '検索置換', stageIds: ['S3', 'S6'], personaIds: ['P1', 'P3'], mainScreens: ['PANE-SEARCH', 'DLG-B-06', 'PANE-SEARCHRESULT'], clickLoad: '4〜6', modePrereq: 'オフライン/オンライン可', reach: 'reachable' },
  { id: 'UC-M07', title: 'カムデータ設定の作成と編集', stageIds: ['S3'], personaIds: ['P1'], mainScreens: ['SCR-CAM'], clickLoad: '2〜5+', modePrereq: 'オフライン', reach: 'reachable', editorKind: 'camdata', nodeId: 'cam-1' },
  { id: 'UC-M08', title: 'カムデータの転送とカム定義（設計部分）', stageIds: ['S3'], personaIds: ['P1'], mainScreens: ['DLG-SYNC', 'SCR-M-03'], clickLoad: '2〜4', modePrereq: 'オフライン/オンライン混在', reach: 'reachable', editorKind: 'camdata', nodeId: 'cam-1' },
  { id: 'UC-N11', title: 'タグデータリンク設定（設計部分）', stageIds: ['S3', 'S5'], personaIds: ['P1', 'P4'], mainScreens: ['DLG-N-13', 'SCR-N-11', 'DLG-N-14', 'DLG-N-15'], clickLoad: '8+', modePrereq: 'オフライン編集/オンライン転送', reach: 'unreachable' },
  { id: 'UC-O01', title: 'OPC UAサーバ機能の使用開始', stageIds: ['S3', 'S5'], personaIds: ['P4'], mainScreens: ['SCR-O-01', 'DLG-SYNC', 'DLG-O-08'], clickLoad: '約8', modePrereq: 'オフライン編集/オンライン転送', reach: 'reachable', editorKind: 'opcua', nodeId: 'cfg-opcuaserver' },
  { id: 'UC-O02', title: 'エンドポイント・実行ログ設定', stageIds: ['S3'], personaIds: ['P4'], mainScreens: ['SCR-O-01', 'DLG-SYNC'], clickLoad: '約7', modePrereq: 'オフライン編集/オンライン転送', reach: 'reachable', editorKind: 'opcua', nodeId: 'cfg-opcuaserver' },
  { id: 'UC-O07', title: '変数のOPC UA通信への公開設定', stageIds: ['S3'], personaIds: ['P1', 'P4'], mainScreens: ['SCR-VAR', 'SCR-O-01', 'DLG-O-07a', 'DLG-O-07b'], clickLoad: '3〜10', modePrereq: 'オフライン編集/オンライン転送', reach: 'reachable' },
  { id: 'UC-P01', title: 'オートメーションプレイバックの有効化', stageIds: ['S3'], personaIds: ['P1'], mainScreens: ['SCR-CTRLCFG', 'DLG-P-01', 'DLG-SYNC'], clickLoad: '約7', modePrereq: 'オフライン編集/オンライン転送', reach: 'reachable' },
  { id: 'UC-P02', title: '変数データの収集対象を設定する', stageIds: ['S3'], personaIds: ['P1'], mainScreens: ['DLG-P-01', 'DLG-P-02', 'DLG-P-03'], clickLoad: '4〜', modePrereq: 'オフライン専用', reach: 'reachable' },
  { id: 'UC-P03', title: '変数ログの出力方法を設定する', stageIds: ['S3'], personaIds: ['P1'], mainScreens: ['DLG-P-02', 'DLG-P-04'], clickLoad: '約9', modePrereq: 'オフライン専用', reach: 'reachable' },
  { id: 'UC-P04', title: 'プロジェクトバックアップと容量管理を設定する', stageIds: ['S3'], personaIds: ['P1'], mainScreens: ['DLG-P-01'], clickLoad: '約10', modePrereq: 'オフライン専用', reach: 'reachable' },

  // ---- S4 ----
  { id: 'UC-B06', title: 'プログラムチェックとビルド', stageIds: ['S4'], personaIds: ['P1'], mainScreens: ['PANE-BUILD', 'PANE-OUTPUT'], clickLoad: '1〜2', modePrereq: 'オフライン推奨（オンライン可）', reach: 'reachable' },
  { id: 'UC-B07', title: 'シミュレーションによるオフラインデバッグ', stageIds: ['S4'], personaIds: ['P1'], mainScreens: ['PANE-SIM', 'PANE-CTRLSTATUS'], clickLoad: '約4', modePrereq: 'オフライン（シミュレーション）', reach: 'partial' },
  { id: 'UC-B11', title: 'オフライン照合と印刷', stageIds: ['S4'], personaIds: ['P1'], mainScreens: ['DLG-B-07', 'DLG-B-08', 'DLG-B-09'], clickLoad: '4〜8', modePrereq: 'オフライン専用', reach: 'reachable' },

  // ---- S5 ----
  { id: 'UC-B08', title: 'オンライン接続と転送', stageIds: ['S5'], personaIds: ['P1', 'P2'], mainScreens: ['DLG-COMM', 'DLG-SYNC', 'DLG-B-05'], clickLoad: '3〜7', modePrereq: 'オフライン→オンライン', reach: 'reachable' },
  { id: 'UC-B09', title: 'モニタ・ウォッチ・強制値操作', stageIds: ['S5', 'S6'], personaIds: ['P2', 'P3'], mainScreens: ['SCR-LD', 'SCR-ST', 'PANE-WATCH', 'SCR-IOMAP'], clickLoad: '約3', modePrereq: 'オンライン', reach: 'reachable', editorKind: 'ladder', nodeId: 'prog-main' },
  { id: 'UC-M09', title: 'MC試運転による配線・動作確認', stageIds: ['S5'], personaIds: ['P2'], mainScreens: ['DLG-M-10', 'SCR-M-04'], clickLoad: '約9', modePrereq: 'オンライン必須', reach: 'reachable', editorKind: 'mcTrial', nodeId: 'axis-0' },
  { id: 'UC-M10', title: '軸ステータスモニタとタスク実行モニタ', stageIds: ['S5', 'S6'], personaIds: ['P2', 'P3'], mainScreens: ['PANE-MCMON', 'DLG-M-11', 'SCR-TASK'], clickLoad: '2〜4', modePrereq: 'オンライン必須', reach: 'reachable', editorKind: 'taskSettings', nodeId: 'cfg-tasks' },
  { id: 'UC-O03', title: 'サーバ証明書の管理', stageIds: ['S5'], personaIds: ['P4'], mainScreens: ['DLG-O-03', 'DLG-O-03a', 'DLG-O-03b'], clickLoad: '2〜7', modePrereq: 'オンライン必須', reach: 'reachable' },
  { id: 'UC-O04', title: 'クライアント証明書の管理', stageIds: ['S5'], personaIds: ['P4'], mainScreens: ['DLG-O-04', 'DLG-O-04a'], clickLoad: '2〜4', modePrereq: 'オンライン必須', reach: 'reachable' },
  { id: 'UC-O05', title: 'CA署名クライアント証明書対応', stageIds: ['S5'], personaIds: ['P4'], mainScreens: ['DLG-O-04', 'DLG-O-04b', 'DLG-O-05', 'DLG-O-05a'], clickLoad: '8〜12', modePrereq: 'オンライン必須', reach: 'reachable' },
  { id: 'UC-O06', title: 'セキュリティ設定', stageIds: ['S5'], personaIds: ['P4'], mainScreens: ['DLG-O-06', 'DLG-O-06a', 'DLG-O-06b', 'DLG-O-06c'], clickLoad: '約11', modePrereq: 'オンライン必須', reach: 'reachable' },
  { id: 'UC-O10', title: 'OPC UAクライアント接続確認', stageIds: ['S5', 'S6'], personaIds: ['P4'], mainScreens: ['SCR-O-01', 'PANE-WATCH', 'DLG-O-09'], clickLoad: '3〜5', modePrereq: 'オンライン必須', reach: 'reachable' },
  { id: 'UC-O11', title: 'シミュレータ用OPC UAサーバの利用', stageIds: ['S5'], personaIds: ['P4', 'P1'], mainScreens: ['DLG-SIMSTART', 'DLG-O-11a', 'DLG-O-11b', 'DLG-O-11c', 'DLG-O-11d', 'DLG-O-11e'], clickLoad: '6〜7', modePrereq: 'シミュレーション実行中', reach: 'reachable' },
  { id: 'UC-P05', title: '変数ログをパソコンにコピーする', stageIds: ['S5'], personaIds: ['P1'], mainScreens: ['DLG-P-05'], clickLoad: '約5', modePrereq: 'オンライン必須', reach: 'reachable' },
  { id: 'UC-P06', title: 'プレイバックを開始する（初期検証）', stageIds: ['S5'], personaIds: ['P1'], mainScreens: ['DLG-P-07', 'DLG-P-11', 'DLG-P-06', 'SCR-P-01', 'SCR-P-02'], clickLoad: '約5+', modePrereq: 'オフライン', reach: 'reachable' },
  { id: 'UC-P07', title: 'プレイバックデータからプロジェクトを復元する', stageIds: ['S5'], personaIds: ['P1'], mainScreens: ['DLG-P-08', 'DLG-NEWPROJ'], clickLoad: '3〜4', modePrereq: 'オフライン', reach: 'reachable' },
  { id: 'UC-P08', title: 'プレイバックでプログラム動作を確認する（初期検証）', stageIds: ['S5', 'S6'], personaIds: ['P1', 'P3'], mainScreens: ['DLG-P-06', 'SCR-LD', 'SCR-ST', 'PANE-WATCH'], clickLoad: '約4', modePrereq: 'プレイバックモード中', reach: 'reachable' },
  { id: 'UC-P09', title: 'プレイバックで変数の変化点を探す（初期検証）', stageIds: ['S5', 'S6'], personaIds: ['P1', 'P3'], mainScreens: ['SCR-P-01'], clickLoad: '4〜5', modePrereq: 'プレイバックモード中', reach: 'reachable' },
  { id: 'UC-P10', title: 'プレイバックチャートで時系列波形を確認・比較する（初期検証）', stageIds: ['S5', 'S6'], personaIds: ['P1', 'P3'], mainScreens: ['SCR-P-03', 'DLG-P-09', 'DLG-P-10'], clickLoad: '4〜8', modePrereq: 'プレイバックモード中', reach: 'reachable' },
  { id: 'UC-P11', title: 'プレイバックで動画を再生・比較する（初期検証）', stageIds: ['S5', 'S6'], personaIds: ['P1', 'P3'], mainScreens: ['SCR-P-02', 'DLG-P-11'], clickLoad: '1〜3', modePrereq: 'プレイバックモード中', reach: 'reachable' },

  // ---- S6 ----
  { id: 'UC-S01', title: 'コントローラ異常の確認と解除', stageIds: ['S6'], personaIds: ['P3'], mainScreens: ['DLG-S-01'], clickLoad: '4〜6', modePrereq: 'オンライン必須', reach: 'reachable' },
  { id: 'UC-S02', title: 'イベントログの閲覧と保存', stageIds: ['S6'], personaIds: ['P3'], mainScreens: ['DLG-S-01', 'DLG-S-02'], clickLoad: '約5', modePrereq: 'オンライン（ビューアはオフライン）', reach: 'reachable' },
  { id: 'UC-S03', title: 'オンライン接続できない場合のトラブルシュート', stageIds: ['S6'], personaIds: ['P3'], mainScreens: ['DLG-COMM', 'DLG-S-03'], clickLoad: '約6', modePrereq: 'オフライン（未接続状態から）', reach: 'reachable' },
  { id: 'UC-S04', title: 'データトレースの設定と実行', stageIds: ['S6'], personaIds: ['P3', 'P1'], mainScreens: ['SCR-S-01'], clickLoad: '約15', modePrereq: 'オフライン設定/オンライン実行', reach: 'reachable', editorKind: 'datatrace', nodeId: 'datatrace-0' },
  { id: 'UC-S05', title: 'データトレース結果の解析とエクスポート', stageIds: ['S6'], personaIds: ['P3', 'P1'], mainScreens: ['SCR-S-01'], clickLoad: '約10', modePrereq: 'オフライン可', reach: 'reachable', editorKind: 'datatrace', nodeId: 'datatrace-0' },
  { id: 'UC-S06', title: 'プロジェクト更新履歴管理とオフライン照合', stageIds: ['S6'], personaIds: ['P1'], mainScreens: ['DLG-NEWPROJ', 'SCR-S-02', 'SCR-S-03', 'SCR-S-04'], clickLoad: '8〜10', modePrereq: 'オフライン専用', reach: 'reachable' },
  { id: 'UC-S07', title: 'プロジェクトバージョン管理でのプロジェクト比較', stageIds: ['S6'], personaIds: ['P1'], mainScreens: ['DLG-S-05', 'SCR-S-05', 'SCR-S-06'], clickLoad: '約6', modePrereq: 'オフライン（Git連携）', reach: 'reachable' },
  { id: 'UC-S08', title: 'コントローラ時計とセキュリティ設定', stageIds: ['S6'], personaIds: ['P3'], mainScreens: ['DLG-S-07', 'DLG-S-08', 'DLG-S-09', 'DLG-S-10'], clickLoad: '3〜12', modePrereq: 'オンライン必須', reach: 'reachable' },
  { id: 'UC-S09', title: 'データプロテクトと書込プロテクト', stageIds: ['S6'], personaIds: ['P1', 'P3'], mainScreens: ['DLG-S-11'], clickLoad: '2〜4', modePrereq: 'オフライン（書込プロテクトはオンライン）', reach: 'reachable' },
  { id: 'UC-S10', title: 'コントローラバックアップとリストア', stageIds: ['S6'], personaIds: ['P3'], mainScreens: ['DLG-S-12', 'DLG-S-13', 'DLG-S-14', 'SCR-S-08'], clickLoad: '4〜7', modePrereq: 'オンライン必須', reach: 'reachable' },
  { id: 'UC-O08', title: 'サーバステータス確認・シャットダウン', stageIds: ['S6'], personaIds: ['P4'], mainScreens: ['DLG-O-08'], clickLoad: '2〜4', modePrereq: 'オンライン必須', reach: 'reachable' },
  { id: 'UC-O09', title: '実行ログ・稼働ログの確認', stageIds: ['S6'], personaIds: ['P4'], mainScreens: ['DLG-O-09'], clickLoad: '2', modePrereq: 'オンライン必須', reach: 'reachable' },
  { id: 'UC-P12', title: '動作状況の確認とトラブルシュート', stageIds: ['S6'], personaIds: ['P1', 'P3'], mainScreens: ['SCR-TASK', 'DLG-P-12', 'DLG-P-13', 'DLG-OPTION'], clickLoad: '2/操作', modePrereq: 'オンライン必須（対処設定はオフライン）', reach: 'reachable', editorKind: 'taskSettings', nodeId: 'cfg-tasks' },
]

// ステージ別ペインポイント・改善アイデア（docs/journey.md 第3章・第4章より転記）
export const journeyStageDetails: JourneyStageDetail[] = [
  {
    stageId: 'S1',
    painPoints: [
      { text: '［種類］（スタンダード/ライブラリ/IAGプロジェクト）の3種別の違いが初見では分かりにくい', ucId: 'UC-B01' },
      { text: 'デバイス選択が「カテゴリ→デバイス→バージョン」の3段階ドロップダウンで、対応バージョンを誤ると後続機能の設定値喪失につながる', ucId: 'UC-B01' },
      { text: 'エクスポート方法が2系統あり、両方法の存在に気づきにくい', ucId: 'UC-B02' },
      { text: 'ファイル拡張子（smc系/csm系）の違い（csmは転送前に必ずビルドが必要）がUIのヘルプなしでは理解しづらい', ucId: 'UC-B02' },
      { text: 'パスワードプロテクトを設定すると、忘れるとバックドアなしで復旧不能になる', ucId: 'UC-B02' },
    ],
    ideas: [
      { id: 'JN-01', summary: 'プロジェクト種別選択に「通常はスタンダード」推奨バッジを表示' },
      { id: 'JN-02', summary: 'デバイスバージョン選択時に機能制限の事前警告を表示' },
      { id: 'JN-01b', summary: 'プロジェクトを開いた状態のエクスポート導線を統合的に見せる' },
      { id: 'JN-01c', summary: 'パスワードプロテクト設定時に復旧不能リスクを確認ダイアログで強調表示' },
    ],
  },
  {
    stageId: 'S2',
    painPoints: [
      { text: 'スレーブ登録はドラッグ&ドロップの落とし先で階層構造が変わり、意図と異なるとやり直しが必要', ucId: 'UC-N01' },
      { text: '「スレーブノードアドレス書込み」と「実ネットワーク構成と比較・マージ」が別々のダイアログで、順序を誤ると意図しない構成になる', ucId: 'UC-N02' },
      { text: '「初期化パラメータ」と「バックアップパラメータ」の違いが名称から分かりにくい', ucId: 'UC-N03' },
      { text: 'SCR-ECAT（全体構成）とSCR-N-01（スレーブターミナル内部構成）が別画面で、階層の切り替えに気づきにくい', ucId: 'UC-N04' },
      { text: '「オンライン」メニューがコントローラへの接続ではなくドライブへのオンライン接続を指すという用語の混同', ucId: 'UC-N05' },
      { text: 'XバスとNXバスが別々のツリー項目・別画面になっており気づきにくい', ucId: 'UC-N06' },
      { text: '高機能ユニット設定は項目間の論理整合性チェックが行われない', ucId: 'UC-N07' },
      { text: 'デバイス変数生成の対象範囲の選択粒度を誤ると意図しない大量生成・上書きが発生しうる', ucId: 'UC-N08' },
      { text: '「全般設定」「FINS設定」「異常重要度設定」が同一エディットウィンドウ内のボタン切替になっておりタブと誤認しやすい', ucId: 'UC-N09' },
      { text: 'FINS/UDPのIPアドレス⇔FINSアドレス変換方式はサブネットマスクの状態により結果が変わるロジックが複雑', ucId: 'UC-N10' },
      { text: '「形NJシリーズ ユニットバージョン1.04以下は入力デバイス」という機種・バージョン依存の分岐がUI上明示されない', ucId: 'UC-M01' },
      { text: '電子ギア比の逆算が必要で初心者にはマニュアル参照が必須', ucId: 'UC-M02' },
      { text: '「入力デバイス」と「出力デバイス」のどちらを使うかがユニットバージョンにより異なるが理由が説明されない', ucId: 'UC-M03' },
      { text: '形NX701限定の「モーション制御(MC1/MC2)」の一致・不一致ルールが複雑', ucId: 'UC-M05' },
      { text: '軸設定インポートの2つのチェックボックスの組み合わせによる挙動差が直感的でない', ucId: 'UC-M06' },
    ],
    ideas: [
      { id: 'JN-S2-01', summary: 'EtherCATスレーブのドラッグ&ドロップ時に接続階層プレビュー表示' },
      { id: 'JN-S2-02', summary: '「初期化パラメータ」「バックアップパラメータ」に保存先アイコン・注釈を追加' },
      { id: 'JN-S2-03', summary: 'XバスラックとNXバスラックの画面をタブUIに統合' },
      { id: 'JN-S2-04', summary: 'デバイス変数一括生成前にプレビュー確認ステップを追加' },
      { id: 'JN-S2-05', summary: '軸基本設定の入力/出力デバイス欄にバージョン依存の説明ヒントを追加' },
      { id: 'JN-S2-06', summary: '電子ギア比計算支援ミニ計算機をUI内に組込み' },
    ],
  },
  {
    stageId: 'S3',
    painPoints: [
      { text: 'データ型の「オフセット種別」（NJ/CJ/任意）は初見でどれを選ぶべきか判断しにくい', ucId: 'UC-B03' },
      { text: 'グローバル変数とデバイス変数・軸変数・カムデータ変数が同一テーブルに自動登録される仕様は肥大化時に見分けにくい', ucId: 'UC-B03' },
      { text: '接点・コイルの挿入方法が4系統存在し、ショートカットキーの存在に気づきにくい', ucId: 'UC-B04' },
      { text: 'Tabキーによるスト構文自動展開はマニュアルを読まないと発見しにくい隠れ機能', ucId: 'UC-B05' },
      { text: '検索対象「変数名」での置換は変数テーブル内のみが対象で、プログラム上の変数名は置換されない点が誤解しやすい', ucId: 'UC-B10' },
      { text: 'カム曲線14種類の使い分けはUIのプルダウンだけでは選択基準が伝わりにくい', ucId: 'UC-M07' },
      { text: 'カム定義およびカム定義変数を転送しただけでは設定内容が反映されないという仕様は誤解しやすい', ucId: 'UC-M08' },
      { text: 'オリジネータとターゲットで作業順序・作業画面が微妙に異なり混同しやすい（8ステップ以上）', ucId: 'UC-N11' },
      { text: '「使用する」に変更してダウンロードしただけでは機能が開始せず電源再投入が別途必要な点が見落とされやすい', ucId: 'UC-O01' },
      { text: 'ポート番号の重複チェックが明示的なUIとして存在するか不明', ucId: 'UC-O02' },
      { text: '名前空間/インスタンス指定による公開とグローバル変数属性による公開が独立した仕組みで併用できる点がわかりにくい', ucId: 'UC-O07' },
      { text: '「使用する」に変更して転送しただけでは機能が起動せず、CPUユニットの再起動が別途必要', ucId: 'UC-P01' },
      { text: '収集対象チェックOFFにしても外部変数がデータサイズに反映されないケースがあり見落としやすい', ucId: 'UC-P02' },
      { text: '「トリガ前後方式」と「開始・保存トリガ方式」の違いが名称から直感的に理解しにくい', ucId: 'UC-P03' },
      { text: 'プロジェクトバックアップが実際に取得される条件（3条件すべて）が複合的', ucId: 'UC-P04' },
    ],
    ideas: [
      { id: 'JN-S3-01', summary: 'グローバル変数テーブルに変数出自フィルタ・アイコン列を追加' },
      { id: 'JN-S3-02', summary: 'ラダーエディタにショートカットキー一覧ヒントを常時表示' },
      { id: 'JN-S3-03', summary: 'STエディタの隠れ機能をチュートリアル・ツールチップで明示' },
      { id: 'JN-S3-04', summary: '検索/置換の対象範囲を実行前プレビューで明示' },
      { id: 'JN-S3-05', summary: 'カムエディタのカム曲線選択に代表用途をインライン表示' },
      { id: 'JN-S3-06', summary: 'OPC UA/プレイバック「使用する」変更時に再起動要否をその場で警告' },
      { id: 'JN-S3-07', summary: 'タグデータリンク設定にオリジネータ/ターゲット役割ガイドウィザードを導入' },
    ],
  },
  {
    stageId: 'S4',
    painPoints: [
      { text: 'ビルドが「自動実行」される仕様で、意図せずビルドが走るタイミングを把握しづらい', ucId: 'UC-B06' },
      { text: 'ビルド実行中は全プログラムチェック／部分プログラムチェックが使えなくなる制約に気づきにくい', ucId: 'UC-B06' },
      { text: 'シミュレーション対象の絞り込み設定は通常と異なる表示箇所にあり気づきにくい', ucId: 'UC-B07' },
      { text: 'デバッグプログラムは通常プログラムと外見上の区別がラダーエディタ上ではつきにくい', ucId: 'UC-B07' },
      { text: '「データの並び順で照合」と「同一名称のデータを照合」の違いが直感的に分かりにくい', ucId: 'UC-B11' },
      { text: '印刷・プレビュー可能な対象が「ラダープログラムのみ」という制約は見落としやすい', ucId: 'UC-B11' },
    ],
    ideas: [
      { id: 'JN-S4-01', summary: 'ビルドの自動実行トリガー発生時にステータスバー通知を強化' },
      { id: 'JN-S4-02', summary: 'デバッグプログラム属性POUに視覚的マーキングを追加' },
      { id: 'JN-S4-03', summary: 'オフライン照合実行前に照合方式の違いを図解表示' },
      { id: 'JN-S4-04', summary: '差分印刷がラダー限定である旨を印刷前プレビューで明示' },
    ],
  },
  {
    stageId: 'S5',
    painPoints: [
      { text: '「同期」という言葉から自動で双方向に揃うものと誤解しやすい（実際は照合のみ自動）', ucId: 'UC-B08' },
      { text: '同期チェックオプションの「以下を転送しない」がデフォルトONの項目があり、意図せず一部データが転送対象から外れる可能性がある', ucId: 'UC-B08' },
      { text: '「セット／リセット」と「強制値リフレッシュ」の違いが概念として混同されやすい', ucId: 'UC-B09' },
      { text: '運転実行中はツール占有モードになる制約が試運転画面内には明示されず事前学習が必要', ucId: 'UC-M09' },
      { text: 'ジョグ送りは「ボタンを押している間だけ動作」という一時的挙動のため意図せず一瞬しか動かせず戸惑いやすい', ucId: 'UC-M09' },
      { text: 'スレーブノードアドレス書込みと実ネットワーク構成比較・マージの順序を誤ると意図しない構成になる', ucId: 'UC-N02' },
      { text: '［実ネットワーク構成に合わせる］は既存設定をすべて破棄する不可逆操作である警告への注意喚起が弱い', ucId: 'UC-N02' },
      { text: 'サーバ証明書再生成後は必ずOPC UAクライアント側への再インストールが必要だが警告が弱い', ucId: 'UC-O03' },
      { text: 'OPC UAクライアントが拒否リストに登録されても［更新］ボタンを押さないと最新の拒否リストが見えない', ucId: 'UC-O04' },
      { text: 'クライアント認証・発行者認証への登録パターンが4パターンに分岐し複雑', ucId: 'UC-O05' },
      { text: 'OPC UAクライアント接続失敗時、原因の切り分け導線が明示されていない', ucId: 'UC-O10' },
      { text: 'SDメモリカード上のフォルダがプログラムハッシュコードで分類され、目的の変数ログがどこにあるか一見して分からない', ucId: 'UC-P05' },
      { text: 'プロジェクトと変数ログのプログラムハッシュコードが一致しないと値表示が正確にならない仕様だが目視比較しにくい', ucId: 'UC-P06' },
    ],
    ideas: [
      { id: 'JN-S5-01', summary: '同期ウィンドウで「同期=照合のみ」をワンタイムガイドで明示' },
      { id: 'JN-S5-02', summary: '強制値リフレッシュ中の変数に常時表示バッジを追加' },
      { id: 'JN-S5-03', summary: 'MC試運転開始ダイアログに制約チェックリストを明示' },
      { id: 'JN-S5-04', summary: '実ネットワーク構成マージ実行前に破棄項目の差分プレビューを表示' },
      { id: 'JN-S5-05', summary: 'サーバ証明書再生成前に影響クライアント数を表示し能動確認を強化' },
      { id: 'JN-S5-06', summary: '変数ログブラウザにハッシュコードでなくプロジェクト名・日時表示を追加' },
    ],
  },
  {
    stageId: 'S6',
    painPoints: [
      { text: 'ERRジャンプ可能かどうかは異常内容依存であり、モード遷移の手戻りが発生しやすい', ucId: 'UC-S01' },
      { text: '「全解除」は1件ごとの解除ができない仕様のため、他の異常が残っている状態で解除すると全異常が再評価される', ucId: 'UC-S01' },
      { text: '日時絞り込みが「右クリック→選択」の繰り返しで、直接の日時範囲入力欄がなく試行錯誤が発生しやすい', ucId: 'UC-S02' },
      { text: 'ビューア形式(.xml)とCSV形式の使い分けの説明がない', ucId: 'UC-S02' },
      { text: '原因の3系統をユーザ自身が判別する必要があり、エラーメッセージから直接原因を特定する導線がない', ucId: 'UC-S03' },
      { text: '「トレースタイプ」と「サンプリング間隔」の組み合わせが多く、目的に応じた選択の指針が画面上にない（約15クリックと最長）', ucId: 'UC-S04' },
      { text: 'エクスポート後に設定を変更してから再エクスポートすると、設定と結果が異なった状態で出力される', ucId: 'UC-S05' },
      { text: '「データの並び順で照合」と「同一名称のデータを照合」の違いが分かりにくく、誤った照合方式で無関係データ同士を比較してしまう', ucId: 'UC-S06' },
      { text: 'マージ操作は「コピー結果を反映」ボタンを押すまでプレビュー状態であることが画面上で明示的に区別されにくい', ucId: 'UC-S06' },
      { text: 'Sysmac Studio独自のUIと外部ツールTortoiseGitのダイアログが交互に現れ操作の一貫性が低い', ucId: 'UC-S07' },
      { text: '「ユーザ認証」と「操作権限認証」という2種類の類似機能が併存し用途の違いが読み取りにくい', ucId: 'UC-S08' },
      { text: 'パスワードを忘れると管理者機能へのオンライン接続ができなくなり工場出荷状態への初期化が必要になる重大リスク', ucId: 'UC-S08' },
      { text: '「表示禁止」設定時は詳細照合・印刷で一時解除ダイアログが出ない例外挙動がある', ucId: 'UC-S09' },
      { text: '「コントローラバックアップ」「SDメモリカードバックアップ」「変数/メモリのバックアップ」の3系統の違いが判別しにくい', ucId: 'UC-S10' },
      { text: 'OPC UAサーバステータス画面は［更新］ボタンを押さない限り自動更新されない', ucId: 'UC-O08' },
      { text: '稼働ログの詳細な列構成・フィルタ機能の有無が不明確', ucId: 'UC-O09' },
      { text: '動作モニタの表示項目がユニットバージョンで構成が大きく異なり手順書と実画面が一致せず混乱しやすい', ucId: 'UC-P12' },
      { text: '「サンプリング処理能力上限」と「変数ログの同時性なし」は発生イベントコードと対処の起点が異なり区別しにくい', ucId: 'UC-P12' },
    ],
    ideas: [
      { id: 'JN-S6-01', summary: 'ERRジャンプ先での設定変更が必要な異常にガイド付きフローを提示' },
      { id: 'JN-S6-02', summary: 'イベントログ閲覧に日時範囲の直接入力欄を追加' },
      { id: 'JN-S6-03', summary: 'オンライン接続トラブルシュートに診断ウィザードを追加' },
      { id: 'JN-S6-04', summary: 'データトレース設定に目的別テンプレートを用意' },
      { id: 'JN-S6-05', summary: 'オフライン照合/Sysmac Diffのマージ状態を色分け常時表示' },
      { id: 'JN-S6-06', summary: 'ユーザ認証/操作権限認証の使い分けガイドを設定画面冒頭に表示' },
      { id: 'JN-S6-07', summary: 'バックアップ3系統の使い分けを選択フロー図として提示' },
      { id: 'JN-S6-08', summary: 'OPC UAサーバステータス・稼働ログに自動更新オプションを追加' },
      { id: 'JN-S6-09', summary: 'プレイバック動作モニタの表示をユニットバージョンに応じ自動切替' },
    ],
  },
]

export function getUcsByStage(stageId: string): JourneyUc[] {
  return journeyUcs.filter((u) => u.stageIds.includes(stageId))
}

export function getStageDetail(stageId: string): JourneyStageDetail | undefined {
  return journeyStageDetails.find((d) => d.stageId === stageId)
}

export function getPersonasForStage(stageId: string): JourneyPersona[] {
  const personaIds = new Set(getUcsByStage(stageId).flatMap((u) => u.personaIds))
  return journeyPersonas.filter((p) => personaIds.has(p.id))
}

export function reachStats(stageId: string): { reachable: number; partial: number; unreachable: number; total: number } {
  const ucs = getUcsByStage(stageId)
  return {
    reachable: ucs.filter((u) => u.reach === 'reachable').length,
    partial: ucs.filter((u) => u.reach === 'partial').length,
    unreachable: ucs.filter((u) => u.reach === 'unreachable').length,
    total: ucs.length,
  }
}
