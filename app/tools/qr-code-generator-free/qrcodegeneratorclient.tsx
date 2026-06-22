'use client'

import { useState } from 'react'

export default function QRCodeGeneratorClient() {
  const [input, setInput] = useState('https://www.quicktoolify.com')
  const [qrType, setQrType] = useState('url')
  const [fgColor, setFgColor] = useState('#000000')
  const [bgColor, setBgColor] = useState('#ffffff')
  const [size, setSize] = useState('300')
  const [qrCode, setQrCode] = useState('')

  const generateQR = async () => {
    if (!input.trim()) {
      alert('Please enter data')
      return
    }

    try {
      // Using qr-server API (free tier)
      const encoded = encodeURIComponent(input)
      const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encoded}&color=${fgColor.replace(
        '#',
        ''
      )}&bgcolor=${bgColor.replace('#', '')}`
      setQrCode(qrUrl)
    } catch (error) {
      alert('Error generating QR code')
    }
  }

  const downloadQR = () => {
    if (!qrCode) return
    const link = document.createElement('a')
    link.href = qrCode
    link.download = `qrcode-${Date.now()}.png`
    link.click()
  }

  return (
    <div style={{ maxWidth: '800px', margin: '20px auto', padding: '20px' }}>
      <h2>QR Code Generator</h2>

      <div style={{ marginBottom: '20px' }}>
        <label>
          <strong>QR Code Type:</strong>
          <select value={qrType} onChange={(e) => setQrType(e.target.value)} style={{ marginTop: '8px', padding: '10px', width: '100%' }}>
            <option value="url">Website URL</option>
            <option value="text">Plain Text</option>
            <option value="email">Email Address</option>
            <option value="phone">Phone Number</option>
            <option value="sms">SMS Message</option>
          </select>
        </label>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label>
          <strong>Enter Data:</strong>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="e.g., https://example.com"
            style={{ marginTop: '8px', padding: '10px', width: '100%', minHeight: '80px', borderRadius: '4px', border: '1px solid #d1d5db' }}
          />
        </label>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '15px', marginBottom: '20px' }}>
        <div>
          <label>
            <strong>Foreground Color</strong>
            <input
              type="color"
              value={fgColor}
              onChange={(e) => setFgColor(e.target.value)}
              style={{ marginTop: '8px', width: '100%', height: '40px', cursor: 'pointer', borderRadius: '4px', border: '1px solid #d1d5db' }}
            />
          </label>
        </div>
        <div>
          <label>
            <strong>Background Color</strong>
            <input
              type="color"
              value={bgColor}
              onChange={(e) => setBgColor(e.target.value)}
              style={{ marginTop: '8px', width: '100%', height: '40px', cursor: 'pointer', borderRadius: '4px', border: '1px solid #d1d5db' }}
            />
          </label>
        </div>
        <div>
          <label>
            <strong>Size (px)</strong>
            <input
              type="number"
              value={size}
              onChange={(e) => setSize(e.target.value)}
              min="100"
              max="1000"
              style={{ marginTop: '8px', padding: '10px', width: '100%', borderRadius: '4px', border: '1px solid #d1d5db' }}
            />
          </label>
        </div>
      </div>

      <button
        onClick={generateQR}
        style={{
          width: '100%',
          padding: '12px',
          backgroundColor: '#0284c7',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          fontSize: '16px',
          fontWeight: 'bold',
          cursor: 'pointer',
          marginBottom: '20px',
        }}
      >
        Generate QR Code
      </button>

      {qrCode && (
        <div style={{ textAlign: 'center', marginTop: '30px' }}>
          <h3>Your QR Code</h3>
          <div style={{ backgroundColor: '#f3f4f6', padding: '20px', borderRadius: '4px', marginBottom: '20px', display: 'inline-block' }}>
            <img src={qrCode} alt="QR Code" style={{ width: '300px', height: '300px' }} />
          </div>

          <button
            onClick={downloadQR}
            style={{
              padding: '12px 24px',
              backgroundColor: '#10b981',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              fontSize: '16px',
              fontWeight: 'bold',
              cursor: 'pointer',
            }}
          >
            📥 Download QR Code
          </button>
        </div>
      )}

      <div style={{ backgroundColor: '#fef3c7', padding: '15px', borderRadius: '4px', marginTop: '20px' }}>
        <h4>💡 Pro Tips:</h4>
        <ul>
          <li>Use contrasting colors for better scanning</li>
          <li>Test QR code with multiple devices before printing</li>
          <li>Include QR codes in marketing materials for easy tracking</li>
          <li>Make background light for better readability</li>
        </ul>
      </div>
    </div>
  )
}
