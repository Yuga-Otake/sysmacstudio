import { create } from 'zustand'
import { ideaRegistry } from './registry'
import type { Idea } from './types'

interface IdeaState {
  /** id -> enabled のマップ。registry.ts の enabled 既定値で初期化される */
  enabledMap: Record<string, boolean>
  /** アイデアパネルの開閉状態 */
  panelOpen: boolean
  setPanelOpen: (open: boolean) => void
  togglePanel: () => void
  /** アイデアのON/OFFを切り替える */
  toggleIdea: (id: string) => void
  setIdeaEnabled: (id: string, enabled: boolean) => void
}

function initialEnabledMap(): Record<string, boolean> {
  const map: Record<string, boolean> = {}
  ideaRegistry.forEach((idea) => {
    map[idea.id] = idea.enabled
  })
  return map
}

export const useIdeaStore = create<IdeaState>((set) => ({
  enabledMap: initialEnabledMap(),
  panelOpen: false,
  setPanelOpen: (open) => set({ panelOpen: open }),
  togglePanel: () => set((s) => ({ panelOpen: !s.panelOpen })),
  toggleIdea: (id) =>
    set((s) => ({ enabledMap: { ...s.enabledMap, [id]: !s.enabledMap[id] } })),
  setIdeaEnabled: (id, enabled) =>
    set((s) => ({ enabledMap: { ...s.enabledMap, [id]: enabled } })),
}))

/**
 * コンポーネント側で「このアイデアがONかどうか」を参照するためのフック。
 * 例:
 *   const lightThemeOn = useIdea('light-theme')
 *   return <div className={lightThemeOn ? 'light' : ''}>...</div>
 */
export function useIdea(id: string): boolean {
  return useIdeaStore((s) => s.enabledMap[id] ?? false)
}

/** 登録済みアイデアの一覧（メタ情報）をそのまま返す。パネル表示用。 */
export function getAllIdeas(): Idea[] {
  return ideaRegistry
}
