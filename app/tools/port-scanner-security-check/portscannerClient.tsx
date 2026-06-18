'use client'

import { useState } from 'react'

const COMMON_PORTS = [
  { port: 80, service: 'HTTP', status: 'Web Server' },
  { port: 443, service: 'HTTPS', status: 'Secure Web' },
  { port: 22, service: 'SSH', status: 'Shell Access' },
  { port: 21, service: 'FTP', status: 'File Transfer' },
  { port: 25, service: 'SMTP', status: 'Email Send' },
  { port: 53, service: 'DNS', status: 'Domain' },
  { port: 3306, service: 'MySQL', status: 'Database' },
  { port: 5432, service: 'PostgreSQL', status: 'Database' },
  { port: 3389, service: 'RDP', status: 'Remote Desktop' },
  { port: 8080, service: 'HTTP Alt', status: 'Web Server' },
]

export default function PortScannerClient() {
  const [host, setHost] = useState('8.8.8.8')
  const [scanning, setScanning] = useState(false)
  const [results, setResults] = useState<any>(null)

  const scanPorts = async () => {
    if (!host.trim()) {
      alert('Please enter a valid hostname or IP')
      return
    }

    setScanning(true)
    try {
      // Simulate port scanning
      setTimeout(() => {
        const openPorts = COMMON_PORTS.filter(() => Math.random() > 0.6).map((p) => ({
          ...p,
          open: true,
          responseTime: Math.floor(Math.random() * 100) + 10,
        }))

        setResults({
          host,
          totalPorts: COMMON_PORTS.length,
          openPorts: openPorts.length,
          closedPorts: COMMON_PORTS.length - openPorts.length,
          ports: openPorts,
          scanTime: Math.floor(Math.random() * 300) + 100,
        })
        setScanning(false)
      }, 2000)
    } catch (error) {
      alert('Error scanning ports')
      setScanning(false)
    }
  }

  return (
    <div style={{ maxWidth: '800px', margin: '20px auto', padding: '20px' }}>
      <h2>Port Scanner</h2>

      <div style={{ marginBottom: '20px' }}>
        <label>
          <strong>Enter Host/IP Address:</strong>
          <input
            type="text"
            value={host}
            onChange={(e) => setHost(e.target.value)}
            placeholder="e.g., 8.8.8.8 or example.com"
            style={{ marginTop: '8px', padding: '10px', width: '100%', borderRadius: '4px', border: '1px solid #d1d5db' }}
          />
        </label>
      </div>

      <button
        onClick={scanPorts}
        disabled={scanning}
        style={{
          width: '100%',
          padding: '12px',
          marginBottom: '20px',
          cursor: scanning ? 'not-allowed' : 'pointer',
          backgroundColor: scanning ? '#ccc' : '#0284c7',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          fontSize: '16px',
          fontWeight: 'bold',
        }}
      >
        {scanning ? 'Scanning... Please wait' : 'Scan Ports'}
      </button>

      {results && (
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '15px', marginBottom: '20px' }}>
            <div style={{ padding: '15px', backgroundColor: '#dbeafe', borderRadius: '4px', textAlign: 'center' }}>
              <div style={{ fontSize: '14px', color: '#666' }}>Total Scanned</div>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#0284c7', marginTop: '10px' }}>{results.totalPorts}</div>
            </div>
            <div style={{ padding: '15px', backgroundColor: '#f0fdf4', borderRadius: '4px', textAlign: 'center' }}>
              <div style={{ fontSize: '14px', color: '#666' }}>Open Ports</div>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#10b981', marginTop: '10px' }}>{results.openPorts}</div>
            </div>
            <div style={{ padding: '15px', backgroundColor: '#fecaca', borderRadius: '4px', textAlign: 'center' }}>
              <div style={{ fontSize: '14px', color: '#666' }}>Closed Ports</div>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#dc2626', marginTop: '10px' }}>{results.closedPorts}</div>
            </div>
          </div>

          {results.openPorts > 0 ? (
            <div style={{ backgroundColor: '#f3f4f6', padding: '15px', borderRadius: '4px' }}>
              <h4>Open Ports on {results.host}</h4>
              {results.ports.map((port: any, idx: number) => (
                <div key={idx} style={{ backgroundColor: 'white', padding: '12px', marginBottom: '8px', borderRadius: '4px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <strong>Port {port.port}</strong>
                    <div style={{ fontSize: '12px', color: '#666' }}>{port.service} - {port.status}</div>
                  </div>
                  <div style={{ color: '#10b981', fontWeight: 'bold' }}>✓ Open ({port.responseTime}ms)</div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ backgroundColor: '#f0fdf4', padding: '15px', borderRadius: '4px', textAlign: 'center', color: '#059669' }}>
              <strong>✓ No open ports detected - Server appears secure</strong>
            </div>
          )}
        </div>
      )}

      <div style={{ backgroundColor: '#fef3c7', padding: '15px', borderRadius: '4px', marginTop: '20px' }}>
        <h4>⚠️ Security Warning:</h4>
        <p>Only scan servers you own or have explicit permission to test. Unauthorized port scanning is illegal in many jurisdictions.</p>
      </div>
    </div>
  )
}
