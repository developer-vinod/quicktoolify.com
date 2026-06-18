'use client'

import { useState } from 'react'

const firstNames = {
  male: ['James', 'John', 'Robert', 'Michael', 'William', 'David', 'Richard', 'Joseph', 'Charles', 'Christopher', 'Daniel', 'Matthew', 'Anthony', 'Mark', 'Donald', 'Steven', 'Paul', 'Andrew', 'Joshua', 'Kenneth'],
  female: ['Mary', 'Patricia', 'Jennifer', 'Linda', 'Barbara', 'Elizabeth', 'Susan', 'Jessica', 'Sarah', 'Karen', 'Nancy', 'Lisa', 'Betty', 'Margaret', 'Sandra', 'Ashley', 'Kimberly', 'Emily', 'Donna', 'Michelle'],
}

const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin']

export default function RandomNameGeneratorClient() {
  const [nameType, setNameType] = useState('male')
  const [quantity, setQuantity] = useState('5')
  const [generatedNames, setGeneratedNames] = useState<string[]>([])

  const generateNames = () => {
    const count = parseInt(quantity) || 5
    const names: string[] = []

    for (let i = 0; i < count; i++) {
      if (nameType === 'business') {
        const adj = ['Ultimate', 'Prime', 'Elite', 'Super', 'Pro', 'Smart', 'Digital', 'Tech', 'Swift', 'Bright']
        const noun = ['Solutions', 'Systems', 'Tech', 'Hub', 'Labs', 'Works', 'Pro', 'Ventures', 'Dynamics', 'Group']
        const adjIdx = Math.floor(Math.random() * adj.length)
        const nounIdx = Math.floor(Math.random() * noun.length)
        names.push(`${adj[adjIdx]}${noun[nounIdx]}`)
      } else {
        const gender = nameType === 'male' ? 'male' : nameType === 'female' ? 'female' : Math.random() > 0.5 ? 'male' : 'female'
        const first = firstNames[gender as keyof typeof firstNames][Math.floor(Math.random() * 20)]
        const last = lastNames[Math.floor(Math.random() * lastNames.length)]
        names.push(`${first} ${last}`)
      }
    }

    setGeneratedNames(names)
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedNames.join('\n'))
    alert('Names copied to clipboard!')
  }

  return (
    <div style={{ maxWidth: '600px', margin: '20px auto', padding: '20px' }}>
      <h2>Random Name Generator</h2>

      <div style={{ marginBottom: '20px' }}>
        <label>
          <strong>Name Type:</strong>
          <select value={nameType} onChange={(e) => setNameType(e.target.value)} style={{ marginTop: '8px', padding: '10px', width: '100%' }}>
            <option value="male">Male Names</option>
            <option value="female">Female Names</option>
            <option value="both">Both Genders</option>
            <option value="business">Business Names</option>
          </select>
        </label>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label>
          <strong>How many names?</strong>
          <input
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            min="1"
            max="100"
            style={{ marginTop: '8px', padding: '10px', width: '100%', borderRadius: '4px', border: '1px solid #d1d5db' }}
          />
        </label>
      </div>

      <button
        onClick={generateNames}
        style={{
          width: '100%',
          padding: '12px',
          backgroundColor: '#a855f7',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          fontSize: '16px',
          fontWeight: 'bold',
          cursor: 'pointer',
          marginBottom: '20px',
        }}
      >
        Generate Names
      </button>

      {generatedNames.length > 0 && (
        <div>
          <div style={{ backgroundColor: '#f3f4f6', padding: '20px', borderRadius: '4px', marginBottom: '20px' }}>
            <h3>Generated Names ({generatedNames.length})</h3>
            {generatedNames.map((name, idx) => (
              <div key={idx} style={{ padding: '10px', backgroundColor: 'white', marginBottom: '8px', borderRadius: '4px', borderLeft: '4px solid #a855f7' }}>
                {idx + 1}. {name}
              </div>
            ))}
          </div>

          <button
            onClick={copyToClipboard}
            style={{
              width: '100%',
              padding: '12px',
              backgroundColor: '#10b981',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              fontSize: '16px',
              fontWeight: 'bold',
              cursor: 'pointer',
            }}
          >
            📋 Copy All Names
          </button>
        </div>
      )}

      <div style={{ backgroundColor: '#e9d5ff', padding: '15px', borderRadius: '4px', marginTop: '20px' }}>
        <h4>Use Cases:</h4>
        <ul>
          <li>✍️ Character names for fiction/games</li>
          <li>🏢 Business and project names</li>
          <li>👥 Testing and dummy data</li>
          <li>🎭 Role-playing games</li>
          <li>📝 Brainstorming inspiration</li>
        </ul>
      </div>
    </div>
  )
}
