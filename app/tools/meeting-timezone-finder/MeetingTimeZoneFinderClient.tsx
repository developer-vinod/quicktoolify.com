'use client';

import { useState } from 'react';

interface Participant {
  id: string;
  name: string;
  timezone: string;
}

interface MeetingSuggestion {
  time: string;
  suitability: string;
  reason: string;
  utcTime: string;
}

interface AIResponse {
  suggestions: MeetingSuggestion[];
  analysis: string;
  success: boolean;
}

const TIMEZONES = [
  'UTC',
  'EST', 'CST', 'MST', 'PST',
  'GMT', 'BST', 'CET', 'CEST',
  'IST', 'PKT', 'BDT',
  'JST', 'JST', 'AEST', 'ACST', 'AWST',
  'NZST', 'NZDT',
  'SGT', 'HKT', 'PHT',
  'IDT', 'GST', 'EAT',
  'CAT', 'WAT', 'SAST',
  'ART', 'BRT', 'CLST',
  'NZDT',
];

export default function MeetingTimeZoneFinderClient() {
  const [participants, setParticipants] = useState<Participant[]>([
    { id: '1', name: 'Person 1', timezone: 'EST' },
    { id: '2', name: 'Person 2', timezone: 'GMT' },
    { id: '3', name: 'Person 3', timezone: 'IST' },
  ]);

  const [suggestions, setSuggestions] = useState<MeetingSuggestion[]>([]);
  const [analysis, setAnalysis] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState('');

  const addParticipant = () => {
    const newId = String(Math.max(...participants.map((p) => parseInt(p.id)), 0) + 1);
    setParticipants([...participants, { id: newId, name: `Person ${newId}`, timezone: 'UTC' }]);
  };

  const removeParticipant = (id: string) => {
    if (participants.length > 1) {
      setParticipants(participants.filter((p) => p.id !== id));
    }
  };

  const updateParticipant = (id: string, field: string, value: string) => {
    setParticipants(
      participants.map((p) => (p.id === id ? { ...p, [field]: value } : p))
    );
  };

  const handleFindBestTime = async () => {
    if (participants.length < 2) {
      setError('Please add at least 2 participants');
      return;
    }

    setLoading(true);
    setError('');
    setSuggestions([]);
    setAnalysis('');

    try {
      const GROQ_API_KEY = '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';

      const participantList = participants.map((p) => `${p.name} (${p.timezone})`).join(', ');

      const prompt = `You are a meeting scheduling expert. Find the best meeting times for these participants: ${participantList}

Please analyze their time zones and provide exactly 3 optimal meeting time suggestions.

For each suggestion, provide:
1. A specific time (in 24-hour format, e.g., "14:00")
2. Suitability score (Good/Better/Best)
3. A brief reason why this time works
4. UTC equivalent time

Respond in JSON format ONLY with this exact structure:
{
  "suggestions": [
    {
      "time": "HH:MM",
      "suitability": "Good|Better|Best",
      "reason": "brief reason",
      "utcTime": "HH:MM UTC"
    }
  ],
  "analysis": "Brief analysis of the best time window for this group"
}`;

      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${GROQ_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'mixtral-8x7b-32768',
          messages: [
            {
              role: 'system',
              content:
                'You are an expert meeting scheduler. Always respond with valid JSON only, no additional text or explanation.',
            },
            {
              role: 'user',
              content: prompt,
            },
          ],
          temperature: 0.7,
          max_tokens: 800,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || 'GROQ API error');
      }

      const data = await response.json();
      const content = data.choices?.[0]?.message?.content || '';

      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error('Invalid JSON response from AI');
      }

      const result = JSON.parse(jsonMatch[0]) as AIResponse;

      setSuggestions(result.suggestions || []);
      setAnalysis(result.analysis || 'Meeting analysis complete');
    } catch (err) {
      setError(`Error: ${err instanceof Error ? err.message : 'Unknown error occurred'}`);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(text);
    setTimeout(() => setCopied(''), 2000);
  };

  const handleClear = () => {
    setParticipants([
      { id: '1', name: 'Person 1', timezone: 'EST' },
      { id: '2', name: 'Person 2', timezone: 'GMT' },
      { id: '3', name: 'Person 3', timezone: 'IST' },
    ]);
    setSuggestions([]);
    setAnalysis('');
    setError('');
  };

  return (
    <div style={styles.container}>
      <style>{`
        .mtf-container { max-width: 900px; margin: 0 auto; padding: 20px; }
        .mtf-section { margin-bottom: 30px; background: #f9fafb; border-radius: 12px; padding: 20px; }
        .mtf-section h3 { margin-top: 0; color: #1f2937; }
        .mtf-participant { display: flex; gap: 12px; margin-bottom: 12px; align-items: flex-end; }
        .mtf-input { flex: 1; padding: 10px 12px; border: 1px solid #d1d5db; border-radius: 8px; font-size: 14px; }
        .mtf-select { flex: 1; padding: 10px 12px; border: 1px solid #d1d5db; border-radius: 8px; font-size: 14px; }
        .mtf-button { padding: 10px 16px; background: #ef4444; color: white; border: none; border-radius: 8px; cursor: pointer; font-size: 14px; }
        .mtf-button-secondary { background: #e5e7eb; color: #1f2937; }
        .mtf-button:hover { opacity: 0.9; }
        .mtf-add-btn { width: 100%; padding: 12px; background: #10b981; color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: 600; }
        .mtf-actions { display: flex; gap: 12px; margin-top: 20px; }
        .mtf-results { margin-top: 20px; }
        .mtf-suggestion { background: white; border-left: 4px solid #ef4444; padding: 16px; margin-bottom: 12px; border-radius: 8px; }
        .mtf-suggestion.better { border-left-color: #f59e0b; }
        .mtf-suggestion.best { border-left-color: #10b981; background: #f0fdf4; }
        .mtf-time { font-size: 24px; font-weight: bold; color: #1f2937; margin-bottom: 8px; }
        .mtf-suitability { display: inline-block; padding: 4px 8px; background: #ef4444; color: white; border-radius: 4px; font-size: 12px; margin-right: 8px; }
        .mtf-suitability.better { background: #f59e0b; }
        .mtf-suitability.best { background: #10b981; }
        .mtf-reason { color: #6b7280; font-size: 14px; margin-top: 8px; }
        .mtf-analysis { background: #eff6ff; border-left: 4px solid #3b82f6; padding: 16px; margin-bottom: 20px; border-radius: 8px; color: #1e40af; }
        .mtf-error { background: #fee2e2; border-left: 4px solid #ef4444; padding: 16px; margin-bottom: 20px; border-radius: 8px; color: #991b1b; }
        .mtf-loading { text-align: center; color: #6b7280; padding: 20px; }
        @media (max-width: 600px) { .mtf-participant { flex-direction: column; } }
      `}</style>

      <div className="mtf-container">
        {/* Participants Section */}
        <div className="mtf-section">
          <h3>📍 Add Meeting Participants</h3>
          {participants.map((p) => (
            <div key={p.id} className="mtf-participant">
              <input
                type="text"
                className="mtf-input"
                value={p.name}
                onChange={(e) => updateParticipant(p.id, 'name', e.target.value)}
                placeholder="Name (e.g., John)"
              />
              <select
                className="mtf-select"
                value={p.timezone}
                onChange={(e) => updateParticipant(p.id, 'timezone', e.target.value)}
              >
                {TIMEZONES.map((tz) => (
                  <option key={tz} value={tz}>
                    {tz}
                  </option>
                ))}
              </select>
              <button
                className="mtf-button mtf-button-secondary"
                onClick={() => removeParticipant(p.id)}
                disabled={participants.length === 1}
              >
                ✕ Remove
              </button>
            </div>
          ))}
          <button className="mtf-add-btn" onClick={addParticipant}>
            + Add Participant
          </button>
        </div>

        {/* Find Best Time */}
        <div className="mtf-section">
          <div className="mtf-actions">
            <button
              className="mtf-button"
              onClick={handleFindBestTime}
              disabled={loading}
              style={{ flex: 1 }}
            >
              {loading ? '⏳ Finding Best Time...' : '🤖 Find Best Meeting Time'}
            </button>
            <button
              className="mtf-button mtf-button-secondary"
              onClick={handleClear}
              style={{ flex: 1 }}
            >
              🔄 Clear All
            </button>
          </div>
        </div>

        {/* Error */}
        {error && <div className="mtf-error">{error}</div>}

        {/* Loading */}
        {loading && <div className="mtf-loading">Analyzing time zones with AI...</div>}

        {/* Analysis */}
        {analysis && <div className="mtf-analysis">📊 {analysis}</div>}

        {/* Results */}
        {suggestions.length > 0 && (
          <div className="mtf-results">
            <h3>✅ Recommended Meeting Times</h3>
            {suggestions.map((s, i) => (
              <div
                key={i}
                className={`mtf-suggestion ${s.suitability.toLowerCase()}`}
              >
                <div className="mtf-time">{s.time}</div>
                <span className={`mtf-suitability ${s.suitability.toLowerCase()}`}>
                  {s.suitability}
                </span>
                <span style={{ color: '#6b7280', fontSize: '12px' }}>
                  {s.utcTime}
                </span>
                <div className="mtf-reason">{s.reason}</div>
                <button
                  onClick={() => handleCopy(s.time)}
                  style={{
                    marginTop: '8px',
                    padding: '6px 12px',
                    background: '#f3f4f6',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '12px',
                  }}
                >
                  {copied === s.time ? '✓ Copied' : 'Copy Time'}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    width: '100%',
  },
};
