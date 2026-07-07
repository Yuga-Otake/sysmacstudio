// UC-B10 検索/置換用のモック検索対象データ。
// 変数テーブル・ラダー・STプログラムを横断して検索できるよう、フラットな行データに変換して持つ。
import { mockGlobalVars, mockLadderPrograms, mockStPrograms } from './mockProject'

export interface SearchableRow {
  id: string
  source: string // 検索範囲表示用（例: "グローバル変数テーブル", "MainTask_Program (LD)"）
  location: string // 具体的な位置（行番号やラング番号）
  text: string // 検索対象文字列
}

export function buildSearchIndex(): SearchableRow[] {
  const rows: SearchableRow[] = []

  mockGlobalVars.forEach((v, i) => {
    rows.push({
      id: `gv-${i}`,
      source: 'グローバル変数テーブル',
      location: `行${i + 1}`,
      text: v.name,
    })
    if (v.comment) {
      rows.push({
        id: `gv-comment-${i}`,
        source: 'グローバル変数テーブル',
        location: `行${i + 1} (コメント)`,
        text: v.comment,
      })
    }
  })

  Object.entries(mockLadderPrograms).forEach(([progId, prog]) => {
    prog.sections.forEach((sec) => {
      sec.rungs.forEach((rung) => {
        rung.elements.forEach((el) => {
          rows.push({
            id: `ld-${progId}-${rung.id}-${el.id}`,
            source: `${progId} (LD)`,
            location: `ラング${rung.no}`,
            text: el.varName,
          })
        })
        if (rung.coil) {
          rows.push({
            id: `ld-${progId}-${rung.id}-coil`,
            source: `${progId} (LD)`,
            location: `ラング${rung.no}`,
            text: rung.coil.varName,
          })
        }
      })
    })
  })

  Object.entries(mockStPrograms).forEach(([progId, lines]) => {
    lines.forEach((line, i) => {
      rows.push({
        id: `st-${progId}-${i}`,
        source: `${progId} (ST)`,
        location: `行${i + 1}`,
        text: line,
      })
    })
  })

  return rows
}

export const searchScopeChoices = ['プログラミング', '選択項目', '現在のビュー', '選択範囲']
export const searchTargetChoices = ['すべて', '変数名', '命令', 'ラダー上の変数コメント']
