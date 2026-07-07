import { useState } from 'react'
import {
  mockEipTcpIp,
  mockEipLink,
  mockEipFins,
  mockEipMisc,
  type EipTcpIpSettings,
  type EipLinkSettings,
  type EipFinsSettings,
  type EipMiscToggle,
} from '../data/mockProject'

type View = 'tcpip' | 'link' | 'ftp' | 'ntp' | 'snmp' | 'fins' | 'cip'

const categories: { id: View; label: string }[] = [
  { id: 'tcpip', label: 'TCP/IP設定' },
  { id: 'link', label: 'LINK設定' },
  { id: 'ftp', label: 'FTP設定' },
  { id: 'ntp', label: 'NTP設定' },
  { id: 'snmp', label: 'SNMP設定' },
  { id: 'fins', label: 'FINS設定' },
  { id: 'cip', label: 'CIP' },
]

// SCR-N-09/N-10: 内蔵EtherNet/IPポート設定ビュー。UC-N10準拠。
// カテゴリボタン切替。TCP/IP設定とFINS設定を優先実装（gap-analysis.md実装メモ準拠）。
export function EipSettingsEditor() {
  const [view, setView] = useState<View>('tcpip')
  const [tcpIp, setTcpIp] = useState<EipTcpIpSettings>(mockEipTcpIp)
  const [link, setLink] = useState<EipLinkSettings>(mockEipLink)
  const [fins, setFins] = useState<EipFinsSettings>(mockEipFins)
  const [misc, setMisc] = useState<EipMiscToggle>(mockEipMisc)

  return (
    <div className="ss-ctrlcfg-editor">
      <div className="ss-tasksettings-nav">
        {categories.map((c) => (
          <button key={c.id} className={view === c.id ? 'active' : ''} onClick={() => setView(c.id)}>
            {c.label}
          </button>
        ))}
      </div>
      <div className="ss-tasksettings-body" style={{ overflow: 'auto' }}>
        {view === 'tcpip' && (
          <div className="ss-tasksettings-form" style={{ maxWidth: 480 }}>
            <div className="ss-form-row">
              <label>IPアドレス取得方法</label>
              <select
                className="ss-cell-input"
                value={tcpIp.ipAddressMethod}
                onChange={(e) => setTcpIp({ ...tcpIp, ipAddressMethod: e.target.value as EipTcpIpSettings['ipAddressMethod'] })}
              >
                <option value="fixed">固定IPアドレス</option>
                <option value="bootp">BOOTPサーバから取得</option>
                <option value="auto">自動生成</option>
              </select>
            </div>
            <div className="ss-form-row">
              <label>IPアドレス</label>
              <input
                className="ss-cell-input"
                value={tcpIp.ipAddress}
                disabled={tcpIp.ipAddressMethod !== 'fixed'}
                onChange={(e) => setTcpIp({ ...tcpIp, ipAddress: e.target.value })}
              />
            </div>
            <div className="ss-form-row">
              <label>サブネットマスク</label>
              <input
                className="ss-cell-input"
                value={tcpIp.subnetMask}
                disabled={tcpIp.ipAddressMethod !== 'fixed'}
                onChange={(e) => setTcpIp({ ...tcpIp, subnetMask: e.target.value })}
              />
            </div>
            <div className="ss-form-row">
              <label>デフォルトゲートウェイ</label>
              <input
                className="ss-cell-input"
                value={tcpIp.defaultGateway}
                disabled={tcpIp.ipAddressMethod !== 'fixed'}
                onChange={(e) => setTcpIp({ ...tcpIp, defaultGateway: e.target.value })}
              />
            </div>
            {tcpIp.ipAddressMethod === 'bootp' && (
              <div className="ss-output-muted">
                取得したIPアドレスはコントローラステータスウィンドウで確認できます（オンライン時のみ）。
              </div>
            )}
          </div>
        )}

        {view === 'link' && (
          <div className="ss-tasksettings-form" style={{ maxWidth: 480 }}>
            <div className="ss-form-row">
              <label>伝送速度・通信モード</label>
              <select
                className="ss-cell-input"
                value={link.speedDuplex}
                onChange={(e) => setLink({ ...link, speedDuplex: e.target.value })}
              >
                <option>自動検知</option>
                <option>100Mbps 全二重固定</option>
                <option>10Mbps 全二重固定</option>
              </select>
            </div>
            <div className="ss-form-row">
              <label>LLDPを使用する</label>
              <input type="checkbox" checked={link.useLldp} onChange={(e) => setLink({ ...link, useLldp: e.target.checked })} />
            </div>
          </div>
        )}

        {view === 'ftp' && (
          <div className="ss-tasksettings-form" style={{ maxWidth: 480 }}>
            <div className="ss-form-row">
              <label>FTPサーバを使用する</label>
              <input type="checkbox" checked={misc.ftpUse} onChange={(e) => setMisc({ ...misc, ftpUse: e.target.checked })} />
            </div>
          </div>
        )}

        {view === 'ntp' && (
          <div className="ss-tasksettings-form" style={{ maxWidth: 480 }}>
            <div className="ss-form-row">
              <label>NTP機能（自動時刻調整）を使用する</label>
              <input type="checkbox" checked={misc.ntpUse} onChange={(e) => setMisc({ ...misc, ntpUse: e.target.checked })} />
            </div>
          </div>
        )}

        {view === 'snmp' && (
          <div className="ss-tasksettings-form" style={{ maxWidth: 480 }}>
            <div className="ss-form-row">
              <label>SNMPを使用する</label>
              <input type="checkbox" checked={misc.snmpUse} onChange={(e) => setMisc({ ...misc, snmpUse: e.target.checked })} />
            </div>
            <div className="ss-form-row">
              <label>SNMPトラップ（異常検出通知）を使用する</label>
              <input type="checkbox" checked={misc.snmpTrapUse} onChange={(e) => setMisc({ ...misc, snmpTrapUse: e.target.checked })} />
            </div>
          </div>
        )}

        {view === 'fins' && (
          <div className="ss-tasksettings-form" style={{ maxWidth: 480 }}>
            <div className="ss-form-row">
              <label>FINSノードアドレス（1〜254）</label>
              <input
                className="ss-cell-input"
                type="number"
                min={1}
                max={254}
                value={fins.nodeAddress}
                onChange={(e) => setFins({ ...fins, nodeAddress: Number(e.target.value) })}
              />
            </div>
            <div className="ss-form-row">
              <label>FINS/UDPを使用する</label>
              <input type="checkbox" checked={fins.udpUse} onChange={(e) => setFins({ ...fins, udpUse: e.target.checked })} />
            </div>
            <div className="ss-form-row">
              <label>FINS/UDPポート番号</label>
              <input
                className="ss-cell-input"
                type="number"
                disabled={!fins.udpUse}
                value={fins.udpPort}
                onChange={(e) => setFins({ ...fins, udpPort: Number(e.target.value) })}
              />
            </div>
            <div className="ss-form-row">
              <label>IPアドレス⇔FINSアドレス変換方式</label>
              <select
                className="ss-cell-input"
                disabled={!fins.udpUse}
                value={fins.addressConversion}
                onChange={(e) => setFins({ ...fins, addressConversion: e.target.value as EipFinsSettings['addressConversion'] })}
              >
                <option value="自動生成方式">自動生成方式</option>
                <option value="併用方式">併用方式</option>
                <option value="IPアドレステーブル方式">IPアドレステーブル方式</option>
              </select>
            </div>
            <div className="ss-form-row">
              <label>FINS/TCPを使用する</label>
              <input type="checkbox" checked={fins.tcpUse} onChange={(e) => setFins({ ...fins, tcpUse: e.target.checked })} />
            </div>
            <div className="ss-form-row">
              <label>FINS/TCPポート番号</label>
              <input
                className="ss-cell-input"
                type="number"
                disabled={!fins.tcpUse}
                value={fins.tcpPort}
                onChange={(e) => setFins({ ...fins, tcpPort: Number(e.target.value) })}
              />
            </div>
          </div>
        )}

        {view === 'cip' && (
          <div className="ss-tasksettings-form" style={{ maxWidth: 480 }}>
            <div className="ss-form-row">
              <label>CIPメッセージサーバを使用する</label>
              <input
                type="checkbox"
                checked={misc.cipMessageUse}
                onChange={(e) => setMisc({ ...misc, cipMessageUse: e.target.checked })}
              />
            </div>
          </div>
        )}

        <div className="ss-output-muted" style={{ marginTop: 8 }}>
          ※本ビューでは「元に戻す」「やり直す」操作は使用できません。
        </div>
      </div>
    </div>
  )
}
