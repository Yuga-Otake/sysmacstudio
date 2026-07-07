import { useMemo, useState } from 'react'
import { mockStPrograms } from '../data/mockProject'

const KEYWORDS = [
  'IF', 'THEN', 'ELSIF', 'ELSE', 'END_IF', 'CASE', 'OF', 'END_CASE',
  'FOR', 'TO', 'BY', 'DO', 'END_FOR', 'WHILE', 'END_WHILE', 'REPEAT',
  'UNTIL', 'END_REPEAT', 'RETURN', 'EXIT', 'AND', 'OR', 'NOT', 'XOR',
  'TRUE', 'FALSE', 'VAR', 'END_VAR', 'FUNCTION', 'END_FUNCTION',
  'FUNCTION_BLOCK', 'END_FUNCTION_BLOCK',
]
const KEYWORD_RE = new RegExp(`\\b(${KEYWORDS.join('|')})\\b`, 'g')
const NUMBER_RE = /\b(\d+(\.\d+)?)\b/g
const LITERAL_RE = /\b([A-Z]+#[0-9A-Fa-f_]+)\b/g

function highlightLine(line: string): { text: string; cls: string }[] {
  // コメント行 (//...) は丸ごとコメント色
  const trimmed = line.trimStart()
  if (trimmed.startsWith('//')) {
    return [{ text: line, cls: 'tok-comment' }]
  }
  if (trimmed.startsWith('(*')) {
    return [{ text: line, cls: 'tok-comment' }]
  }

  const tokens: { text: string; cls: string }[] = []
  let rest = line
  let cursor = 0
  const combined = new RegExp(
    `(${LITERAL_RE.source})|(${KEYWORD_RE.source})|(${NUMBER_RE.source})`,
    'g',
  )
  let match: RegExpExecArray | null
  combined.lastIndex = 0
  while ((match = combined.exec(line)) !== null) {
    if (match.index > cursor) {
      tokens.push({ text: line.slice(cursor, match.index), cls: '' })
    }
    let cls = 'tok-number'
    if (match[1]) cls = 'tok-literal'
    else if (match[2]) cls = 'tok-keyword'
    tokens.push({ text: match[0], cls })
    cursor = match.index + match[0].length
  }
  if (cursor < line.length) tokens.push({ text: line.slice(cursor), cls: '' })
  void rest
  return tokens.length > 0 ? tokens : [{ text: line, cls: '' }]
}

export function StEditor({ nodeId, label }: { nodeId: string; label: string }) {
  const initialLines = mockStPrograms[nodeId] ?? [
    '(* STプログラムデータがありません *)',
  ]
  const [lines, setLines] = useState<string[]>(initialLines)
  const [activeLine, setActiveLine] = useState<number | null>(null)
  const text = useMemo(() => lines.join('\n'), [lines])

  return (
    <div className="ss-st-editor">
      <div className="ss-st-body">
        <div className="ss-st-gutter">
          {lines.map((_, i) => (
            <div
              key={i}
              className={`ss-st-lineno ${activeLine === i ? 'active' : ''}`}
              onClick={() => setActiveLine(i)}
            >
              {i + 1}
            </div>
          ))}
        </div>
        <div className="ss-st-editarea-wrap">
          <textarea
            className="ss-st-textarea"
            spellCheck={false}
            value={text}
            onChange={(e) => setLines(e.target.value.split('\n'))}
            onScroll={(e) => {
              const overlay = e.currentTarget.nextElementSibling as HTMLElement | null
              if (overlay) overlay.scrollTop = e.currentTarget.scrollTop
            }}
            onSelect={(e) => {
              const value = e.currentTarget.value
              const pos = e.currentTarget.selectionStart
              const lineIdx = value.slice(0, pos).split('\n').length - 1
              setActiveLine(lineIdx)
            }}
          />
          <div className="ss-st-highlight-overlay" aria-hidden>
            {lines.map((line, i) => (
              <div className="ss-st-hl-line" key={i}>
                {highlightLine(line).map((tok, j) => (
                  <span key={j} className={tok.cls}>
                    {tok.text}
                  </span>
                ))}
                {line.length === 0 && ' '}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="ss-editor-statusline">
        対象: {label} ／ 行数: {lines.length}
      </div>
    </div>
  )
}
