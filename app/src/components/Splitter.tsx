import { useCallback, useRef } from 'react'

interface SplitterProps {
  direction: 'vertical' | 'horizontal' // vertical = ドラッグで幅変更(縦線), horizontal = 高さ変更(横線)
  onResize: (deltaPx: number) => void
}

/**
 * ペイン境界のドラッグリサイズ用の細いバー。
 * direction="vertical": 左右にドラッグして幅を変える縦のバー
 * direction="horizontal": 上下にドラッグして高さを変える横のバー
 */
export function Splitter({ direction, onResize }: SplitterProps) {
  const dragging = useRef(false)
  const lastPos = useRef(0)

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    dragging.current = true
    lastPos.current = direction === 'vertical' ? e.clientX : e.clientY
    ;(e.target as Element).setPointerCapture(e.pointerId)
  }, [direction])

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (!dragging.current) return
    const pos = direction === 'vertical' ? e.clientX : e.clientY
    const delta = pos - lastPos.current
    lastPos.current = pos
    onResize(delta)
  }, [direction, onResize])

  const handlePointerUp = useCallback((e: React.PointerEvent) => {
    dragging.current = false
    try {
      ;(e.target as Element).releasePointerCapture(e.pointerId)
    } catch {
      /* noop */
    }
  }, [])

  return (
    <div
      className={`ss-splitter ss-splitter-${direction}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
    />
  )
}
