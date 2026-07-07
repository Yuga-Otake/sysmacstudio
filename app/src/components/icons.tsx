// インラインSVGアイコン集。Sysmac Studio の雰囲気を軽量に再現する。
import type { CSSProperties } from 'react'

interface IconProps {
  size?: number
  style?: CSSProperties
  className?: string
}

export function ChevronIcon({ size = 10, expanded, style }: IconProps & { expanded: boolean }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 10 10"
      style={{ transform: expanded ? 'rotate(90deg)' : 'none', transition: 'transform 0.1s', flexShrink: 0, ...style }}
    >
      <path d="M2 1 L8 5 L2 9 Z" fill="#5a5a5a" />
    </svg>
  )
}

export function FolderIcon({ size = 14, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" style={{ flexShrink: 0, ...style }}>
      <path d="M1 3.5C1 2.7 1.7 2 2.5 2H6l1.5 1.5H13.5C14.3 3.5 15 4.2 15 5v7c0 .8-.7 1.5-1.5 1.5h-11C1.7 13.5 1 12.8 1 12V3.5Z" fill="#f4c542" stroke="#c9932a" strokeWidth="0.5" />
    </svg>
  )
}

export function EtherCatIcon({ size = 14, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" style={{ flexShrink: 0, ...style }}>
      <rect x="1" y="4" width="14" height="8" fill="#dfe9f5" stroke="#5a7fa8" strokeWidth="0.7" />
      <circle cx="4" cy="8" r="1.3" fill="#2f7ac2" />
      <circle cx="8" cy="8" r="1.3" fill="#2f7ac2" />
      <circle cx="12" cy="8" r="1.3" fill="#2f7ac2" />
    </svg>
  )
}

export function RackIcon({ size = 14, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" style={{ flexShrink: 0, ...style }}>
      <rect x="1" y="3" width="3.2" height="10" fill="#8fa9c2" stroke="#5a7893" strokeWidth="0.5" />
      <rect x="4.6" y="3" width="3.2" height="10" fill="#a9c48f" stroke="#748f5a" strokeWidth="0.5" />
      <rect x="8.2" y="3" width="3.2" height="10" fill="#c4a98f" stroke="#8f7a5a" strokeWidth="0.5" />
      <rect x="11.8" y="3" width="3.2" height="10" fill="#c48fa9" stroke="#8f5a74" strokeWidth="0.5" />
    </svg>
  )
}

export function ProgramIcon({ size = 14, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" style={{ flexShrink: 0, ...style }}>
      <rect x="2" y="1.5" width="12" height="13" fill="#ffffff" stroke="#4a7fc4" strokeWidth="0.8" />
      <line x1="4" y1="4.5" x2="12" y2="4.5" stroke="#4a7fc4" strokeWidth="0.8" />
      <line x1="4" y1="7" x2="12" y2="7" stroke="#4a7fc4" strokeWidth="0.8" />
      <line x1="4" y1="9.5" x2="9" y2="9.5" stroke="#4a7fc4" strokeWidth="0.8" />
      <line x1="4" y1="12" x2="10.5" y2="12" stroke="#4a7fc4" strokeWidth="0.8" />
    </svg>
  )
}

export function FunctionIcon({ size = 14, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" style={{ flexShrink: 0, ...style }}>
      <rect x="2" y="3" width="12" height="10" rx="1" fill="#e9d9f7" stroke="#8a5cc4" strokeWidth="0.8" />
      <text x="8" y="10.5" fontSize="7" textAnchor="middle" fill="#6b3fa0" fontFamily="serif">f</text>
    </svg>
  )
}

export function FunctionBlockIcon({ size = 14, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" style={{ flexShrink: 0, ...style }}>
      <rect x="2" y="3" width="12" height="10" rx="1" fill="#d9ecf7" stroke="#4a90c4" strokeWidth="0.8" />
      <text x="8" y="10.5" fontSize="6" textAnchor="middle" fill="#2a5f8a" fontFamily="sans-serif">FB</text>
    </svg>
  )
}

export function DataTypeIcon({ size = 14, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" style={{ flexShrink: 0, ...style }}>
      <rect x="2" y="2" width="5" height="5" fill="#f7d9a0" stroke="#c48f3a" strokeWidth="0.6" />
      <rect x="9" y="2" width="5" height="5" fill="#a0d9f7" stroke="#3a8fc4" strokeWidth="0.6" />
      <rect x="2" y="9" width="5" height="5" fill="#c4f7a0" stroke="#6fc43a" strokeWidth="0.6" />
      <rect x="9" y="9" width="5" height="5" fill="#f7a0c4" stroke="#c43a8f" strokeWidth="0.6" />
    </svg>
  )
}

export function GlobalVarIcon({ size = 14, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" style={{ flexShrink: 0, ...style }}>
      <rect x="1.5" y="3" width="13" height="10" fill="#ffffff" stroke="#3a3a3a" strokeWidth="0.6" />
      <line x1="1.5" y1="6" x2="14.5" y2="6" stroke="#3a3a3a" strokeWidth="0.5" />
      <line x1="6" y1="3" x2="6" y2="13" stroke="#3a3a3a" strokeWidth="0.5" />
      <line x1="10" y1="3" x2="10" y2="13" stroke="#3a3a3a" strokeWidth="0.5" />
    </svg>
  )
}

export function AxisIcon({ size = 14, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" style={{ flexShrink: 0, ...style }}>
      <circle cx="8" cy="8" r="6" fill="#fff3d6" stroke="#c99a2e" strokeWidth="0.8" />
      <line x1="8" y1="8" x2="8" y2="3" stroke="#c99a2e" strokeWidth="1" />
      <line x1="8" y1="8" x2="11.5" y2="10" stroke="#c99a2e" strokeWidth="1" />
    </svg>
  )
}

export function CamIcon({ size = 14, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" style={{ flexShrink: 0, ...style }}>
      <path d="M2 12 C4 4, 6 4, 8 8 S12 12, 14 4" fill="none" stroke="#c4527a" strokeWidth="1.2" />
    </svg>
  )
}

export function TaskIcon({ size = 14, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" style={{ flexShrink: 0, ...style }}>
      <circle cx="8" cy="8" r="6.5" fill="#eaf7e0" stroke="#5a9a3a" strokeWidth="0.8" />
      <path d="M8 4 L8 8 L11 9.5" stroke="#5a9a3a" strokeWidth="1" fill="none" />
    </svg>
  )
}

export function GenericItemIcon({ size = 14, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" style={{ flexShrink: 0, ...style }}>
      <rect x="3" y="3" width="10" height="10" rx="1.5" fill="#e6e6e6" stroke="#9a9a9a" strokeWidth="0.7" />
    </svg>
  )
}

export function SlaveIcon({ size = 14, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" style={{ flexShrink: 0, ...style }}>
      <rect x="2" y="5" width="12" height="6" fill="#e6f0d9" stroke="#7a9a4a" strokeWidth="0.7" />
      <circle cx="5" cy="8" r="1" fill="#4a7a2a" />
      <circle cx="8" cy="8" r="1" fill="#4a7a2a" />
      <circle cx="11" cy="8" r="1" fill="#4a7a2a" />
    </svg>
  )
}

export function ErrorBadge({ size = 8, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 8 8" style={{ flexShrink: 0, ...style }}>
      <circle cx="4" cy="4" r="4" fill="var(--ss-error)" />
      <text x="4" y="6" fontSize="6" textAnchor="middle" fill="#fff">!</text>
    </svg>
  )
}

export function ColorDot({ color, size = 7 }: { color: string; size?: number }) {
  return (
    <span
      style={{
        display: 'inline-block',
        width: size,
        height: size,
        borderRadius: '50%',
        background: color,
        marginRight: 3,
        flexShrink: 0,
      }}
    />
  )
}

export function iconForKind(kind: string) {
  switch (kind) {
    case 'folder':
      return FolderIcon
    case 'ethercat':
      return EtherCatIcon
    case 'rack':
      return RackIcon
    case 'program':
      return ProgramIcon
    case 'function':
      return FunctionIcon
    case 'functionblock':
      return FunctionBlockIcon
    case 'datatype':
      return DataTypeIcon
    case 'globalvars':
      return GlobalVarIcon
    case 'axis':
    case 'motionSettings':
      return AxisIcon
    case 'camdata':
      return CamIcon
    case 'task':
    case 'taskSettings':
      return TaskIcon
    case 'slave':
      return SlaveIcon
    case 'datatrace':
      return CamIcon
    case 'opcua':
      return EtherCatIcon
    default:
      return GenericItemIcon
  }
}
