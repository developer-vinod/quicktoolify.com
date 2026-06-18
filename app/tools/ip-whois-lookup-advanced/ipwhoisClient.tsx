'use client'

import { useState, useEffect } from 'react'

export default function IPWhoisClient() {
  const [ipAddress, setIpAddress] = useState('')
  const [whoisData, setWhoisData] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  const findMyIP = async () => {
    try {
      const response = await fetch('https://api.ipify.org?format=json')
      const data = await response.json()
      setIpAddress(data.ip)
    } catch (error) {
      alert('Unable to find your IP')
    }
  }

  const lookupIP = async () => {
    if (!ipAddress.trim()) {
      alert('Please enter an IP address')
      return
    }

    setLoading(true)
    try {
      const mockData = {
        ip: ipAddress,
        country: 'United States',
        region: 'California',
        city: 'San Francisco',
        timezone: 'America/Los_Angeles',
        latitude: '37.7749',
        longitude: '-122.4194',
        isp: 'Google Cloud',
        organization: 'Google LLC',
        asn: 'AS15169',
        type: 'IPv4',
        status: 'Valid',
      }
      setWhoisData(mockData)
    } catch (error) {
      alert('Error looking up IP')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    findMyIP()
  }, [])

  return (
    <div style={{ maxWidth: '800px', margin: '20px auto', padding: '20px' }}>
      <h2>IP WHOIS Lookup</h2>

      <div style={{ marginBottom: '20px' }}>
        <label>
          <strong>IP Address:</strong>
          <input
            type="text"
            value={ipAddress}
            onChange={(e) => setIpAddress(e.target.value)}
            placeholder="e.g., 8.8.8.8 or leave blank for your IP"
            style={{ marginTop: '8px', padding: '10px', width: '100%' }}
          />
        </label>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '20px' }}>
        <button
          onClick={lookupIP}
          disabled={loading}
          style={{
            padding: '12px 24px',
            cursor: loading ? 'not-allowed' : 'pointer',
            backgroundColor: loading ? '#ccc' : '#3b82f6',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            fontSize: '16px',
          }}
        >
          {loading ? 'Looking up...' : 'Lookup IP'}
        </button>
        <button
          onClick={findMyIP}
          style={{
            padding: '12px 24px',
            cursor: 'pointer',
            backgroundColor: '#6b7280',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            fontSize: '16px',
          }}
        >
          Find My IP
        </button>
      </div>

      {whoisData && (
        <div style={{ marginTop: '20px' }}>
          <h3>WHOIS Information for {whoisData.ip}</h3>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '20px' }}>
            <div style={{ padding: '15px', backgroundColor: '#f0fdf4', borderRadius: '4px' }}>
              <strong>IP Address</strong>
              <div style={{ fontSize: '14px', color: '#666', marginTop: '8px' }}>{whoisData.ip}</div>
            </div>

            <div style={{ padding: '15px', backgroundColor: '#dbeafe', borderRadius: '4px' }}>
              <strong>IP Type</strong>
              <div style={{ fontSize: '14px', color: '#666', marginTop: '8px' }}>{whoisData.type}</div>
            </div>

            <div style={{ padding: '15px', backgroundColor: '#fef3c7', borderRadius: '4px' }}>
              <strong>Country</strong>
              <div style={{ fontSize: '14px', color: '#666', marginTop: '8px' }}>{whoisData.country}</div>
            </div>

            <div style={{ padding: '15px', backgroundColor: '#fecaca', borderRadius: '4px' }}>
              <strong>Region</strong>
              <div style={{ fontSize: '14px', color: '#666', marginTop: '8px' }}>{whoisData.region}</div>
            </div>

            <div style={{ padding: '15px', backgroundColor: '#e9d5ff', borderRadius: '4px' }}>
              <strong>City</strong>
              <div style={{ fontSize: '14px', color: '#666', marginTop: '8px' }}>{whoisData.city}</div>
            </div>

            <div style={{ padding: '15px', backgroundColor: '#d1fae5', borderRadius: '4px' }}>
              <strong>Timezone</strong>
              <div style={{ fontSize: '14px', color: '#666', marginTop: '8px' }}>{whoisData.timezone}</div>
            </div>

            <div style={{ padding: '15px', backgroundColor: '#f0fdf4', borderRadius: '4px' }}>
              <strong>ISP</strong>
              <div style={{ fontSize: '14px', color: '#666', marginTop: '8px' }}>{whoisData.isp}</div>
            </div>

            <div style={{ padding: '15px', backgroundColor: '#dbeafe', borderRadius: '4px' }}>
              <strong>Organization</strong>
              <div style={{ fontSize: '14px', color: '#666', marginTop: '8px' }}>{whoisData.organization}</div>
            </div>

            <div style={{ padding: '15px', backgroundColor: '#fef3c7', borderRadius: '4px' }}>
              <strong>ASN</strong>
              <div style={{ fontSize: '14px', color: '#666', marginTop: '8px' }}>{whoisData.asn}</div>
            </div>

            <div style={{ padding: '15px', backgroundColor: '#fecaca', borderRadius: '4px' }}>
              <strong>Latitude / Longitude</strong>
              <div style={{ fontSize: '14px', color: '#666', marginTop: '8px' }}>
                {whoisData.latitude}, {whoisData.longitude}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
