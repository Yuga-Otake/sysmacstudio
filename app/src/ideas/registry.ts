import type { Idea } from './types'
import { commandPaletteIdea } from './commandPalette'
import { lightThemeIdea } from './lightTheme'
import { softplcRuntimeIdea } from './softplcRuntime'
import { ucGuideIdea } from './ucGuide'
import { journeyMapIdea } from './journeyMap'

// 新しいアイデアを追加したら、このリストに1行追加するだけでアイデアパネルに
// 表示され、useIdea() から参照できるようになる。
export const ideaRegistry: Idea[] = [
  commandPaletteIdea,
  lightThemeIdea,
  softplcRuntimeIdea,
  ucGuideIdea,
  journeyMapIdea,
]
