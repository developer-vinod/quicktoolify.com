'use client';
import { useState, useCallback } from 'react';

interface ReadabilityResult {
  fleschKincaidGrade: number;
  fleschReadingEase: number;
  readabilityLevel: string;
  wordsPerSentence: number;
  syllablesPerWord: number;
  readingTime: string;
  issues: string[];
  suggestions: string[];
}

// Function to count syllables (approximation)
function countSyllables(word: string): number {
  word = word.toLowerCase();
  let count = 0;

  // Vowel groups count as syllables
  let previousWasVowel = false;
  for (let i = 0; i < word.length; i++) {
    const isVowel = 'aeiouy'.includes(word[i]);
    if (isVowel && !previousWasVowel) count++;
    previousWasVowel = isVowel;
  }

  // Adjust for silent 'e'
  if (word.endsWith('e')) count--;

  // Adjust for 'le' ending
  if (word.endsWith('le') && word.length > 2 && !new RegExp('[aeiou]le$').test(word)) {
    count++;
  }

  return Math.max(1, count);
}

export default function ReadabilityScoreCheckerClient() {
  const [text, setText] = useState('');
  const [results, setResults] = useState<ReadabilityResult | null>(null);

  const analyzeReadability = useCallback(() => {
    if (!text.trim()) return;

    const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);
    const words = text.split(/\s+/).filter((w) => w.length > 0);

    const totalSyllables = words.reduce((sum, word) => sum + countSyllables(word), 0);
    const wordsPerSentence = words.length / Math.max(sentences.length, 1);
    const syllablesPerWord = totalSyllables / Math.max(words.length, 1);

    // Flesch-Kincaid Grade Level
    const gradeLevel =
      0.39 * wordsPerSentence + 11.8 * syllablesPerWord - 15.59;

    // Flesch Reading Ease
    const readingEase = 206.835 - 1.015 * wordsPerSentence - 84.6 * syllablesPerWord;

    let readabilityLevel = '';
    if (readingEase >= 90) readabilityLevel = 'Very Easy (5th-6th grade)';
    else if (readingEase >= 80) readabilityLevel = 'Easy (6th-7th grade)';
    else if (readingEase >= 70) readabilityLevel = 'Fairly Easy (7th-8th grade)';
    else if (readingEase >= 60)
      readabilityLevel = 'Standard (8th-9th grade)';
    else if (readingEase >= 50)
      readabilityLevel = 'Fairly Difficult (10th-12th grade)';
    else if (readingEase >= 30)
      readabilityLevel = 'Difficult (College)';
    else readabilityLevel = 'Very Difficult (College+)';

    const readingTimeMinutes = Math.ceil(words.length / 200); // Average reading speed: 200 words/min
    const readingTime = readingTimeMinutes === 1 ? '~1 minute' : `~${readingTimeMinutes} minutes`;

    const issues = [];
    const suggestions = [];

    if (gradeLevel > 12) {
      issues.push(`⚠️ Text is too complex (Grade ${Math.round(gradeLevel)})`);
      suggestions.push('Simplify sentence structure');
      suggestions.push('Break long sentences into shorter ones');
      suggestions.push('Replace complex words with simpler alternatives');
    } else if (gradeLevel < 6) {
      issues.push('⚠️ Text might be too simple');
      suggestions.push('Add more detailed explanations if needed');
    } else {
      issues.push('✅ Readability level is appropriate');
    }

    if (wordsPerSentence > 20) {
      suggestions.push('Reduce average words per sentence (target: 15-20)');
    }

    if (syllablesPerWord > 2) {
      suggestions.push('Use more words with fewer syllables');
    }

    setResults({
      fleschKincaidGrade: Math.round(gradeLevel * 10) / 10,
      fleschReadingEase: Math.round(readingEase * 10) / 10,
      readabilityLevel,
      wordsPerSentence: Math.round(wordsPerSentence * 10) / 10,
      syllablesPerWord: Math.round(syllablesPerWord * 10) / 10,
      readingTime,
      issues,
      suggestions,
    });
  }, [text]);

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      analyzeReadability();
    }
  };

  return (
    <section className="uploader-section">
      <div className="jf-wrapper">
        <div className="jf-toolbar">
          <button onClick={analyzeReadability} disabled={!text.trim()} className="jf-btn jf-btn-primary">
            Check Readability
          </button>
          <button
            onClick={() => {
              setText('');
              setResults(null);
            }}
            className="jf-btn jf-btn-ghost"
          >
            Clear
          </button>
        </div>

        <div className="jf-editors">
          <div className="jf-editor-col">
            <div className="jf-editor-header">
              <span className="jf-editor-label">Paste Your Text</span>
              <span className="jf-editor-meta">{text.length} chars</span>
            </div>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyPress={handleKeyPress}
              className="jf-textarea"
              placeholder="Paste text to check readability score and difficulty level..."
              style={{ minHeight: '300px' }}
            />
          </div>

          <div className="jf-divider">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>

          <div className="jf-editor-col">
            <div className="jf-editor-header">
              <span className="jf-editor-label">Readability Analysis</span>
            </div>

            {!results && (
              <div className="jf-audit-card" style={{ textAlign: 'center', color: '#94a3b8' }}>
                Paste your text and click "Check Readability" to analyze content difficulty.
              </div>
            )}

            {results && (
              <div className="jf-audit-card">
                <div className="jf-audit-row">
                  <span>Grade Level</span>
                  <strong>{results.fleschKincaidGrade}</strong>
                  <span className="jf-pill jf-pill-good">{Math.round(results.fleschKincaidGrade)}</span>
                </div>
                <div className="jf-audit-row">
                  <span>Reading Ease</span>
                  <strong>{results.fleschReadingEase}</strong>
                </div>
                <div className="jf-audit-row">
                  <span>Difficulty</span>
                  <strong style={{ fontSize: '12px' }}>{results.readabilityLevel}</strong>
                </div>
                <div className="jf-audit-row">
                  <span>Reading Time</span>
                  <strong>{results.readingTime}</strong>
                </div>
                <div className="jf-audit-row">
                  <span>Words per Sentence</span>
                  <strong>{results.wordsPerSentence}</strong>
                </div>
                <div className="jf-audit-row">
                  <span>Syllables per Word</span>
                  <strong>{results.syllablesPerWord}</strong>
                </div>

                {results.issues.length > 0 && (
                  <div style={{ marginTop: 20, borderTop: '1px solid #e2e8f0', paddingTop: 16 }}>
                    <h4 style={{ margin: '0 0 12px 0', fontSize: '14px', fontWeight: 600 }}>Analysis:</h4>
                    {results.issues.map((issue, idx) => (
                      <div
                        key={idx}
                        style={{
                          padding: '10px',
                          marginBottom: '8px',
                          backgroundColor: '#f8fafc',
                          borderRadius: '6px',
                          fontSize: '13px',
                          borderLeft: issue.startsWith('✅') ? '3px solid #10b981' : '3px solid #f59e0b',
                        }}
                      >
                        {issue}
                      </div>
                    ))}
                  </div>
                )}

                {results.suggestions.length > 0 && (
                  <div style={{ marginTop: 16, borderTop: '1px solid #e2e8f0', paddingTop: 16 }}>
                    <h4 style={{ margin: '0 0 12px 0', fontSize: '14px', fontWeight: 600 }}>Suggestions:</h4>
                    {results.suggestions.map((suggestion, idx) => (
                      <div key={idx} style={{ padding: '8px', fontSize: '12px', color: '#64748b', marginBottom: '4px' }}>
                        • {suggestion}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
