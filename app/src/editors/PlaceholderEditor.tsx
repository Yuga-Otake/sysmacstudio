const editorTitles: Record<string, string> = {
  ladder: 'ラダーエディタ',
  st: 'STエディタ',
  globalvars: 'グローバル変数テーブル',
  datatype: 'データ型エディタ',
  ethercat: 'EtherCAT構成エディタ',
  rack: 'CPU・増設ラック構成エディタ',
  iomap: 'I/Oマップエディタ',
  taskSettings: 'タスク設定エディタ',
  axisSettings: '軸設定エディタ',
  camdata: 'カムデータ設定エディタ',
  placeholder: '設定画面',
}

export function PlaceholderEditor({ editor, label }: { editor: string; label: string }) {
  const title = editorTitles[editor] ?? editor
  return (
    <div className="ss-editor-placeholder">
      <div className="ss-editor-placeholder-icon">🛠</div>
      <div className="ss-editor-placeholder-title">{title}（フェーズ3で実装）</div>
      <div className="ss-editor-placeholder-sub">対象: {label}</div>
    </div>
  )
}
