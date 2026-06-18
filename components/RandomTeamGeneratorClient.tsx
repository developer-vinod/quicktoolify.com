'use client';

import { useState } from 'react';

const NAMES = ['Alex', 'Jordan', 'Casey', 'Morgan', 'Taylor', 'Riley', 'Avery', 'Quinn', 'Blake', 'Drew', 'Jamie', 'Charlie', 'Dakota', 'Skylar', 'River', 'Phoenix', 'Sam', 'Casey', 'Kelly', 'Morgan', 'Casey', 'Drew', 'Andy', 'Chris', 'Adrian', 'Cameron', 'Devon', 'Emerson', 'Finley', 'Gray', 'Harper', 'Indigo', 'Jules', 'Kai', 'Logan', 'Mason', 'Noah', 'Oliver', 'Parker', 'Quinn', 'Riley', 'Sam', 'Taylor', 'Vaughn', 'Wyatt'];

export default function RandomTeamGeneratorClient() {
  const [teamSize, setTeamSize] = useState(5);
  const [teams, setTeams] = useState<string[][]>([]);
  const [numTeams, setNumTeams] = useState(2);

  const generateTeams = () => {
    if (teamSize * numTeams > NAMES.length) {
      alert('Not enough names available!');
      return;
    }

    const shuffled = NAMES.sort(() => Math.random() - 0.5);
    const generatedTeams: string[][] = [];

    for (let i = 0; i < numTeams; i++) {
      const team = shuffled.slice(i * teamSize, (i + 1) * teamSize);
      generatedTeams.push(team);
    }

    setTeams(generatedTeams);
  };

  const copyTeams = () => {
    const text = teams.map((team, index) => `Team ${index + 1}: ${team.join(', ')}`).join('\n');
    navigator.clipboard.writeText(text);
    alert('Teams copied to clipboard!');
  };

  return (
    <div style={{ padding: '20px', maxWidth: '700px', margin: '0 auto' }}>
      <div style={{ marginBottom: '15px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
          Team Size:
        </label>
        <input
          type="number"
          value={teamSize}
          onChange={(e) => setTeamSize(Math.max(1, parseInt(e.target.value) || 1))}
          min="1"
          max="10"
          style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
        />
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
          Number of Teams:
        </label>
        <input
          type="number"
          value={numTeams}
          onChange={(e) => setNumTeams(Math.max(1, parseInt(e.target.value) || 1))}
          min="1"
          max="10"
          style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
        />
      </div>

      <button
        onClick={generateTeams}
        style={{
          width: '100%',
          padding: '10px',
          backgroundColor: '#6b21a8',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          fontSize: '16px',
          fontWeight: 'bold',
          marginBottom: '20px',
        }}
      >
        Generate Teams
      </button>

      {teams.length > 0 && (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginBottom: '20px' }}>
            {teams.map((team, index) => (
              <div
                key={index}
                style={{
                  backgroundColor: '#f5f5f5',
                  padding: '15px',
                  borderRadius: '8px',
                  border: '2px solid #6b21a8',
                }}
              >
                <h3 style={{ margin: '0 0 10px 0', color: '#6b21a8' }}>Team {index + 1}</h3>
                <ul style={{ margin: 0, paddingLeft: '20px' }}>
                  {team.map((member, i) => (
                    <li key={i} style={{ marginBottom: '5px' }}>
                      {member}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <button
            onClick={copyTeams}
            style={{
              width: '100%',
              padding: '10px',
              backgroundColor: '#16a34a',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '16px',
            }}
          >
            Copy Teams
          </button>
        </>
      )}
    </div>
  );
}
