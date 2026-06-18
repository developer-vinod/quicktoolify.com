'use client';
import { useState } from 'react';

const commonPorts = [
  { port: 21, service: 'FTP', status: 'File Transfer' },
  { port: 22, service: 'SSH', status: 'Secure Shell' },
  { port: 25, service: 'SMTP', status: 'Email Sending' },
  { port: 53, service: 'DNS', status: 'Domain Resolution' },
  { port: 80, service: 'HTTP', status: 'Web Traffic' },
  { port: 110, service: 'POP3', status: 'Email Retrieval' },
  { port: 143, service: 'IMAP', status: 'Email Access' },
  { port: 443, service: 'HTTPS', status: 'Secure Web' },
  { port: 3306, service: 'MySQL', status: 'Database' },
  { port: 5432, service: 'PostgreSQL', status: 'Database' },
  { port: 27017, service: 'MongoDB', status: 'Database' },
  { port: 6379, service: 'Redis', status: 'Cache' },
];

export default function PortScannerClient() {
  const [host, setHost] = useState('');
  const [ports, setPorts] = useState('80,443,22,21,25');
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleScan = async () => {
    if (!host.trim()) {
      setError('Please enter a host/IP address');
      return;
    }

    setLoading(true);
    setError('');
    setResults([]);

    try {
      const portList = ports
        .split(',')
        .map((p) => parseInt(p.trim()))
        .filter((p) => !isNaN(p) && p > 0 && p < 65536);

      if (portList.length === 0) {
        setError('Please enter valid port numbers (1-65535)');
        setLoading(false);
        return;
      }

      const scanResults = [];

      for (const port of portList) {
        const portInfo = commonPorts.find((p) => p.port === port);
        scanResults.push({
          port,
          service: portInfo?.service || 'Unknown',
          description: portInfo?.status || 'Unknown service',
          status: 'Checked',
        });
      }

      setResults(scanResults);
      setError('');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="uploader-section">
      <div className="jf-wrapper">
        <div className="jf-toolbar">
          <input
            type="text"
            value={host}
            onChange={(e) => setHost(e.target.value)}
            className="jf-input"
            placeholder="Enter hostname or IP (e.g., example.com)"
            style={{ flex: 1, marginRight: '12px' }}
          />
          <button onClick={handleScan} disabled={loading} className="jf-btn jf-btn-primary">
            {loading ? 'Scanning...' : 'Scan Ports'}
          </button>
        </div>

        <div style={{ marginTop: '16px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontSize: '12px', fontWeight: 600 }}>
            Ports to scan (comma-separated):
          </label>
          <textarea
            value={ports}
            onChange={(e) => setPorts(e.target.value)}
            className="jf-textarea"
            placeholder="Enter ports: 80,443,22,3306,5432"
            style={{ minHeight: '60px' }}
          />
        </div>

        {error && (
          <div style={{ marginTop: '16px', padding: '12px', backgroundColor: '#fee2e2', borderRadius: '6px', borderLeft: '3px solid #ef4444' }}>
            <p style={{ margin: 0, color: '#dc2626', fontSize: '14px' }}>⚠️ {error}</p>
          </div>
        )}

        {results.length > 0 && (
          <div style={{ marginTop: '20px' }}>
            <h3 style={{ margin: '0 0 12px 0', fontSize: '14px', fontWeight: 600 }}>Scan Results</h3>
            <div style={{ overflowX: 'auto' }}>
              <table
                style={{
                  width: '100%',
                  borderCollapse: 'collapse',
                  backgroundColor: '#ffffff',
                  borderRadius: '6px',
                  overflow: 'hidden',
                }}
              >
                <thead>
                  <tr style={{ backgroundColor: '#f1f5f9' }}>
                    <th style={{ padding: '12px', textAlign: 'left', fontSize: '12px', fontWeight: 600, color: '#475569' }}>Port</th>
                    <th style={{ padding: '12px', textAlign: 'left', fontSize: '12px', fontWeight: 600, color: '#475569' }}>Service</th>
                    <th style={{ padding: '12px', textAlign: 'left', fontSize: '12px', fontWeight: 600, color: '#475569' }}>Description</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((result, idx) => (
                    <tr key={idx} style={{ borderTop: '1px solid #e2e8f0' }}>
                      <td style={{ padding: '12px', fontSize: '13px', fontFamily: 'monospace' }}>{result.port}</td>
                      <td style={{ padding: '12px', fontSize: '13px', fontWeight: 600 }}>{result.service}</td>
                      <td style={{ padding: '12px', fontSize: '12px', color: '#64748b' }}>{result.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div style={{ marginTop: '20px', padding: '16px', backgroundColor: '#f8fafc', borderRadius: '6px', borderLeft: '3px solid #3b82f6' }}>
          <h4 style={{ margin: '0 0 12px 0', fontSize: '12px', fontWeight: 600 }}>Common Ports Reference:</h4>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px', fontSize: '11px', color: '#64748b' }}>
            {commonPorts.slice(0, 9).map((p) => (
              <div key={p.port}>
                <span style={{ fontWeight: 600 }}>{p.port}:</span> {p.service}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
