import { useDialogStore } from '../../state/useDialogStore'
import { NewProjectDialog } from './NewProjectDialog'
import { ProjectListDialog } from './ProjectListDialog'
import { CommDialog } from './CommDialog'
import { SyncDialog } from './SyncDialog'
import { SyncDetailDialog } from './SyncDetailDialog'
import { SimStartDialog } from './SimStartDialog'
import { ModeConfirmDialog } from './ModeConfirmDialog'
import { SearchScopeDialog } from './SearchScopeDialog'
import { OfflineCompareSelectDialog } from './OfflineCompareSelectDialog'
import { OfflineCompareResultDialog } from './OfflineCompareResultDialog'
import { PrintDialog } from './PrintDialog'
import { IoAssignDialog } from './IoAssignDialog'
import { UnitOpSettingsDialog } from './UnitOpSettingsDialog'
import { TroubleshootDialog } from './TroubleshootDialog'
import { McTrialWarningDialog } from './McTrialWarningDialog'
import { PlaybackStartDialog } from './PlaybackStartDialog'
import { ConfirmDialog, type ConfirmDialogProps } from './ConfirmDialog'
import {
  OpcServerStatusDialog,
  EventLogViewerDialog,
  CtrlClockDialog,
  DataProtectDialog,
  BackupDialog,
  RestoreDialog,
  BackupVerifyDialog,
  SdCardWindowDialog,
  SlaveNodeAddrWriteDialog,
  NetworkCompareMergeDialog,
  PdoMappingEditDialog,
  InitParamEditDialog,
  BackupParamEditDialog,
  DeviceVarGenPrefixDialog,
  AxisUpdateFromDriveDialog,
  AxisDisplaySelectDialog,
  AxisGroupTaskChangeConfirmDialog,
  AxisGroupMultiDeleteDialog,
  AxisExportDialog,
  AxisImportDialog,
  AxisImportDeviceCompareDialog,
  AxisGroupExportDialog,
  EsiLibraryDialog,
} from './Batch3Dialogs'
import {
  OpcServerCertDialog,
  OpcServerCertExportDialog,
  OpcServerCertRegenDialog,
  OpcClientAuthDialog,
  OpcCertRegisterImportDialog,
  OpcCrlRegisterImportDialog,
  OpcIssuerAuthDialog,
  OpcSecuritySettingsDialog,
  OpcUserAddDialog,
  OpcRoleChangeDialog,
  OpcPasswordChangeDialog,
  OpcNamespaceSelectDialog,
  OpcFbInstanceSelectDialog,
  OpcEventLogDialog,
  OpcSimServerVarSelectDialog,
  OpcSimServerEndpointDialog,
  OpcSimServerWindowDialog,
} from './Batch3OpcDialogs'
import {
  PlaybackSettingsDialog,
  PlaybackCollectSettingsDialog,
  PlaybackCollectVarSelectDialog,
  PlaybackVarLogOutputSettingsDialog,
  PlaybackSdCardDialog,
  PlaybackBackupImportFolderDialog,
  PlaybackVideoSettingsDialog,
  PlaybackVarSelectChartDialog,
  PlaybackCompareDataOpenDialog,
  PlaybackMonitorDialog,
  MemoryUsageDialog,
  OptionsDialog,
} from './Batch3PlaybackDialogs'
import {
  RevisionSelectDialog,
  UserAccountSettingsDialog,
  OperationPermissionSettingsDialog,
  PlaybackChartDialog,
  AxisAllSettingsTableDialog,
  McMonitorTableDialog,
  ProjectExportDialog,
  ProjectImportDialog,
  PastePouAttrConfirmDialog,
  CamDefEditDialog,
  PlaybackVideoWindowDialog,
  FirstOnlineAccountSetupDialog,
} from './Batch3bDialogs'

// ダイアログスタックを読み、開いているダイアログをすべて描画する。
// 各ダイアログコンポーネント自身が Modal を使い、対応するIDのエントリのみ描画する。
export function DialogHost() {
  const stack = useDialogStore((s) => s.stack)

  return (
    <>
      {stack.map((entry) => {
        switch (entry.id) {
          case 'newproj':
            return <NewProjectDialog key={entry.id} />
          case 'projlist':
            return <ProjectListDialog key={entry.id} />
          case 'comm':
            return <CommDialog key={entry.id} />
          case 'sync':
            return <SyncDialog key={entry.id} />
          case 'syncDetail':
            return <SyncDetailDialog key={entry.id} rowId={entry.props?.rowId} label={entry.props?.label} />
          case 'simstart':
            return <SimStartDialog key={entry.id} />
          case 'modeConfirm':
            return <ModeConfirmDialog key={entry.id} targetMode={entry.props?.targetMode} />
          case 'searchReplaceScope':
            return <SearchScopeDialog key={entry.id} />
          case 'offlineCompareSelect':
            return <OfflineCompareSelectDialog key={entry.id} />
          case 'offlineCompareResult':
            return <OfflineCompareResultDialog key={entry.id} />
          case 'offlineCompareDetail':
            return <PrintDialog key={entry.id} />
          case 'ioAssignEdit':
            return <IoAssignDialog key={entry.id} slotId={entry.props?.slotId} label={entry.props?.label} />
          case 'unitOpSettingsEdit':
            return <UnitOpSettingsDialog key={entry.id} slotId={entry.props?.slotId} label={entry.props?.label} />
          case 'troubleshoot':
            return <TroubleshootDialog key={entry.id} />
          case 'mcTrialWarning':
            return <McTrialWarningDialog key={entry.id} axisId={entry.props?.axisId} />
          case 'playbackStart':
            return <PlaybackStartDialog key={entry.id} />

          // ===== バッチ3a: 共通パターン基盤（propsで内容を渡す汎用ダイアログ） =====
          case 'confirm': {
            const p = (entry.props ?? {}) as unknown as ConfirmDialogProps
            return <ConfirmDialog key={entry.id} {...p} />
          }

          // ===== バッチ2積み残し =====
          case 'opcServerStatus':
            return <OpcServerStatusDialog key={entry.id} />
          case 'eventLogViewer':
            return <EventLogViewerDialog key={entry.id} />

          // ===== Sドメイン: 低頻度ダイアログ =====
          case 'ctrlClock':
            return <CtrlClockDialog key={entry.id} />
          case 'dataProtect':
            return <DataProtectDialog key={entry.id} />
          case 'backupDlg':
            return <BackupDialog key={entry.id} />
          case 'restoreDlg':
            return <RestoreDialog key={entry.id} />
          case 'backupVerifyDlg':
            return <BackupVerifyDialog key={entry.id} />
          case 'sdCardWindow':
            return <SdCardWindowDialog key={entry.id} />

          // ===== Nドメイン: EtherCAT/ラック二次ダイアログ =====
          case 'slaveNodeAddrWrite':
            return <SlaveNodeAddrWriteDialog key={entry.id} />
          case 'networkCompareMerge':
            return <NetworkCompareMergeDialog key={entry.id} />
          case 'pdoMappingEdit':
            return <PdoMappingEditDialog key={entry.id} />
          case 'initParamEdit':
            return <InitParamEditDialog key={entry.id} />
          case 'backupParamEdit':
            return <BackupParamEditDialog key={entry.id} />
          case 'deviceVarGenPrefix':
            return <DeviceVarGenPrefixDialog key={entry.id} onGenerate={entry.props?.onGenerate} />

          // ===== Mドメイン: 軸・カムの二次ダイアログ =====
          case 'axisUpdateFromDrive':
            return <AxisUpdateFromDriveDialog key={entry.id} />
          case 'axisDisplaySelect':
            return <AxisDisplaySelectDialog key={entry.id} />
          case 'axisGroupTaskChangeConfirm':
            return <AxisGroupTaskChangeConfirmDialog key={entry.id} />
          case 'axisGroupMultiDelete':
            return <AxisGroupMultiDeleteDialog key={entry.id} />
          case 'axisExport':
            return <AxisExportDialog key={entry.id} />
          case 'axisImport':
            return <AxisImportDialog key={entry.id} />
          case 'axisImportDeviceCompare':
            return <AxisImportDeviceCompareDialog key={entry.id} />
          case 'axisGroupExport':
            return <AxisGroupExportDialog key={entry.id} />
          case 'esiLibrary':
            return <EsiLibraryDialog key={entry.id} />

          // ===== Oドメイン: 証明書・セキュリティ・シミュレータ用サーバ =====
          case 'opcServerCert':
            return <OpcServerCertDialog key={entry.id} />
          case 'opcServerCertExport':
            return <OpcServerCertExportDialog key={entry.id} />
          case 'opcServerCertRegen':
            return <OpcServerCertRegenDialog key={entry.id} />
          case 'opcClientAuth':
            return <OpcClientAuthDialog key={entry.id} />
          case 'opcCertRegisterImport':
            return <OpcCertRegisterImportDialog key={entry.id} />
          case 'opcCrlRegisterImport':
            return <OpcCrlRegisterImportDialog key={entry.id} />
          case 'opcIssuerAuth':
            return <OpcIssuerAuthDialog key={entry.id} />
          case 'opcSecuritySettings':
            return <OpcSecuritySettingsDialog key={entry.id} />
          case 'opcUserAdd':
            return <OpcUserAddDialog key={entry.id} />
          case 'opcRoleChange':
            return <OpcRoleChangeDialog key={entry.id} />
          case 'opcPasswordChange':
            return <OpcPasswordChangeDialog key={entry.id} />
          case 'opcNamespaceSelect':
            return <OpcNamespaceSelectDialog key={entry.id} />
          case 'opcFbInstanceSelect':
            return <OpcFbInstanceSelectDialog key={entry.id} />
          case 'opcEventLog':
            return <OpcEventLogDialog key={entry.id} />
          case 'opcSimServerVarSelect':
            return <OpcSimServerVarSelectDialog key={entry.id} />
          case 'opcSimServerEndpoint':
            return <OpcSimServerEndpointDialog key={entry.id} />
          case 'opcSimServerWindow':
            return <OpcSimServerWindowDialog key={entry.id} />

          // ===== Pドメイン: プレイバック設定・データ管理系 =====
          case 'playbackSettings':
            return <PlaybackSettingsDialog key={entry.id} />
          case 'playbackCollectSettings':
            return <PlaybackCollectSettingsDialog key={entry.id} slot={entry.props?.slot} />
          case 'playbackCollectVarSelect':
            return <PlaybackCollectVarSelectDialog key={entry.id} />
          case 'playbackVarLogOutputSettings':
            return <PlaybackVarLogOutputSettingsDialog key={entry.id} />
          case 'playbackSdCard':
            return <PlaybackSdCardDialog key={entry.id} />
          case 'playbackBackupImportFolder':
            return <PlaybackBackupImportFolderDialog key={entry.id} />
          case 'playbackVideoSettings':
            return <PlaybackVideoSettingsDialog key={entry.id} />
          case 'playbackVarSelectChart':
            return <PlaybackVarSelectChartDialog key={entry.id} />
          case 'playbackCompareDataOpen':
            return <PlaybackCompareDataOpenDialog key={entry.id} />
          case 'playbackMonitor':
            return <PlaybackMonitorDialog key={entry.id} />
          case 'memoryUsage':
            return <MemoryUsageDialog key={entry.id} />
          case 'optionsDlg':
            return <OptionsDialog key={entry.id} />
          case 'playbackChart':
            return <PlaybackChartDialog key={entry.id} />

          // ===== 指示書07-3a 追補: 継続実装分 =====
          case 'revisionSelect':
            return <RevisionSelectDialog key={entry.id} />
          case 'userAccountSettings':
            return <UserAccountSettingsDialog key={entry.id} />
          case 'operationPermissionSettings':
            return <OperationPermissionSettingsDialog key={entry.id} />
          case 'axisAllSettingsTable':
            return <AxisAllSettingsTableDialog key={entry.id} />
          case 'mcMonitorTable':
            return <McMonitorTableDialog key={entry.id} />

          // ===== 指示書07-3b: 小粒の残課題の回収 =====
          case 'projectExport':
            return <ProjectExportDialog key={entry.id} />
          case 'projectImport':
            return <ProjectImportDialog key={entry.id} />
          case 'pastePouAttrConfirm':
            return <PastePouAttrConfirmDialog key={entry.id} />
          case 'camDefEdit':
            return <CamDefEditDialog key={entry.id} />
          case 'playbackVideoWindow':
            return <PlaybackVideoWindowDialog key={entry.id} />
          case 'firstOnlineAccountSetup':
            return <FirstOnlineAccountSetupDialog key={entry.id} />

          default:
            return null
        }
      })}
    </>
  )
}
