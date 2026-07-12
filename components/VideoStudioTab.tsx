'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import { categories } from '@/lib/categories';

// ─── Types ────────────────────────────────────────────────────────────────────
interface VideoScene {
  id: number;
  duration: number;
  type: string;
  headline: string;
  subtext: string;
  bodyText: string;
  animation: string;
  emojiAccent: string;
  bgVariant: string;
  cta: boolean;
}

interface VideoScript {
  videoTitle: string;
  targetAudience: string;
  totalDuration: number;
  backgroundTheme: string;
  musicMood: string;
  scenes: VideoScene[];
  voiceoverScript: string;
  hashtags: string[];
  searchKeyword: string;
}

interface Props {
  topic: string; setTopic: (v: string) => void;
  toolName: string; setToolName: (v: string) => void;
  toolSlug: string; setToolSlug: (v: string) => void;
  loading: boolean; script: VideoScript | null;
  clips: string[]; error: string;
  onGenerate: () => void;
}

// ─── Theme configs ────────────────────────────────────────────────────────────
const THEMES: Record<string, { bg: string[]; text: string; accent: string; glow: string }> = {
  'purple-blue':  { bg: ['#1a0533','#0d1b4b'], text: '#ffffff', accent: '#a855f7', glow: 'rgba(168,85,247,0.4)' },
  'orange-red':   { bg: ['#1a0800','#2d0a00'], text: '#ffffff', accent: '#f97316', glow: 'rgba(249,115,22,0.4)' },
  'green-teal':   { bg: ['#001a0f','#001a2d'], text: '#ffffff', accent: '#10b981', glow: 'rgba(16,185,129,0.4)' },
  'dark-purple':  { bg: ['#0f0618','#1e0433'], text: '#ffffff', accent: '#c084fc', glow: 'rgba(192,132,252,0.4)' },
  'navy-cyan':    { bg: ['#020818','#062040'], text: '#ffffff', accent: '#22d3ee', glow: 'rgba(34,211,238,0.4)' },
};

const BG_VARIANTS: Record<string, (theme: ReturnType<typeof getTheme>) => [string, string]> = {
  'dark':   (t) => [t.bg[0], t.bg[1]],
  'light':  (_) => ['#f8fafc', '#e2e8f0'],
  'brand':  (t) => [t.accent + 'dd', t.bg[1]],
  'cta':    (t) => [t.accent, '#ffffff'],
};

function getTheme(name: string) {
  return THEMES[name] || THEMES['purple-blue'];
}

// ─── Web Audio synth helper ───────────────────────────────────────────────────
function createAudioContext(): AudioContext | null {
  try { return new (window.AudioContext || (window as any).webkitAudioContext)(); }
  catch { return null; }
}

function playTone(ctx: AudioContext, freq: number, startTime: number, duration: number, vol = 0.08, type: OscillatorType = 'sine') {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain); gain.connect(ctx.destination);
  osc.type = type; osc.frequency.setValueAtTime(freq, startTime);
  gain.gain.setValueAtTime(0, startTime);
  gain.gain.linearRampToValueAtTime(vol, startTime + 0.05);
  gain.gain.setValueAtTime(vol, startTime + duration - 0.05);
  gain.gain.linearRampToValueAtTime(0, startTime + duration);
  osc.start(startTime); osc.stop(startTime + duration);
}

// Generates a looping ambient/upbeat background music track using Web Audio
function generateMusicTrack(ctx: AudioContext, mood: string, durationSec: number) {
  const now = ctx.currentTime;
  const patterns: Record<string, number[]> = {
    upbeat:      [261, 329, 392, 523, 659, 784],
    motivational:[220, 277, 330, 440, 554, 659],
    energetic:   [330, 392, 494, 587, 698, 880],
    calm:        [196, 247, 294, 370, 440, 494],
    corporate:   [262, 330, 392, 494, 587, 740],
  };
  const scale = patterns[mood] || patterns['upbeat'];
  const beatInterval = mood === 'upbeat' || mood === 'energetic' ? 0.4 : 0.6;

  for (let t = 0; t < durationSec; t += beatInterval) {
    const note = scale[Math.floor(t / beatInterval) % scale.length];
    playTone(ctx, note, now + t, beatInterval * 0.8, 0.04, 'triangle');
    if ((Math.floor(t / beatInterval) % 4) === 0) {
      playTone(ctx, note / 2, now + t, beatInterval * 0.9, 0.03, 'sine');
    }
  }
  // Add subtle rhythm pads
  for (let t = 0; t < durationSec; t += 1.6) {
    const chord = [scale[0], scale[2], scale[4]];
    chord.forEach(f => playTone(ctx, f, now + t, 1.4, 0.02, 'sine'));
  }
}

// Transition whoosh sound
function playWhoosh(ctx: AudioContext) {
  const bufferSize = ctx.sampleRate * 0.15;
  const buf = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
  const src = ctx.createBufferSource();
  src.buffer = buf;
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass'; filter.frequency.value = 2000;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.3, ctx.currentTime);
  gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.15);
  src.connect(filter); filter.connect(gain); gain.connect(ctx.destination);
  src.start(); src.stop(ctx.currentTime + 0.15);
}

// ─── Canvas renderer helpers ──────────────────────────────────────────────────
function wrapText(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, maxWidth: number, lineHeight: number) {
  const words = text.split(' ');
  let line = '';
  let yPos = y;
  for (const word of words) {
    const test = line ? line + ' ' + word : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, yPos);
      line = word; yPos += lineHeight;
    } else { line = test; }
  }
  if (line) ctx.fillText(line, x, yPos);
  return yPos;
}

function drawGradientBg(ctx: CanvasRenderingContext2D, w: number, h: number, c1: string, c2: string, t: number) {
  const grad = ctx.createLinearGradient(
    w * 0.5 + Math.sin(t * 0.3) * 100, 0,
    w * 0.5 + Math.cos(t * 0.2) * 100, h
  );
  grad.addColorStop(0, c1);
  grad.addColorStop(1, c2);
  ctx.fillStyle = grad; ctx.fillRect(0, 0, w, h);
}

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.substring(0, 2), 16);
  const g = parseInt(clean.substring(2, 4), 16);
  const b = parseInt(clean.substring(4, 6), 16);
  return `rgba(${r},${g},${b},${alpha.toFixed(2)})`;
}

function drawParticles(ctx: CanvasRenderingContext2D, w: number, h: number, accent: string, t: number, count = 20) {
  for (let i = 0; i < count; i++) {
    const x = ((w * (i / count) + t * 15 * (i % 3 === 0 ? 1 : -0.5)) % w + w) % w;
    const y = h * Math.sin((i + t * 0.3) * 0.8) * 0.3 + h * 0.5;
    const r = 1.5 + Math.sin(t + i) * 1;
    const alpha = 0.12 + Math.abs(Math.sin(t * 0.5 + i)) * 0.28;
    ctx.beginPath();
    ctx.arc(x, y, Math.max(0.5, r), 0, Math.PI * 2);
    ctx.fillStyle = hexToRgba(accent, alpha);
    ctx.fill();
  }
}

function drawGlowCircle(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, glow: string, t: number) {
  const pulse = r + Math.sin(t * 2) * 15;
  const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, pulse);
  grad.addColorStop(0, glow);
  grad.addColorStop(1, 'transparent');
  ctx.fillStyle = grad; ctx.fillRect(cx - pulse, cy - pulse, pulse * 2, pulse * 2);
}

// ─── Scene renderer ────────────────────────────────────────────────────────────
function renderScene(
  ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement,
  scene: VideoScene, theme: ReturnType<typeof getTheme>,
  progress: number, // 0..1 within this scene
  globalTime: number
) {
  const W = canvas.width, H = canvas.height;
  const bgVariantFn = BG_VARIANTS[scene.bgVariant] || BG_VARIANTS['dark'];
  const [c1, c2] = bgVariantFn(theme);
  const isDark = scene.bgVariant === 'dark' || scene.bgVariant === 'brand';
  const textColor = isDark ? '#ffffff' : '#1a1a2e';
  const subColor = isDark ? 'rgba(255,255,255,0.75)' : 'rgba(26,26,46,0.7)';

  // Background
  drawGradientBg(ctx, W, H, c1, c2, globalTime);

  // Particles
  if (isDark) drawParticles(ctx, W, H, theme.accent, globalTime, 18);

  // Glow orbs
  drawGlowCircle(ctx, W * 0.15, H * 0.2, 80, theme.glow, globalTime);
  drawGlowCircle(ctx, W * 0.85, H * 0.8, 60, theme.glow, globalTime + 1);

  // Animation offset based on type
  let tx = 0, ty = 0, scale = 1, opacity = 1;
  const eased = progress < 0.5 ? 2 * progress * progress : 1 - Math.pow(-2 * progress + 2, 2) / 2;

  if (progress < 0.12) { // entry
    const p = progress / 0.12;
    switch (scene.animation) {
      case 'slide-left':   tx = (1 - p) * -80; opacity = p; break;
      case 'slide-right':  tx = (1 - p) * 80;  opacity = p; break;
      case 'slide-up':     ty = (1 - p) * 60;  opacity = p; break;
      case 'fade-up':      ty = (1 - p) * 40;  opacity = p; break;
      case 'zoom-in':      scale = 0.7 + p * 0.3; opacity = p; break;
      case 'pulse':        scale = 0.85 + p * 0.15; opacity = p; break;
      default:             opacity = p;
    }
  } else if (progress > 0.88) { // exit
    const p = (progress - 0.88) / 0.12;
    opacity = 1 - p;
    ty = -p * 20;
  }

  // Pulse animation
  if (scene.animation === 'pulse' && progress > 0.12 && progress < 0.88) {
    scale = 1 + Math.sin(globalTime * 3) * 0.015;
  }

  ctx.save();
  ctx.globalAlpha = Math.max(0, Math.min(1, opacity));
  ctx.translate(W / 2 + tx, H / 2 + ty);
  ctx.scale(scale, scale);
  ctx.translate(-W / 2, -H / 2);

  // Emoji accent (top)
  if (scene.emojiAccent) {
    ctx.font = `${52 + Math.sin(globalTime * 1.5) * 3}px serif`;
    ctx.textAlign = 'center';
    ctx.fillText(scene.emojiAccent, W / 2, H * 0.2);
  }

  // Scene type badge
  const badge = scene.type.toUpperCase().replace(/-/g, ' ');
  ctx.font = 'bold 13px "Arial", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = theme.accent + 'cc';
  ctx.fillText(badge, W / 2, H * 0.28);

  // Headline
  const hSize = scene.headline.length > 22 ? 38 : scene.headline.length > 14 ? 46 : 54;
  ctx.font = `bold ${hSize}px "Arial Black", "Arial", sans-serif`;
  ctx.textAlign = 'center';
  ctx.fillStyle = textColor;
  if (isDark) {
    ctx.shadowColor = theme.accent; ctx.shadowBlur = 18;
  }
  wrapText(ctx, scene.headline, W / 2, H * 0.38, W * 0.85, hSize * 1.2);
  ctx.shadowBlur = 0;

  // Subtext
  if (scene.subtext) {
    const sSize = 22;
    ctx.font = `${sSize}px "Arial", sans-serif`;
    ctx.fillStyle = subColor;
    wrapText(ctx, scene.subtext, W / 2, H * 0.54, W * 0.8, sSize * 1.5);
  }

  // Body text (multi-line)
  if (scene.bodyText) {
    const lines = scene.bodyText.split('\n');
    ctx.font = '17px "Arial", sans-serif';
    ctx.fillStyle = isDark ? 'rgba(255,255,255,0.65)' : 'rgba(26,26,46,0.6)';
    lines.forEach((line, i) => {
      ctx.fillText(line.trim(), W / 2, H * 0.63 + i * 26);
    });
  }

  // CTA button visual
  if (scene.cta) {
    const btnW = 280, btnH = 52, btnX = W / 2 - btnW / 2, btnY = H * 0.74;
    const pulse = 1 + Math.sin(globalTime * 3) * 0.04;
    ctx.save(); ctx.translate(W / 2, btnY + btnH / 2); ctx.scale(pulse, pulse); ctx.translate(-W / 2, -(btnY + btnH / 2));
    const btnGrad = ctx.createLinearGradient(btnX, btnY, btnX + btnW, btnY);
    btnGrad.addColorStop(0, theme.accent); btnGrad.addColorStop(1, '#ffffff22');
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(btnX, btnY, btnW, btnH, 26);
    } else {
      const r = 26;
      ctx.moveTo(btnX + r, btnY);
      ctx.lineTo(btnX + btnW - r, btnY);
      ctx.quadraticCurveTo(btnX + btnW, btnY, btnX + btnW, btnY + r);
      ctx.lineTo(btnX + btnW, btnY + btnH - r);
      ctx.quadraticCurveTo(btnX + btnW, btnY + btnH, btnX + btnW - r, btnY + btnH);
      ctx.lineTo(btnX + r, btnY + btnH);
      ctx.quadraticCurveTo(btnX, btnY + btnH, btnX, btnY + btnH - r);
      ctx.lineTo(btnX, btnY + r);
      ctx.quadraticCurveTo(btnX, btnY, btnX + r, btnY);
      ctx.closePath();
    }
    ctx.fillStyle = btnGrad; ctx.fill();
    ctx.font = 'bold 18px "Arial", sans-serif'; ctx.fillStyle = '#fff'; ctx.textAlign = 'center';
    ctx.fillText('🎯 Try Free at QuickToolify', W / 2, btnY + 33);
    ctx.restore();
  }

  // Bottom branding
  ctx.font = '13px "Arial", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = isDark ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.25)';
  ctx.fillText('quicktoolify.com — 240+ Free Tools, No Signup', W / 2, H * 0.93);

  // Progress bar at bottom
  ctx.fillStyle = theme.accent + '55';
  ctx.fillRect(0, H - 4, W, 4);
  ctx.fillStyle = theme.accent;
  ctx.fillRect(0, H - 4, W * progress, 4);

  ctx.restore();
}

// ─── VideoPlayer component ────────────────────────────────────────────────────
function VideoPlayer({ script, clips }: { script: VideoScript; clips: string[] }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const [playing, setPlaying] = useState(false);
  const [currentScene, setCurrentScene] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const startTimeRef = useRef<number>(0);
  const pauseOffsetRef = useRef<number>(0);
  const theme = getTheme(script.backgroundTheme || 'purple-blue');

  const scenes = script.scenes || [];
  const totalDuration = scenes.reduce((s, sc) => s + sc.duration, 0);

  // Find which scene is active at given elapsed time
  const getSceneAt = useCallback((t: number) => {
    let acc = 0;
    for (let i = 0; i < scenes.length; i++) {
      acc += scenes[i].duration;
      if (t < acc) {
        const sceneStart = acc - scenes[i].duration;
        return { scene: scenes[i], sceneIdx: i, sceneProgress: (t - sceneStart) / scenes[i].duration };
      }
    }
    return { scene: scenes[scenes.length - 1], sceneIdx: scenes.length - 1, sceneProgress: 1 };
  }, [scenes]);

  const draw = useCallback((elapsedSec: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const { scene, sceneIdx, sceneProgress } = getSceneAt(Math.min(elapsedSec, totalDuration));
    setCurrentScene(sceneIdx);
    renderScene(ctx, canvas, scene, theme, sceneProgress, elapsedSec);
  }, [getSceneAt, theme, totalDuration]);

  // Draw first frame on mount
  useEffect(() => { draw(0); }, [draw]);

  const stop = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    audioCtxRef.current?.close().catch(() => {});
    audioCtxRef.current = null;
    setPlaying(false);
    pauseOffsetRef.current = 0;
    setElapsed(0);
    draw(0);
    setCurrentScene(0);
  }, [draw]);

  const play = useCallback(() => {
    if (playing) return;
    const audioCtx = createAudioContext();
    audioCtxRef.current = audioCtx;
    if (audioCtx) {
      generateMusicTrack(audioCtx, script.musicMood || 'upbeat', totalDuration);
    }
    setPlaying(true);
    const wallStart = performance.now() - pauseOffsetRef.current * 1000;
    startTimeRef.current = wallStart;
    let prevSceneIdx = -1;

    function loop() {
      const elapsed = (performance.now() - wallStart) / 1000;
      setElapsed(Math.min(elapsed, totalDuration));
      draw(elapsed);
      const { sceneIdx } = getSceneAt(elapsed);
      if (sceneIdx !== prevSceneIdx && audioCtx) {
        playWhoosh(audioCtx); prevSceneIdx = sceneIdx;
      }
      if (elapsed >= totalDuration) { stop(); return; }
      rafRef.current = requestAnimationFrame(loop);
    }
    rafRef.current = requestAnimationFrame(loop);
  }, [playing, script.musicMood, totalDuration, draw, getSceneAt, stop]);

  const pause = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    audioCtxRef.current?.suspend().catch(() => {});
    pauseOffsetRef.current = elapsed;
    setPlaying(false);
  }, [elapsed]);

  const seek = useCallback((t: number) => {
    pauseOffsetRef.current = t;
    setElapsed(t);
    draw(t);
  }, [draw]);

  useEffect(() => () => {
    cancelAnimationFrame(rafRef.current);
    audioCtxRef.current?.close().catch(() => {});
  }, []);

  const progressPct = totalDuration > 0 ? (elapsed / totalDuration) * 100 : 0;

  return (
    <div style={{ background: '#0a0a12', borderRadius: 16, overflow: 'hidden', boxShadow: `0 0 60px ${theme.glow}` }}>
      {/* Canvas */}
      <div style={{ position: 'relative' }}>
        <canvas ref={canvasRef} width={800} height={450} style={{ width: '100%', display: 'block', aspectRatio: '16/9' }} />
        {/* Play overlay */}
        {!playing && (
          <button onClick={play} style={{
            position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.35)', display: 'flex',
            alignItems: 'center', justifyContent: 'center', border: 'none', cursor: 'pointer',
          }}>
            <div style={{
              width: 72, height: 72, borderRadius: '50%',
              background: theme.accent, display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: `0 0 30px ${theme.glow}`, transition: 'transform 0.15s',
            }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="white"><path d="M8 5v14l11-7z"/></svg>
            </div>
          </button>
        )}
      </div>

      {/* Controls */}
      <div style={{ padding: '12px 16px', background: '#111118' }}>
        {/* Seek bar */}
        <input type="range" min={0} max={totalDuration} step={0.1} value={elapsed}
          onChange={e => seek(parseFloat(e.target.value))}
          style={{ width: '100%', accentColor: theme.accent, marginBottom: 10, cursor: 'pointer' }}
        />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            {!playing ? (
              <button onClick={play} style={{ background: theme.accent, border: 'none', borderRadius: 8, padding: '8px 18px', color: '#fff', fontWeight: 700, cursor: 'pointer', fontSize: 14 }}>
                ▶ Play
              </button>
            ) : (
              <button onClick={pause} style={{ background: '#374151', border: 'none', borderRadius: 8, padding: '8px 18px', color: '#fff', fontWeight: 700, cursor: 'pointer', fontSize: 14 }}>
                ⏸ Pause
              </button>
            )}
            <button onClick={stop} style={{ background: '#1f2937', border: 'none', borderRadius: 8, padding: '8px 14px', color: '#9ca3af', cursor: 'pointer', fontSize: 14 }}>
              ⏹ Stop
            </button>
          </div>
          <div style={{ color: '#6b7280', fontSize: 13, fontFamily: 'monospace' }}>
            {elapsed.toFixed(1)}s / {totalDuration}s · Scene {currentScene + 1}/{scenes.length}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Tool picker helper ───────────────────────────────────────────────────────
function getAllTools() {
  return categories.flatMap(cat =>
    cat.tools.filter(t => t.isLive).map(t => ({ ...t, categoryName: cat.name }))
  );
}

// ─── Main export ─────────────────────────────────────────────────────────────
export default function VideoStudioTab({
  topic, setTopic, toolName, setToolName, toolSlug, setToolSlug,
  loading, script, clips, error, onGenerate,
}: Props) {
  const [showToolPicker, setShowToolPicker] = useState(false);
  const [toolSearch, setToolSearch] = useState('');
  const allTools = getAllTools();
  const filteredTools = toolSearch
    ? allTools.filter(t => t.name.toLowerCase().includes(toolSearch.toLowerCase()) || t.slug.includes(toolSearch.toLowerCase()))
    : allTools.slice(0, 30);

  function selectTool(t: { name: string; slug: string; desc: string }) {
    setTopic(t.name);
    setToolName(t.name);
    setToolSlug(t.slug);
    setShowToolPicker(false);
    setToolSearch('');
  }

  return (
    <div style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #1a0533 0%, #0d1b4b 50%, #001a2d 100%)',
        borderRadius: 20, padding: '28px 28px 24px', marginBottom: 24,
        border: '1px solid rgba(168,85,247,0.2)', position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: -40, right: -40, width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle, rgba(168,85,247,0.15) 0%, transparent 70%)' }} />
        <div style={{ position: 'relative' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 10 }}>
            <div style={{ fontSize: 36 }}>🎬</div>
            <div>
              <h2 style={{ color: '#fff', fontSize: 24, fontWeight: 800, margin: 0, letterSpacing: '-0.02em' }}>AI Video Studio</h2>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, margin: 0, marginTop: 2 }}>
                Generate trending-topic videos · Motion graphics · Synth music · 100% free
              </p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {['✅ AI Script', '🎵 Synth Music', '✨ Motion Text', '🎨 Gradient BG', '📱 16:9 Preview'].map(f => (
              <span key={f} style={{ background: 'rgba(168,85,247,0.15)', border: '1px solid rgba(168,85,247,0.3)', borderRadius: 999, padding: '3px 10px', fontSize: 12, color: '#c084fc', fontWeight: 600 }}>{f}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Input form */}
      <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #e5e7eb', padding: '24px', marginBottom: 20, boxShadow: '0 1px 4px rgba(0,0,0,0.05)' }}>
        <h3 style={{ margin: '0 0 16px', fontWeight: 700, color: '#111', fontSize: 16 }}>🎯 Configure Your Video</h3>

        {/* Topic row */}
        <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#6b7280', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Video Topic / Tool Name *
        </label>
        <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
          <input type="text" value={topic} onChange={e => setTopic(e.target.value)}
            placeholder="e.g. PDF Compressor, Image Background Remover, AI Image Generator..."
            style={{ flex: 1, border: '2px solid #e5e7eb', borderRadius: 10, padding: '10px 14px', fontSize: 14, outline: 'none' }}
            onFocus={e => (e.target.style.borderColor = '#a855f7')}
            onBlur={e => (e.target.style.borderColor = '#e5e7eb')}
          />
          <button onClick={() => setShowToolPicker(!showToolPicker)} style={{
            background: '#f3f4f6', border: '2px solid #e5e7eb', borderRadius: 10,
            padding: '10px 14px', fontSize: 13, cursor: 'pointer', color: '#374151', fontWeight: 600, whiteSpace: 'nowrap',
          }}>
            🔧 Pick Tool
          </button>
        </div>

        {/* Tool picker dropdown */}
        {showToolPicker && (
          <div style={{ background: '#f9fafb', border: '1px solid #e5e7eb', borderRadius: 12, padding: 14, marginBottom: 16 }}>
            <input type="text" value={toolSearch} onChange={e => setToolSearch(e.target.value)}
              placeholder="Search tools..." autoFocus
              style={{ width: '100%', border: '1.5px solid #d1d5db', borderRadius: 8, padding: '8px 12px', marginBottom: 10, fontSize: 13, boxSizing: 'border-box' }}
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 6, maxHeight: 220, overflowY: 'auto' }}>
              {filteredTools.map(t => (
                <button key={t.slug} onClick={() => selectTool(t)} style={{
                  background: '#fff', border: '1px solid #e5e7eb', borderRadius: 8,
                  padding: '8px 10px', fontSize: 12, cursor: 'pointer', textAlign: 'left',
                  color: '#374151', transition: 'all 0.1s',
                }}
                onMouseEnter={e => { (e.target as HTMLElement).style.background = '#f3e8ff'; (e.target as HTMLElement).style.borderColor = '#a855f7'; }}
                onMouseLeave={e => { (e.target as HTMLElement).style.background = '#fff'; (e.target as HTMLElement).style.borderColor = '#e5e7eb'; }}
                >
                  <div style={{ fontWeight: 600 }}>{t.name}</div>
                  <div style={{ color: '#9ca3af', fontSize: 11 }}>{t.categoryName}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Optional overrides */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20 }}>
          <div>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#6b7280', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Tool Display Name</label>
            <input type="text" value={toolName} onChange={e => setToolName(e.target.value)}
              placeholder="Auto-filled from topic"
              style={{ width: '100%', border: '2px solid #e5e7eb', borderRadius: 10, padding: '9px 12px', fontSize: 13, boxSizing: 'border-box' }}
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#6b7280', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Tool URL Slug</label>
            <input type="text" value={toolSlug} onChange={e => setToolSlug(e.target.value)}
              placeholder="e.g. pdf-compressor"
              style={{ width: '100%', border: '2px solid #e5e7eb', borderRadius: 10, padding: '9px 12px', fontSize: 13, boxSizing: 'border-box' }}
            />
          </div>
        </div>

        <button onClick={onGenerate} disabled={loading || !topic.trim()} style={{
          width: '100%', padding: '15px',
          background: loading || !topic.trim()
            ? 'rgba(168,85,247,0.3)'
            : 'linear-gradient(135deg, #7c3aed 0%, #a855f7 50%, #ec4899 100%)',
          border: 'none', borderRadius: 12,
          color: loading || !topic.trim() ? 'rgba(255,255,255,0.5)' : '#fff',
          fontSize: 16, fontWeight: 800, cursor: loading || !topic.trim() ? 'not-allowed' : 'pointer',
          boxShadow: loading || !topic.trim() ? 'none' : '0 8px 32px rgba(168,85,247,0.4)',
          transition: 'all 0.2s', letterSpacing: '0.02em',
        }}>
          {loading ? (
            <span>🔄 AI is writing your video script... hold tight</span>
          ) : (
            <span>🎬 Generate Video Script &amp; Preview</span>
          )}
        </button>
        <p style={{ fontSize: 12, color: '#9ca3af', textAlign: 'center', margin: '10px 0 0' }}>
          Uses Gemini AI · Copyright-free · No file saved · 100% browser-based
        </p>
      </div>

      {/* Error */}
      {error && (
        <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 12, padding: '14px 16px', marginBottom: 16, color: '#dc2626', fontSize: 14 }}>
          ❌ {error}
        </div>
      )}

      {/* Video preview + info */}
      {script && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 20, alignItems: 'start' }}>
          {/* Player */}
          <div>
            <div style={{ marginBottom: 14 }}>
              <h3 style={{ margin: '0 0 4px', fontWeight: 800, fontSize: 18, color: '#111' }}>{script.videoTitle}</h3>
              <p style={{ margin: 0, color: '#6b7280', fontSize: 13 }}>For: {script.targetAudience} · {script.totalDuration}s · {script.scenes?.length} scenes</p>
            </div>
            <VideoPlayer script={script} clips={clips} />
          </div>

          {/* Script sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {/* Scene list */}
            <div style={{ background: '#fff', borderRadius: 14, border: '1px solid #e5e7eb', padding: 16, boxShadow: '0 1px 4px rgba(0,0,0,0.05)' }}>
              <h4 style={{ margin: '0 0 12px', fontSize: 13, fontWeight: 700, color: '#374151', textTransform: 'uppercase', letterSpacing: '0.05em' }}>📋 Scene Breakdown</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {script.scenes?.map((scene, i) => (
                  <div key={i} style={{ background: '#f9fafb', borderRadius: 10, padding: '10px 12px', borderLeft: '3px solid #a855f7' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 3 }}>
                      <span style={{ fontSize: 11, fontWeight: 700, color: '#7c3aed', textTransform: 'uppercase' }}>Scene {i + 1} · {scene.type}</span>
                      <span style={{ fontSize: 11, color: '#9ca3af' }}>{scene.duration}s</span>
                    </div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: '#111' }}>{scene.emojiAccent} {scene.headline}</div>
                    {scene.subtext && <div style={{ fontSize: 12, color: '#6b7280', marginTop: 2 }}>{scene.subtext}</div>}
                  </div>
                ))}
              </div>
            </div>

            {/* Voiceover */}
            <div style={{ background: '#faf5ff', borderRadius: 14, border: '1px solid #e9d5ff', padding: 16 }}>
              <h4 style={{ margin: '0 0 8px', fontSize: 13, fontWeight: 700, color: '#7c3aed', textTransform: 'uppercase', letterSpacing: '0.05em' }}>🎤 Voiceover Script</h4>
              <p style={{ fontSize: 13, color: '#4b5563', lineHeight: 1.6, margin: 0 }}>{script.voiceoverScript}</p>
            </div>

            {/* Hashtags */}
            <div style={{ background: '#f0fdf4', borderRadius: 14, border: '1px solid #bbf7d0', padding: 14 }}>
              <h4 style={{ margin: '0 0 8px', fontSize: 13, fontWeight: 700, color: '#16a34a', textTransform: 'uppercase', letterSpacing: '0.05em' }}>🏷️ Hashtags</h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {script.hashtags?.map((h, i) => (
                  <span key={i} style={{ background: '#dcfce7', borderRadius: 999, padding: '3px 10px', fontSize: 12, color: '#166534', fontWeight: 600 }}>{h}</span>
                ))}
              </div>
            </div>

            {/* Info note */}
            <div style={{ background: '#eff6ff', borderRadius: 12, border: '1px solid #bfdbfe', padding: 12 }}>
              <p style={{ margin: 0, fontSize: 12, color: '#1d4ed8', lineHeight: 1.5 }}>
                <strong>💡 How to use:</strong> Press Play to preview with synth music &amp; motion effects. Copy the voiceover script for TTS tools. Use hashtags for social posting.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
