import { create } from 'zustand'

// 共通ダイアログ基盤: どのダイアログを開くかをIDとpropsで管理するスタック。
// 複数ダイアログの同時表示（モーダルスタック）に対応する。
export type DialogId =
  | 'newproj'
  | 'projlist'
  | 'comm'
  | 'sync'
  | 'syncDetail'
  | 'simstart'
  | 'modeConfirm'
  | 'searchReplaceScope'
  | 'offlineCompareSelect'
  | 'offlineCompareResult'
  | 'offlineCompareDetail'
  | 'troubleshoot'
  | 'ioAssignEdit'
  | 'unitOpSettingsEdit'
  | 'mcTrialWarning'
  | 'playbackStart'
  // ===== バッチ3a（指示書07-3a）で追加 =====
  // 共通パターン基盤
  | 'genericForm'
  | 'fileSelect'
  | 'confirm'
  // バッチ2積み残し
  | 'opcServerStatus' // DLG-O-08
  | 'eventLogViewer' // DLG-S-02
  // Sドメイン: 低頻度ダイアログ
  | 'ctrlClock' // DLG-S-07
  | 'dataProtect' // DLG-S-11
  | 'backupDlg' // DLG-S-12
  | 'restoreDlg' // DLG-S-13
  | 'backupVerifyDlg' // DLG-S-14
  | 'sdCardWindow' // SCR-S-08
  // Nドメイン: EtherCAT/ラックの二次パラメータ編集ダイアログ
  | 'slaveNodeAddrWrite' // DLG-N-01
  | 'networkCompareMerge' // DLG-N-02
  | 'pdoMappingEdit' // DLG-N-03
  | 'initParamEdit' // DLG-N-04
  | 'backupParamEdit' // DLG-N-05
  | 'deviceVarGenPrefix' // DLG-N-12
  // Mドメイン: 軸・カムの二次ダイアログ
  | 'axisUpdateFromDrive' // DLG-M-02
  | 'axisDisplaySelect' // DLG-M-03 / DLG-M-11統合
  | 'axisGroupTaskChangeConfirm' // DLG-M-04
  | 'axisGroupMultiDelete' // DLG-M-05
  | 'axisExport' // DLG-M-06
  | 'axisImport' // DLG-M-07
  | 'axisImportDeviceCompare' // DLG-M-08
  | 'axisGroupExport' // DLG-M-09
  // Oドメイン: 証明書・セキュリティ・シミュレータ用サーバ
  | 'opcServerCert' // DLG-O-03
  | 'opcServerCertExport' // DLG-O-03a
  | 'opcServerCertRegen' // DLG-O-03b
  | 'opcClientAuth' // DLG-O-04
  | 'opcCertRegisterImport' // DLG-O-04a / DLG-O-05a 共用
  | 'opcCrlRegisterImport' // DLG-O-04b
  | 'opcIssuerAuth' // DLG-O-05
  | 'opcSecuritySettings' // DLG-O-06
  | 'opcUserAdd' // DLG-O-06a
  | 'opcRoleChange' // DLG-O-06b
  | 'opcPasswordChange' // DLG-O-06c
  | 'opcNamespaceSelect' // DLG-O-07a
  | 'opcFbInstanceSelect' // DLG-O-07b
  | 'opcEventLog' // DLG-O-09
  | 'opcSimServerVarSelect' // DLG-O-11a
  | 'opcSimServerEndpoint' // DLG-O-11b
  | 'opcSimServerWindow' // DLG-O-11c（シミュレータ用OPC UAサーバウィンドウ）
  // Pドメイン: プレイバック設定・データ管理系
  | 'playbackSettings' // DLG-P-01
  | 'playbackCollectSettings' // DLG-P-02
  | 'playbackCollectVarSelect' // DLG-P-03
  | 'playbackVarLogOutputSettings' // DLG-P-04
  | 'playbackSdCard' // DLG-P-05
  | 'playbackBackupImportFolder' // DLG-P-08
  | 'playbackVideoSettings' // DLG-P-11
  | 'playbackVarSelectChart' // DLG-P-09
  | 'playbackCompareDataOpen' // DLG-P-10
  | 'playbackMonitor' // DLG-P-12
  | 'memoryUsage' // DLG-P-13
  | 'optionsDlg' // DLG-OPTION
  | 'playbackChart' // SCR-P-03（簡易版）
  // ===== 指示書07-3a 追補: 継続実装分 =====
  | 'esiLibrary' // DLG-N-16
  | 'revisionSelect' // DLG-S-05（結果画面はDLG-B-08/offlineCompareResultを再利用）
  | 'userAccountSettings' // DLG-S-09
  | 'operationPermissionSettings' // DLG-S-10
  | 'axisAllSettingsTable' // SCR-M-01
  | 'mcMonitorTable' // PANE-MCMON
  // ===== 指示書07-3b: 小粒の残課題の回収 =====
  | 'projectExport' // DLG-B-02
  | 'projectImport' // DLG-B-03
  | 'pastePouAttrConfirm' // DLG-B-04
  | 'camDefEdit' // SCR-M-03（簡易版、ダイアログとして実装）
  | 'playbackVideoWindow' // SCR-P-02（動画再生ウィンドウのモック）
  | 'firstOnlineAccountSetup' // DLG-S-08

export interface DialogEntry {
  id: DialogId
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  props?: Record<string, any>
}

interface DialogState {
  stack: DialogEntry[]
  openDialog: (id: DialogId, props?: Record<string, unknown>) => void
  closeDialog: (id?: DialogId) => void
  closeAllDialogs: () => void
  isOpen: (id: DialogId) => boolean
}

export const useDialogStore = create<DialogState>((set, get) => ({
  stack: [],
  openDialog: (id, props) =>
    set((state) => ({ stack: [...state.stack.filter((e) => e.id !== id), { id, props }] })),
  closeDialog: (id) =>
    set((state) => {
      if (!id) {
        // 引数なしの場合は最上位（一番最後に開いた）ダイアログを閉じる
        return { stack: state.stack.slice(0, -1) }
      }
      return { stack: state.stack.filter((e) => e.id !== id) }
    }),
  closeAllDialogs: () => set({ stack: [] }),
  isOpen: (id) => get().stack.some((e) => e.id === id),
}))
