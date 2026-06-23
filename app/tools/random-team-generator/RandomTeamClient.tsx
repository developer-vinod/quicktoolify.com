'use client'

import { useState } from 'react'

const TEAM_COLORS = ['bg-blue-100 border-blue-300','bg-green-100 border-green-300','bg-purple-100 border-purple-300','bg-orange-100 border-orange-300','bg-pink-100 border-pink-300','bg-yellow-100 border-yellow-300','bg-teal-100 border-teal-300','bg-red-100 border-red-300']

function splitIntoTeams(names: string[], teamCount: number): string[][] {
  const shuffled = [...names].sort(() => Math.random() - 0.5)
  const teams: string[][] = Array.from({ length: teamCount }, () => [])
  shuffled.forEach((name, i) => teams[i % teamCount].push(name))
  return teams
}

export default function RandomTeamClient() {
  const [input, setInput] = useState('Alice\nBob\nCharlie\nDiana\nEthan\nFiona\nGeorge\nHannah\nIvan\nJulia\nKarl\nLaura')
  const [mode, setMode] = useState<'teams' | 'size'>('teams')
  const [teamCount, setTeamCount] = useState(3)
  const [teamSize, setTeamSize] = useState(4)
  const [teams, setTeams] = useState<string[][]>([])
  const [teamNames, setTeamNames] = useState<string[]>([])
  const [editingIdx, setEditingIdx] = useState<number | null>(null)
  const [copied, setCopied] = useState(false)

  const names = input.split(/[\n,]/).map(n => n.trim()).filter(Boolean)

  const generate = () => {
    const count = mode === 'teams' ? teamCount : Math.ceil(names.length / teamSize)
    const result = splitIntoTeams(names, Math.max(1, count))
    setTeams(result)
    setTeamNames(result.map((_, i) => `Team ${i + 1}`))
  }

  const copyAll = () => {
    const text = teams.map((t, i) => `${teamNames[i]}:\n${t.join(', ')}`).join('\n\n')
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="my-6 space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left: input */}
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Participants <span className="text-gray-400">({names.length} people)</span>
            </label>
            <textarea value={input} onChange={e => setInput(e.target.value)} rows={10}
              placeholder="Enter names, one per line..."
              className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-400 resize-none" />
          </div>

          {/* Mode */}
          <div className="flex gap-2 bg-gray-100 p-1 rounded-xl w-fit">
            {(['teams', 'size'] as const).map(m => (
              <button key={m} onClick={() => setMode(m)}
                className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${mode === m ? 'bg-white shadow text-green-700' : 'text-gray-600'}`}>
                {m === 'teams' ? 'By team count' : 'By team size'}
              </button>
            ))}
          </div>

          {mode === 'teams' ? (
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Number of teams: {teamCount}</label>
              <input type="range" min={2} max={Math.max(2, names.length)} value={teamCount}
                onChange={e => setTeamCount(Number(e.target.value))} className="w-full accent-green-600" />
            </div>
          ) : (
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">People per team: {teamSize}</label>
              <input type="range" min={2} max={Math.max(2, names.length)} value={teamSize}
                onChange={e => setTeamSize(Number(e.target.value))} className="w-full accent-green-600" />
            </div>
          )}

          <div className="flex gap-2">
            <button onClick={generate}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold transition-colors">
              🎲 Generate Teams
            </button>
            {teams.length > 0 && (
              <button onClick={generate} className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-3 rounded-xl transition-colors" title="Shuffle Again">
                🔀
              </button>
            )}
          </div>
        </div>

        {/* Right: teams */}
        <div>
          {teams.length > 0 ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-gray-700">{teams.length} teams</p>
                <button onClick={copyAll} className="text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-1.5 rounded-lg transition-colors">
                  {copied ? '✓ Copied' : 'Copy All'}
                </button>
              </div>
              <div className="space-y-3 max-h-[480px] overflow-y-auto pr-1">
                {teams.map((team, i) => (
                  <div key={i} className={`border rounded-xl p-4 ${TEAM_COLORS[i % TEAM_COLORS.length]}`}>
                    <div className="flex items-center justify-between mb-2">
                      {editingIdx === i ? (
                        <input autoFocus value={teamNames[i]}
                          onChange={e => setTeamNames(prev => { const n = [...prev]; n[i] = e.target.value; return n })}
                          onBlur={() => setEditingIdx(null)}
                          onKeyDown={e => e.key === 'Enter' && setEditingIdx(null)}
                          className="text-sm font-bold bg-transparent border-b border-current outline-none w-32" />
                      ) : (
                        <button onClick={() => setEditingIdx(i)} className="text-sm font-bold text-gray-800 hover:underline">
                          {teamNames[i]} ✏️
                        </button>
                      )}
                      <span className="text-xs text-gray-500">{team.length} people</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {team.map((name, j) => (
                        <span key={j} className="text-sm bg-white/70 rounded-lg px-2 py-1 font-medium text-gray-800">
                          {name}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-full min-h-[200px] bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
              <p className="text-gray-400 text-sm">Teams will appear here</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
