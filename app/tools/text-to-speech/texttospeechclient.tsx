'use client';
import { useState, useEffect, useRef } from 'react';

const SAMPLE_TEXT = 'Welcome to QuickToolify! This is a free text to speech converter. You can convert any text to speech instantly, with no signup required.';

export default function TextToSpeechClient() {
  const [text, setText]           = useState('');
  const [voices, setVoices]       = useState<SpeechSynthesisVoice[]>([]);
  const [selVoice, setSelVoice]   = useState(0);
  const [rate, setRate]           = useState(1);
  const [pitch, setPitch]         = useState(1);
  const [volume, setVolume]       = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused]   = useState(false);
  const [progress, setProgress]   = useState(0);
  const [recording, setRecording] = useState(false);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [audioUrl, setAudioUrl]   = useState<string | null>(null);
  const [charIdx, setCharIdx]     = useState(0);
  const uttRef   = useRef<SpeechSynthesisUtterance | null>(null);
  const mediaRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  useEffect(() => {
    const load = () => setVoices(window.speechSynthesis.getVoices());
    load();
    window.speechSynthesis.addEventListener('voiceschanged', load);
    return () => window.speechSynthesis.removeEventListener('voiceschanged', load);
  }, []);

  // Group voices by language
  const voicesByLang = voices.reduce<Record<string, SpeechSynthesisVoice[]>>((acc, v) => {
    const lang = v.lang.split('-')[0].toUpperCase();
    if (!acc[lang]) acc[lang] = [];
    acc[lang].push(v);
    return acc;
  }, {});

  const popularLangs = ['EN', 'HI', 'ES', 'FR', 'DE', 'IT', 'PT', 'ZH', 'JA', 'KO', 'AR'];
  const sortedLangs = [
    ...popularLangs.filter(l => voicesByLang[l]),
    ...Object.keys(voicesByLang).filter(l => !popularLangs.includes(l)).sort(),
  ];

  function speak() {
    if (!text.trim()) return;
    window.speechSynthesis.cancel();
    setAudioBlob(null); setAudioUrl(null);

    const utt = new SpeechSynthesisUtterance(text);
    utt.voice  = voices[selVoice] || null;
    utt.rate   = rate;
    utt.pitch  = pitch;
    utt.volume = volume;

    utt.onstart = () => { setIsPlaying(true); setIsPaused(false); setProgress(0); };
    utt.onend   = () => { setIsPlaying(false); setIsPaused(false); setProgress(100); };
    utt.onerror = () => { setIsPlaying(false); setIsPaused(false); };
    utt.onboundary = (e) => {
      if (e.name === 'word') {
        setCharIdx(e.charIndex);
        setProgress(Math.round((e.charIndex / text.length) * 100));
      }
    };

    uttRef.current = utt;
    window.speechSynthesis.speak(utt);
  }

  function pause() {
    window.speechSynthesis.pause();
    setIsPaused(true); setIsPlaying(false);
  }

  function resume() {
    window.speechSynthesis.resume();
    setIsPaused(false); setIsPlaying(true);
  }

  function stop() {
    window.speechSynthesis.cancel();
    setIsPlaying(false); setIsPaused(false); setProgress(0); setCharIdx(0);
  }

  // Record audio while speaking
  async function speakAndRecord() {
    if (!text.trim()) return;
    try {
      // Use AudioContext + MediaStreamDestination to capture TTS audio
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach(t => t.stop()); // We only needed permission check

      // Try to use Web Audio API to capture speech
      const ctx = new AudioContext();
      const dest = ctx.createMediaStreamDestination();
      chunksRef.current = [];

      const rec = new MediaRecorder(dest.stream, { mimeType: 'audio/webm' });
      rec.ondataavailable = e => { if (e.data.size > 0) chunksRef.current.push(e.data); };
      rec.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        setAudioBlob(blob);
        setAudioUrl(URL.createObjectURL(blob));
        setRecording(false);
      };

      mediaRef.current = rec;
      rec.start();
      setRecording(true);
      speak();

      // Stop recording when speech ends
      const checkEnd = setInterval(() => {
        if (!window.speechSynthesis.speaking) {
          clearInterval(checkEnd);
          rec.stop();
          ctx.close();
        }
      }, 500);
    } catch {
      // Fallback: just speak without recording
      speak();
    }
  }

  function downloadAudio() {
    if (!audioBlob) return;
    const a = document.createElement('a');
    a.href = URL.createObjectURL(audioBlob);
    a.download = `tts-quicktoolify-${Date.now()}.webm`;
    a.click();
  }

  // Highlight current word being spoken
  const highlightedText = () => {
    if (!isPlaying && !isPaused) return text;
    // Find word boundary around charIdx
    const before = text.slice(0, charIdx);
    const remaining = text.slice(charIdx);
    const wordEnd = remaining.search(/\s/);
    const word = wordEnd === -1 ? remaining : remaining.slice(0, wordEnd);
    const after = wordEnd === -1 ? '' : remaining.slice(wordEnd);
    return { before, word, after };
  };

  const hl = (isPlaying || isPaused) ? highlightedText() : null;

  return (
    <section className="uploader-section">
      <div style={{ maxWidth: 640, margin: '0 auto' }}>

        {/* Text area with highlight */}
        <div style={{ marginBottom: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
            <label style={{ fontSize: 13, fontWeight: 600 }}>Text to Speak</label>
            <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={() => setText(SAMPLE_TEXT)} className="jf-btn jf-btn-ghost" style={{ fontSize: 11, padding: '3px 10px' }}>Sample</button>
              <button onClick={() => setText('')} className="jf-btn jf-btn-ghost" style={{ fontSize: 11, padding: '3px 10px' }} disabled={!text}>Clear</button>
            </div>
          </div>

          {hl && typeof hl === 'object' ? (
            <div style={{ padding: '10px 12px', border: '1px solid #c7d2fe', borderRadius: 8, background: '#fafafe', minHeight: 100, lineHeight: 1.8, fontSize: 14, whiteSpace: 'pre-wrap' }}>
              {hl.before}
              <mark style={{ background: '#fde68a', borderRadius: 2, padding: '0 2px' }}>{hl.word}</mark>
              {hl.after}
            </div>
          ) : (
            <textarea
              value={text} onChange={e => setText(e.target.value)}
              className="j2p-input" style={{ minHeight: 100, resize: 'vertical' }}
              placeholder="Type or paste text to convert to speech..."
            />
          )}

          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#94a3b8', marginTop: 4 }}>
            <span>{text.length} chars · {text.split(/\s+/).filter(Boolean).length} words</span>
            {progress > 0 && <span>{progress}% spoken</span>}
          </div>
        </div>

        {/* Progress bar */}
        {(isPlaying || isPaused) && (
          <div style={{ height: 4, background: '#e5e7eb', borderRadius: 2, marginBottom: 16, overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${progress}%`, background: '#6366f1', borderRadius: 2, transition: 'width 0.3s ease' }}/>
          </div>
        )}

        {/* Voice selector */}
        <div style={{ marginBottom: 12 }}>
          <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 4 }}>Voice</label>
          <select value={selVoice} onChange={e => setSelVoice(Number(e.target.value))} className="j2p-input">
            {voices.length === 0
              ? <option>Loading voices...</option>
              : sortedLangs.map(lang =>
                  voicesByLang[lang]?.map((v, _) => {
                    const idx = voices.indexOf(v);
                    return <option key={idx} value={idx}>{v.name} ({v.lang})</option>;
                  })
                )
            }
          </select>
        </div>

        {/* Controls */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginBottom: 16 }}>
          {[
            { label: 'Speed', val: rate, min: 0.5, max: 2, step: 0.1, set: setRate, fmt: (v: number) => `${v.toFixed(1)}×` },
            { label: 'Pitch', val: pitch, min: 0.5, max: 2, step: 0.1, set: setPitch, fmt: (v: number) => v.toFixed(1) },
            { label: 'Volume', val: volume, min: 0, max: 1, step: 0.1, set: setVolume, fmt: (v: number) => `${Math.round(v * 100)}%` },
          ].map(c => (
            <div key={c.label}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 3 }}>
                <span style={{ fontWeight: 600 }}>{c.label}</span>
                <span style={{ color: '#6366f1' }}>{c.fmt(c.val)}</span>
              </div>
              <input type="range" min={c.min} max={c.max} step={c.step} value={c.val}
                onChange={e => c.set(parseFloat(e.target.value))}
                style={{ width: '100%', accentColor: '#6366f1' }}/>
            </div>
          ))}
        </div>

        {/* Playback buttons */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
          {!isPlaying && !isPaused && (
            <button onClick={speak} disabled={!text.trim() || voices.length === 0}
              className="btn" style={{ flex: 1, padding: '10px', fontSize: 15 }}>
              ▶ Speak
            </button>
          )}
          {isPlaying && (
            <button onClick={pause} className="btn" style={{ flex: 1, padding: '10px', background: '#f59e0b' }}>
              ⏸ Pause
            </button>
          )}
          {isPaused && (
            <button onClick={resume} className="btn" style={{ flex: 1, padding: '10px', background: '#16a34a' }}>
              ▶ Resume
            </button>
          )}
          {(isPlaying || isPaused) && (
            <button onClick={stop} className="btn" style={{ flex: '0 0 auto', padding: '10px 16px', background: '#ef4444' }}>
              ⏹ Stop
            </button>
          )}
        </div>

        {/* Download section */}
        <div style={{ padding: 12, background: '#f8fafc', borderRadius: 8, border: '1px solid #e5e7eb' }}>
          {!audioUrl ? (
            <div>
              <p style={{ fontSize: 13, fontWeight: 600, margin: '0 0 6px' }}>📥 Download as Audio</p>
              <p style={{ fontSize: 11, color: '#64748b', margin: '0 0 8px' }}>
                Records while speaking — click below to speak + record simultaneously
              </p>
              <button onClick={speakAndRecord} disabled={!text.trim() || recording || voices.length === 0}
                className="jf-btn jf-btn-primary" style={{ width: '100%' }}>
                {recording ? '🔴 Recording...' : '🎙️ Speak & Record for Download'}
              </button>
            </div>
          ) : (
            <div>
              <audio controls src={audioUrl} style={{ width: '100%', marginBottom: 8 }}/>
              <button onClick={downloadAudio} className="btn" style={{ width: '100%' }}>
                ⬇️ Download Audio (.webm)
              </button>
              <button onClick={() => { setAudioUrl(null); setAudioBlob(null); }}
                className="jf-btn jf-btn-ghost" style={{ width: '100%', marginTop: 6, fontSize: 12 }}>
                🔄 Record Again
              </button>
            </div>
          )}
        </div>

        <div style={{ marginTop: 12, fontSize: 11, color: '#94a3b8', display: 'flex', gap: 16, justifyContent: 'center' }}>
          <span>✓ {voices.length} voices available</span>
          <span>✓ Word-by-word highlighting</span>
          <span>✓ Browser-based, 100% free</span>
        </div>
      </div>
    </section>
  );
}
