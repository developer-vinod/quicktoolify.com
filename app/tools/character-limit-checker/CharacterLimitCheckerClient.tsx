'use client';
import { useState, useCallback } from 'react';

interface CharacterInfo {
  totalCharacters: number;
  characterNoSpaces: number;
  words: number;
  sentences: number;
  paragraphs: number;
  lines: number;
  digits: number;
  specialChars: number;
  spaceCount: number;
  avgWordLength: number;
  avgSentenceLength: number;
}

export default function CharacterLimitCheckerClient() {
  const [text, setText] = useState('');
  const [limit, setLimit] = useState('');
  const [showAnalytics, setShowAnalytics] = useState(true);
  const [savedLimits, setSavedLimits] = useState<Record<string, number>>({
    'Twitter': 280,
    'Instagram Caption': 2200,
    'LinkedIn': 3000,
    'Facebook': 63206,
    'Email Subject': 78,
    'Meta Description': 160,
    'SEO Title': 60,
    'SMS': 160,
  });

  const getCharacterInfo = useCallback((): CharacterInfo => {
    const totalCharacters = text.length;
    const characterNoSpaces = text.replace(/\s/g, '').length;
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const sentences = text.split(/[.!?]+/).filter((s) => s.trim()).length;
    const paragraphs = text.split(/\n\n+/).filter((p) => p.trim()).length;
    const lines = text.split('\n').length;
    const digits = (text.match(/\d/g) || []).length;
    const specialChars = (text.match(/[^a-zA-Z0-9\s]/g) || []).length;
    const spaceCount = (text.match(/\s/g) || []).length;
    const avgWordLength = words > 0 ? Math.round((characterNoSpaces / words) * 10) / 10 : 0;
    const avgSentenceLength = sentences > 0 ? Math.round((words / sentences) * 10) / 10 : 0;

    return {
      totalCharacters,
      characterNoSpaces,
      words,
      sentences,
      paragraphs,
      lines,
      digits,
      specialChars,
      spaceCount,
      avgWordLength,
      avgSentenceLength,
    };
  }, [text]);

  const info = getCharacterInfo();
  const limitNum = limit ? parseInt(limit) : null;
  const limitPercentage = limitNum ? (info.totalCharacters / limitNum) * 100 : 0;

  return (
    <section className="uploader-section">
      <div className="jf-wrapper">
        <div className="jf-toolbar">
          <div className="jf-toolbar-left">
            <select
              value={limit}
              onChange={(e) => setLimit(e.target.value)}
              className="jf-btn"
              style={{ padding: '8px 12px' }}
            >
              <option value="">No Limit</option>
              {Object.entries(savedLimits).map(([name, value]) => (
                <option key={name} value={value}>
                  {name} ({value})
                </option>
              ))}
              <option value="custom">Custom...</option>
            </select>
            {limit === 'custom' && (
              <input
                type="number"
                placeholder="Enter limit"
                className="jf-input"
                style={{ width: '100px', marginLeft: '8px' }}
                onChange={(e) => setLimit(e.target.value)}
              />
            )}
          </div>
          <div className="jf-toolbar-right">
            <button
              onClick={() => setShowAnalytics(!showAnalytics)}
              className="jf-btn jf-btn-ghost"
            >
              {showAnalytics ? 'Hide' : 'Show'} Stats
            </button>
          </div>
        </div>

        <div className="jf-editors">
          <div className="jf-editor-col">
            <div className="jf-editor-header">
              <span className="jf-editor-label">Paste Your Text</span>
              <span className="jf-editor-meta">{info.totalCharacters} chars</span>
            </div>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="jf-textarea"
              placeholder="Paste text to check character count and limits..."
              style={{ minHeight: '300px' }}
            />
          </div>

          <div className="jf-divider">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#94a3b8"
              strokeWidth="2"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>

          <div className="jf-editor-col">
            <div className="jf-editor-header">
              <span className="jf-editor-label">Character Analysis</span>
            </div>

            <div className="jf-audit-card">
              <div className="jf-audit-row">
                <span>Total Characters</span>
                <strong>{info.totalCharacters}</strong>
              </div>
              <div className="jf-audit-row">
                <span>Characters (No Spaces)</span>
                <strong>{info.characterNoSpaces}</strong>
              </div>

              {limitNum && (
                <>
                  <div className="jf-audit-row">
                    <span>Character Limit</span>
                    <strong>{limitNum}</strong>
                    <span
                      className={`jf-pill ${
                        limitPercentage > 100
                          ? 'jf-pill-warning'
                          : limitPercentage > 80
                          ? 'jf-pill-warning'
                          : 'jf-pill-good'
                      }`}
                    >
                      {Math.round(limitPercentage)}%
                    </span>
                  </div>
                  {limitPercentage > 100 && (
                    <div
                      style={{
                        padding: '8px',
                        marginTop: '8px',
                        backgroundColor: '#fee2e2',
                        borderRadius: '4px',
                        fontSize: '12px',
                        color: '#ef4444',
                        fontWeight: 600,
                      }}
                    >
                      ⚠️ Over limit by {info.totalCharacters - limitNum} characters
                    </div>
                  )}
                </>
              )}

              {showAnalytics && (
                <>
                  <div style={{ marginTop: 16, borderTop: '1px solid #e2e8f0', paddingTop: 16 }}>
                    <h4 style={{ margin: '0 0 12px 0', fontSize: '14px', fontWeight: 600 }}>
                      Text Metrics:
                    </h4>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                      <div style={{ padding: '8px', backgroundColor: '#f8fafc', borderRadius: '4px' }}>
                        <p style={{ margin: '0 0 4px 0', fontSize: '11px', color: '#64748b' }}>Words</p>
                        <p style={{ margin: 0, fontSize: '16px', fontWeight: 600 }}>{info.words}</p>
                      </div>
                      <div style={{ padding: '8px', backgroundColor: '#f8fafc', borderRadius: '4px' }}>
                        <p style={{ margin: '0 0 4px 0', fontSize: '11px', color: '#64748b' }}>
                          Sentences
                        </p>
                        <p style={{ margin: 0, fontSize: '16px', fontWeight: 600 }}>{info.sentences}</p>
                      </div>
                      <div style={{ padding: '8px', backgroundColor: '#f8fafc', borderRadius: '4px' }}>
                        <p style={{ margin: '0 0 4px 0', fontSize: '11px', color: '#64748b' }}>
                          Paragraphs
                        </p>
                        <p style={{ margin: 0, fontSize: '16px', fontWeight: 600 }}>{info.paragraphs}</p>
                      </div>
                      <div style={{ padding: '8px', backgroundColor: '#f8fafc', borderRadius: '4px' }}>
                        <p style={{ margin: '0 0 4px 0', fontSize: '11px', color: '#64748b' }}>Lines</p>
                        <p style={{ margin: 0, fontSize: '16px', fontWeight: 600 }}>{info.lines}</p>
                      </div>
                      <div style={{ padding: '8px', backgroundColor: '#f8fafc', borderRadius: '4px' }}>
                        <p style={{ margin: '0 0 4px 0', fontSize: '11px', color: '#64748b' }}>Digits</p>
                        <p style={{ margin: 0, fontSize: '16px', fontWeight: 600 }}>{info.digits}</p>
                      </div>
                      <div style={{ padding: '8px', backgroundColor: '#f8fafc', borderRadius: '4px' }}>
                        <p style={{ margin: '0 0 4px 0', fontSize: '11px', color: '#64748b' }}>
                          Special Chars
                        </p>
                        <p style={{ margin: 0, fontSize: '16px', fontWeight: 600 }}>{info.specialChars}</p>
                      </div>
                    </div>
                  </div>

                  <div style={{ marginTop: 16, borderTop: '1px solid #e2e8f0', paddingTop: 16 }}>
                    <h4 style={{ margin: '0 0 12px 0', fontSize: '14px', fontWeight: 600 }}>
                      Averages:
                    </h4>
                    <div className="jf-audit-row">
                      <span>Avg Word Length</span>
                      <strong>{info.avgWordLength} chars</strong>
                    </div>
                    <div className="jf-audit-row">
                      <span>Avg Sentence Length</span>
                      <strong>{info.avgSentenceLength} words</strong>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
