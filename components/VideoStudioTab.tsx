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

interface ToolEntry {
  name: string;
  slug: string;
  desc: string;
  isLive: boolean;
  badge?: string;
  keyword?: string;
  categoryName: string;
  categoryColor: string;
  emoji: string;
}

// ─── Category emoji map ───────────────────────────────────────────────────────
const CATEGORY_EMOJI: Record<string, string> = {
  'image-tools': '🖼️',
  'seo-tools': '🔍',
  'pdf-tools': '📄',
  'developer-tools': '💻',
  'text-tools': '📝',
  'converter-tools': '🔄',
  'color-tools': '🎨',
  'video-tools': '🎬',
  'audio-tools': '🎵',
  'ai-tools': '🤖',
  'social-media-tools': '📱',
  'business-tools': '💼',
  'math-tools': '🔢',
  'security-tools': '🔐',
  'qr-tools': '📷',
};

// ─── Tool-related emoji by category ──────────────────────────────────────────
const CATEGORY_FLOATING_EMOJIS: Record<string, string[]> = {
  'image-tools':    ['🖼️','✨','🎨','📸','🌟','💎','🔥'],
  'seo-tools':      ['🔍','📈','🎯','💡','⚡','🏆','🚀'],
  'pdf-tools':      ['📄','📋','💾','⚡','🗂️','📊','🔖'],
  'developer-tools':['💻','⚡','🛠️','🔧','🚀','⚙️','🎯'],
  'text-tools':     ['📝','✍️','💡','📚','🔤','✨','🎯'],
  'converter-tools':['🔄','⚡','🎯','💡','🔀','✨','🌟'],
  'color-tools':    ['🎨','🌈','✨','💎','🖌️','🌟','💫'],
  'video-tools':    ['🎬','🎥','📹','🌟','🎞️','⚡','🔥'],
  'audio-tools':    ['🎵','🎶','🎤','🔊','🎧','⚡','🌟'],
  'ai-tools':       ['🤖','💡','⚡','🚀','🌟','🧠','✨'],
  'default':        ['⚡','🚀','✨','💡','🎯','🌟','💎'],
};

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

// ─── Tool helpers ─────────────────────────────────────────────────────────────
function getAllLiveTools(): ToolEntry[] {
  return categories.flatMap(cat =>
    cat.tools
      .filter(t => t.isLive)
      .map(t => ({
        ...t,
        categoryName: cat.name,
        categoryColor: cat.color,
        emoji: CATEGORY_EMOJI[cat.slug] || '⚡',
      }))
  );
}

function pickRandomTool(tools: ToolEntry[]): ToolEntry {
  return tools[Math.floor(Math.random() * tools.length)];
}

function getFloatingEmojis(categorySlug: string): string[] {
  return CATEGORY_FLOATING_EMOJIS[categorySlug] || CATEGORY_FLOATING_EMOJIS['default'];
}

// ─── Web Audio synth helpers ──────────────────────────────────────────────────
function createAudioContext(): AudioContext | null {
  try { return new (window.AudioContext || (window as any).webkitAudioContext)(); }
  catch { return null; }
}

function playTone(
  ctx: AudioContext, freq: number, startTime: number,
  duration: number, vol = 0.08, type: OscillatorType = 'sine'
) {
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

/** Drum kick: low-freq sine burst with rapid decay */
function playKick(ctx: AudioContext, startTime: number) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain); gain.connect(ctx.destination);
  osc.type = 'sine';
  osc.frequency.setValueAtTime(160, startTime);
  osc.frequency.exponentialRampToValueAtTime(40, startTime + 0.12);
  gain.gain.setValueAtTime(0.55, startTime);
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.25);
  osc.start(startTime); osc.stop(startTime + 0.3);
}

/** Hi-hat: filtered noise burst */
function playHiHat(ctx: AudioContext, startTime: number, vol = 0.08) {
  const bufSize = Math.floor(ctx.sampleRate * 0.05);
  const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < bufSize; i++) data[i] = (Math.random() * 2 - 1);
  const src = ctx.createBufferSource(); src.buffer = buf;
  const filter = ctx.createBiquadFilter();
  filter.type = 'highpass'; filter.frequency.value = 8000;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(vol, startTime);
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.05);
  src.connect(filter); filter.connect(gain); gain.connect(ctx.destination);
  src.start(startTime); src.stop(startTime + 0.06);
}

/** Bass line: low sawtooth notes */
function playBass(ctx: AudioContext, freq: number, startTime: number, duration: number) {
  playTone(ctx, freq, startTime, duration, 0.12, 'sawtooth');
  // sub-octave sine
  playTone(ctx, freq / 2, startTime, duration * 0.8, 0.07, 'sine');
}

/** High-energy synth music with drums, bass, and melody — UNIQUE PER CATEGORY */
function generateMusicTrack(ctx: AudioContext, mood: string, durationSec: number, categorySlug = '') {
  const now = ctx.currentTime;

  // ── Per-category unique scales + BPM + instruments ─────────────────────────
  const categoryProfiles: Record<string, {
    scale: number[]; bpm: number; waveform: OscillatorType;
    hasDrums: boolean; hasHiHat: boolean; hasBass: boolean; melodyVol: number;
  }> = {
    'image-tools':     { scale: [261,311,370,440,523,622,740], bpm: 120, waveform: 'triangle', hasDrums: true,  hasHiHat: true,  hasBass: true,  melodyVol: 0.055 },
    'seo-tools':       { scale: [220,262,330,392,440,523,659], bpm: 108, waveform: 'sine',     hasDrums: true,  hasHiHat: false, hasBass: true,  melodyVol: 0.045 },
    'pdf-tools':       { scale: [196,247,294,370,494,587,740], bpm: 96,  waveform: 'triangle', hasDrums: false, hasHiHat: false, hasBass: true,  melodyVol: 0.05  },
    'developer-tools': { scale: [330,392,494,587,659,784,880], bpm: 140, waveform: 'sawtooth', hasDrums: true,  hasHiHat: true,  hasBass: true,  melodyVol: 0.04  },
    'text-tools':      { scale: [262,294,349,392,440,494,587], bpm: 100, waveform: 'sine',     hasDrums: false, hasHiHat: false, hasBass: false, melodyVol: 0.05  },
    'video-tools':     { scale: [293,370,440,554,659,784,932], bpm: 128, waveform: 'sawtooth', hasDrums: true,  hasHiHat: true,  hasBass: true,  melodyVol: 0.05  },
    'audio-tools':     { scale: [220,262,330,415,494,622,740], bpm: 110, waveform: 'sine',     hasDrums: true,  hasHiHat: true,  hasBass: true,  melodyVol: 0.06  },
    'color-tools':     { scale: [261,329,392,494,659,784,987], bpm: 115, waveform: 'triangle', hasDrums: false, hasHiHat: true,  hasBass: false, melodyVol: 0.055 },
    'converter-tools': { scale: [246,294,370,440,587,698,880], bpm: 118, waveform: 'triangle', hasDrums: true,  hasHiHat: false, hasBass: true,  melodyVol: 0.05  },
    'ai-tools':        { scale: [277,370,494,587,740,880,1109],bpm: 130, waveform: 'sawtooth', hasDrums: true,  hasHiHat: true,  hasBass: true,  melodyVol: 0.045 },
    'random-tools':    { scale: [262,330,415,523,659,831,1047],bpm: 135, waveform: 'sawtooth', hasDrums: true,  hasHiHat: true,  hasBass: true,  melodyVol: 0.05  },
  };

  // mood overrides
  const moodScales: Record<string, number[]> = {
    upbeat:       [261,329,392,523,659,784],
    motivational: [220,277,330,440,554,659],
    energetic:    [330,392,494,587,698,880],
    calm:         [196,247,294,370,440,494],
    corporate:    [262,330,392,494,587,740],
  };

  const profile = categoryProfiles[categorySlug];
  const scale   = profile?.scale ?? moodScales[mood] ?? moodScales['upbeat'];
  const bpm     = profile?.bpm ?? ((mood === 'energetic' || mood === 'upbeat') ? 128 : 100);
  const wave    = profile?.waveform ?? 'triangle';
  const beat    = 60 / bpm;

  // ── Melody ────────────────────────────────────────────────────────────────
  const mVol = profile?.melodyVol ?? 0.05;
  // Use a more interesting melodic pattern (not just sequential)
  const melodicPattern = [0,2,4,3,2,0,1,4,2,0,4,2]; // index into scale
  for (let i = 0; i * beat < durationSec; i++) {
    const idx = melodicPattern[i % melodicPattern.length];
    const note = scale[idx % scale.length];
    // Vary octave occasionally for interest
    const octave = (i % 8 === 0) ? 2 : 1;
    playTone(ctx, note * octave, now + i * beat, beat * 0.7, mVol, wave);
  }

  // ── Arpeggiated chords (unique to each category via timing) ──────────────
  const arpInterval = beat * (profile?.bpm && profile.bpm > 120 ? 0.25 : 0.5);
  const arpChord = [scale[0], scale[2], scale[4], scale[2]];
  for (let t = 0; t < durationSec; t += arpInterval) {
    const idx = Math.floor(t / arpInterval) % arpChord.length;
    playTone(ctx, arpChord[idx], now + t, arpInterval * 0.8, 0.025, 'sine');
  }

  // ── Pad chords ────────────────────────────────────────────────────────────
  for (let t = 0; t < durationSec; t += beat * 4) {
    const chord = [scale[0], scale[2], scale[4]];
    chord.forEach(f => playTone(ctx, f, now + t, beat * 3.5, 0.018, 'sine'));
  }

  // ── Drums + hi-hat (only for categories that have them) ──────────────────
  if (profile?.hasDrums ?? true) {
    for (let t = 0; t < durationSec; t += beat) {
      playKick(ctx, now + t);
      // Snare on 2 & 4
      if (Math.round(t / beat) % 2 === 1) {
        playHiHat(ctx, now + t + beat * 0.5, 0.12);
      }
    }
  }
  if (profile?.hasHiHat ?? true) {
    for (let t = 0; t < durationSec; t += beat * 0.5) {
      playHiHat(ctx, now + t, 0.04);
    }
  }

  // ── Bass ──────────────────────────────────────────────────────────────────
  if (profile?.hasBass ?? true) {
    // Walking bass pattern (unique per category via scale)
    const bassPattern = [0, 4, 2, 5, 1, 3, 4, 0];
    for (let i = 0; i * beat * 2 < durationSec; i++) {
      const bIdx = bassPattern[i % bassPattern.length];
      const bassNote = scale[bIdx % scale.length] / 2;
      playBass(ctx, bassNote, now + i * beat * 2, beat * 1.7);
    }
  }

  // ── Unique riser every 8 bars (frequency sweep up) ───────────────────────
  for (let t = beat * 8; t < durationSec; t += beat * 16) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(200, now + t - beat * 2);
    osc.frequency.linearRampToValueAtTime(800, now + t);
    gain.gain.setValueAtTime(0, now + t - beat * 2);
    gain.gain.linearRampToValueAtTime(0.04, now + t - beat * 0.5);
    gain.gain.linearRampToValueAtTime(0, now + t);
    osc.start(now + t - beat * 2);
    osc.stop(now + t + 0.1);
  }
}

function playWhoosh(ctx: AudioContext) {
  const bufferSize = ctx.sampleRate * 0.15;
  const buf = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
  const src = ctx.createBufferSource(); src.buffer = buf;
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass'; filter.frequency.value = 2000;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.3, ctx.currentTime);
  gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.15);
  src.connect(filter); filter.connect(gain); gain.connect(ctx.destination);
  src.start(); src.stop(ctx.currentTime + 0.15);
}

// ─── Canvas helpers ───────────────────────────────────────────────────────────
function wrapText(
  ctx: CanvasRenderingContext2D, text: string,
  x: number, y: number, maxWidth: number, lineHeight: number
): number {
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

function drawGradientBg(
  ctx: CanvasRenderingContext2D, w: number, h: number,
  c1: string, c2: string, t: number
) {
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

function drawParticles(
  ctx: CanvasRenderingContext2D, w: number, h: number,
  accent: string, t: number, count = 20
) {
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

function drawGlowCircle(
  ctx: CanvasRenderingContext2D, cx: number, cy: number,
  r: number, glow: string, t: number
) {
  const pulse = r + Math.sin(t * 2) * 15;
  const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, pulse);
  grad.addColorStop(0, glow);
  grad.addColorStop(1, 'transparent');
  ctx.fillStyle = grad; ctx.fillRect(cx - pulse, cy - pulse, pulse * 2, pulse * 2);
}

/** Draw animated grid lines in background */
function drawGrid(
  ctx: CanvasRenderingContext2D, w: number, h: number,
  accent: string, t: number
) {
  const spacing = 50;
  const offset = (t * 12) % spacing;
  ctx.save();
  ctx.strokeStyle = hexToRgba(accent, 0.06);
  ctx.lineWidth = 1;
  // vertical
  for (let x = -spacing + offset; x < w + spacing; x += spacing) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
  }
  // horizontal
  for (let y = -spacing + offset; y < h + spacing; y += spacing) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
  }
  ctx.restore();
}

/** Draw floating emoji particles */
function drawFloatingEmojis(
  ctx: CanvasRenderingContext2D, w: number, h: number,
  emojis: string[], t: number
) {
  ctx.save();
  ctx.textAlign = 'center';
  for (let i = 0; i < emojis.length; i++) {
    const seed = i * 137.5;
    const x = ((w * 0.1 + (w * 0.8 * ((seed * 0.618) % 1))) + Math.sin(t * 0.4 + i) * 20 + w) % w;
    const y = ((h * 0.05 + (h * 0.85 * ((seed * 0.382) % 1))) + Math.cos(t * 0.3 + i * 1.3) * 15 + h) % h;
    const alpha = 0.12 + Math.abs(Math.sin(t * 0.5 + i * 0.7)) * 0.18;
    const size = 18 + Math.sin(t * 0.8 + i) * 4;
    ctx.globalAlpha = alpha;
    ctx.font = `${size}px serif`;
    ctx.fillText(emojis[i % emojis.length], x, y);
  }
  ctx.restore();
}

/** Draw animated progress ring */
function drawProgressRing(
  ctx: CanvasRenderingContext2D, cx: number, cy: number,
  r: number, progress: number, accent: string, t: number
) {
  ctx.save();
  ctx.lineWidth = 3;
  // Track
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.strokeStyle = hexToRgba(accent, 0.2);
  ctx.stroke();
  // Fill (animated)
  const angle = -Math.PI / 2;
  const end = angle + (Math.PI * 2 * Math.min(progress + Math.sin(t) * 0.05, 1));
  ctx.beginPath();
  ctx.arc(cx, cy, r, angle, end);
  ctx.strokeStyle = hexToRgba(accent, 0.8);
  ctx.shadowColor = accent;
  ctx.shadowBlur = 8;
  ctx.stroke();
  ctx.restore();
}

/** Draw scanline overlay */
function drawScanlines(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.save();
  ctx.globalAlpha = 0.04;
  for (let y = 0; y < h; y += 3) {
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, y, w, 1);
  }
  ctx.restore();
}

/** Draw neon border around canvas */
function drawNeonBorder(
  ctx: CanvasRenderingContext2D, w: number, h: number,
  accent: string, t: number
) {
  const pulse = 0.5 + Math.abs(Math.sin(t * 1.2)) * 0.5;
  ctx.save();
  ctx.strokeStyle = accent;
  ctx.lineWidth = 3;
  ctx.shadowColor = accent;
  ctx.shadowBlur = 18 * pulse;
  ctx.globalAlpha = 0.6 + pulse * 0.4;
  ctx.strokeRect(2, 2, w - 4, h - 4);
  ctx.restore();
}

/** Draw QUICKTOOLIFY.COM branding strip at top */
function drawLogoStrip(ctx: CanvasRenderingContext2D, w: number) {
  const h = 28;
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, '#4c1d95');
  grad.addColorStop(0.5, '#7c3aed');
  grad.addColorStop(1, '#6d28d9');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
  ctx.font = 'bold 13px "Arial", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(255,255,255,0.95)';
  ctx.shadowColor = 'rgba(168,85,247,0.8)';
  ctx.shadowBlur = 6;
  ctx.fillText('⚡ QUICKTOOLIFY.COM  —  240+ FREE AI TOOLS  —  NO SIGNUP', w / 2, 19);
  ctx.shadowBlur = 0;
}

/** Animated counter (e.g. "240+" counting up) */
function getCounterValue(target: number, elapsed: number, duration: number): number {
  const p = Math.min(elapsed / duration, 1);
  const eased = 1 - Math.pow(1 - p, 3);
  return Math.floor(eased * target);
}

// ─── Professional YouTube Thumbnail (landscape 1280×720) ─────────────────────
function drawThumbnailFrame(
  ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement,
  tool: { name: string; emoji: string; categoryName: string; slug?: string } | null,
  theme: ReturnType<typeof getTheme>
) {
  const W = canvas.width, H = canvas.height;
  const toolName = tool?.name || 'QuickToolify Tool';
  const accent   = theme.accent;

  // ── 1. Rich background: radial spotlight + dark vignette ──────────────────
  ctx.fillStyle = '#070010';
  ctx.fillRect(0, 0, W, H);

  // Diagonal split — left side bright, right dark
  const diagGrad = ctx.createLinearGradient(0, 0, W * 0.65, H);
  diagGrad.addColorStop(0, '#1a0040');
  diagGrad.addColorStop(0.5, '#0a001f');
  diagGrad.addColorStop(1, '#000008');
  ctx.fillStyle = diagGrad;
  ctx.fillRect(0, 0, W, H);

  // Big spotlight glow from top-left
  const spot1 = ctx.createRadialGradient(W * 0.3, H * 0.2, 0, W * 0.3, H * 0.2, W * 0.7);
  spot1.addColorStop(0, hexToRgba(accent, 0.22));
  spot1.addColorStop(0.4, hexToRgba(accent, 0.06));
  spot1.addColorStop(1, 'transparent');
  ctx.fillStyle = spot1;
  ctx.fillRect(0, 0, W, H);

  // Secondary warm glow bottom-right
  const spot2 = ctx.createRadialGradient(W * 0.85, H * 0.85, 0, W * 0.85, H * 0.85, W * 0.5);
  spot2.addColorStop(0, 'rgba(255,140,0,0.18)');
  spot2.addColorStop(1, 'transparent');
  ctx.fillStyle = spot2;
  ctx.fillRect(0, 0, W, H);

  // ── 2. Diagonal accent stripe across middle ───────────────────────────────
  ctx.save();
  ctx.globalAlpha = 0.12;
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.moveTo(0, H * 0.35);
  ctx.lineTo(W, H * 0.15);
  ctx.lineTo(W, H * 0.62);
  ctx.lineTo(0, H * 0.82);
  ctx.closePath();
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.restore();

  // ── 3. Fine grid texture ───────────────────────────────────────────────────
  ctx.save();
  ctx.globalAlpha = 0.06;
  ctx.strokeStyle = accent;
  ctx.lineWidth = 0.5;
  for (let x = 0; x < W; x += 50) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
  }
  for (let y = 0; y < H; y += 50) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
  }
  ctx.globalAlpha = 1;
  ctx.restore();

  // ── 4. LEFT column — SHOCKING price badge + rupee visual ──────────────────
  // Big "₹0" in huge yellow — the money hook
  ctx.save();
  ctx.font = 'bold 110px "Arial Black", "Impact", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillStyle = '#ffd700';
  ctx.shadowColor = 'rgba(255,215,0,0.6)';
  ctx.shadowBlur = 30;
  ctx.fillText('₹0', W * 0.04, H * 0.58);
  ctx.shadowBlur = 0;
  ctx.restore();

  // Strikethrough "₹999" above
  ctx.save();
  ctx.font = 'bold 38px "Arial Black", sans-serif';
  ctx.fillStyle = '#ff4444';
  ctx.textAlign = 'left';
  ctx.fillText('₹999/mo', W * 0.04, H * 0.34);
  // Red strikethrough line
  const stWidth = ctx.measureText('₹999/mo').width;
  ctx.strokeStyle = '#ff4444';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(W * 0.04, H * 0.34 - 14);
  ctx.lineTo(W * 0.04 + stWidth, H * 0.34 - 14);
  ctx.stroke();
  ctx.restore();

  // "vs FREE" below the ₹0
  ctx.save();
  ctx.font = 'bold 22px "Arial Black", sans-serif';
  ctx.fillStyle = '#10b981';
  ctx.textAlign = 'left';
  ctx.fillText('→  COMPLETELY FREE', W * 0.04, H * 0.7);
  ctx.restore();

  // ── 5. RIGHT column — Tool name (HUGE, takes up 60% width) ────────────────
  const maxW    = W * 0.58;
  const nameLen = toolName.length;
  const nameSize = nameLen > 25 ? 58 : nameLen > 18 ? 70 : nameLen > 12 ? 82 : 96;

  // Shadow / outline layers
  ctx.save();
  ctx.font      = `bold ${nameSize}px "Arial Black", "Impact", sans-serif`;
  ctx.textAlign = 'right';

  // Black outline (thick)
  ctx.strokeStyle  = 'rgba(0,0,0,0.95)';
  ctx.lineWidth    = 14;
  ctx.lineJoin     = 'round';
  ctx.strokeText(toolName, W * 0.97, H * 0.5, maxW);

  // Gold/white gradient fill
  const nameGrad = ctx.createLinearGradient(W * 0.38, H * 0.25, W * 0.38, H * 0.65);
  nameGrad.addColorStop(0, '#ffffff');
  nameGrad.addColorStop(0.45, '#ffe066');
  nameGrad.addColorStop(1, '#ff9800');
  ctx.fillStyle   = nameGrad;
  ctx.shadowColor = '#ff9800';
  ctx.shadowBlur  = 22;
  ctx.fillText(toolName, W * 0.97, H * 0.5, maxW);
  ctx.shadowBlur  = 0;
  ctx.restore();

  // ── 6. Top-left — "FREE FOREVER" pill (hot pink, bold) ───────────────────
  ctx.save();
  const pill1W = 220, pill1H = 48, pill1X = 18, pill1Y = 18;
  const p1g = ctx.createLinearGradient(pill1X, pill1Y, pill1X + pill1W, pill1Y);
  p1g.addColorStop(0, '#ff0080');
  p1g.addColorStop(1, '#ff4500');
  ctx.fillStyle = p1g;
  ctx.shadowColor = '#ff0080';
  ctx.shadowBlur  = 16;
  ctx.beginPath();
  if (typeof ctx.roundRect === 'function') ctx.roundRect(pill1X, pill1Y, pill1W, pill1H, 24);
  else ctx.rect(pill1X, pill1Y, pill1W, pill1H);
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.font      = 'bold 22px "Arial Black", sans-serif';
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.fillText('🔥 FREE FOREVER', pill1X + pill1W / 2, pill1Y + 32);
  ctx.restore();

  // ── 7. Top-right — "NO SIGNUP" pill (green, trustworthy) ─────────────────
  ctx.save();
  const pill2W = 190, pill2H = 48, pill2X = W - 208, pill2Y = 18;
  ctx.fillStyle = '#00c853';
  ctx.shadowColor = '#00c853';
  ctx.shadowBlur  = 14;
  ctx.beginPath();
  if (typeof ctx.roundRect === 'function') ctx.roundRect(pill2X, pill2Y, pill2W, pill2H, 24);
  else ctx.rect(pill2X, pill2Y, pill2W, pill2H);
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.font      = 'bold 20px "Arial Black", sans-serif';
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.fillText('✅ NO SIGNUP', pill2X + pill2W / 2, pill2Y + 32);
  ctx.restore();

  // ── 8. Middle left — Emoji (big, animated feel with shadow) ──────────────
  if (tool?.emoji) {
    ctx.save();
    ctx.font         = '88px serif';
    ctx.textAlign    = 'left';
    ctx.shadowColor  = accent;
    ctx.shadowBlur   = 24;
    ctx.fillText(tool.emoji, W * 0.04, H * 0.92);
    ctx.shadowBlur   = 0;
    ctx.restore();
  }

  // ── 9. Bottom bar — quicktoolify branding ────────────────────────────────
  const barH = 52, barY = H - barH;
  const barGrad = ctx.createLinearGradient(0, barY, W, barY);
  barGrad.addColorStop(0, '#4f0090');
  barGrad.addColorStop(0.5, '#7c3aed');
  barGrad.addColorStop(1, '#4f0090');
  ctx.fillStyle = barGrad;
  ctx.fillRect(0, barY, W, barH);

  // Glowing top edge on bar
  ctx.save();
  ctx.strokeStyle = accent;
  ctx.lineWidth   = 2;
  ctx.shadowColor = accent;
  ctx.shadowBlur  = 8;
  ctx.beginPath();
  ctx.moveTo(0, barY); ctx.lineTo(W, barY);
  ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.restore();

  ctx.font      = 'bold 22px "Arial Black", sans-serif';
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.fillText('⚡ quicktoolify.com  —  240+ Free AI Tools  —  India\'s #1 Free Tool Platform', W / 2, barY + 34);

  // ── 10. Star rating bottom-right corner ──────────────────────────────────
  ctx.save();
  ctx.font      = '20px serif';
  ctx.textAlign = 'right';
  ctx.fillStyle = '#ffd700';
  ctx.fillText('★★★★★', W - 20, H - barH - 14);
  ctx.font      = 'bold 14px "Arial", sans-serif';
  ctx.fillStyle = 'rgba(255,255,255,0.7)';
  ctx.fillText('4.9 • 12K+ reviews', W - 20, H - barH - 34);
  ctx.restore();

  // ── 11. "WATCH NOW →" arrow CTA ───────────────────────────────────────────
  ctx.save();
  ctx.font      = 'bold 18px "Arial Black", sans-serif';
  ctx.textAlign = 'right';
  ctx.fillStyle = '#fffde7';
  ctx.shadowColor = '#000';
  ctx.shadowBlur  = 4;
  ctx.fillText('▶  WATCH NOW', W * 0.97, H - barH - 60);
  ctx.shadowBlur  = 0;
  ctx.restore();

  // Progress bar at 0
  ctx.fillStyle = accent + '55';
  ctx.fillRect(0, H - 4, W, 4);
}

// ─── Website mockup drawer — shows fake browser with quicktoolify.com ─────────
function drawWebsiteMockup(
  ctx: CanvasRenderingContext2D, W: number, H: number,
  toolSlug: string, toolName: string, accent: string, t: number, progress: number
) {
  const mW = W * 0.78, mH = H * 0.55;
  const mX = (W - mW) / 2, mY = H * 0.24;
  const rounding = 12;

  // Shadow
  ctx.save();
  ctx.shadowColor = accent;
  ctx.shadowBlur = 24 + Math.sin(t * 2) * 6;

  // Browser chrome bg
  ctx.beginPath();
  if (typeof ctx.roundRect === 'function') ctx.roundRect(mX, mY, mW, mH, rounding);
  else ctx.rect(mX, mY, mW, mH);
  ctx.fillStyle = '#1e1e2e';
  ctx.fill();
  ctx.shadowBlur = 0;

  // Browser toolbar
  const tbH = 32;
  ctx.fillStyle = '#2d2d3f';
  ctx.beginPath();
  if (typeof ctx.roundRect === 'function') ctx.roundRect(mX, mY, mW, tbH, [rounding, rounding, 0, 0]);
  else ctx.rect(mX, mY, mW, tbH);
  ctx.fill();

  // Traffic-light dots
  [[mX+12,'#ff5f57'],[mX+26,'#febc2e'],[mX+40,'#28c840']].forEach(([x, c]) => {
    ctx.beginPath(); ctx.arc(x as number, mY + tbH/2, 6, 0, Math.PI*2);
    ctx.fillStyle = c as string; ctx.fill();
  });

  // URL bar
  const urlBarW = mW * 0.55, urlBarX = mX + mW/2 - urlBarW/2, urlBarY = mY + 6, urlBarH = 20;
  ctx.fillStyle = '#3a3a52';
  ctx.beginPath();
  if (typeof ctx.roundRect === 'function') ctx.roundRect(urlBarX, urlBarY, urlBarW, urlBarH, 4);
  else ctx.rect(urlBarX, urlBarY, urlBarW, urlBarH);
  ctx.fill();
  ctx.font = '11px monospace';
  ctx.fillStyle = '#a0a0c0';
  ctx.textAlign = 'center';
  ctx.fillText(`quicktoolify.com/tools/${toolSlug}`, mX + mW/2, urlBarY + 14);

  // Website content area
  const cX = mX, cY = mY + tbH, cW = mW, cH = mH - tbH;

  // Site header bar
  ctx.fillStyle = '#7c3aed';
  ctx.fillRect(cX, cY, cW, 36);
  ctx.font = 'bold 14px "Arial", sans-serif';
  ctx.fillStyle = '#fff';
  ctx.textAlign = 'left';
  ctx.fillText('⚡ QuickToolify', cX + 14, cY + 23);
  ctx.font = '11px "Arial", sans-serif';
  ctx.fillStyle = 'rgba(255,255,255,0.7)';
  const navItems = ['Tools', 'Categories', 'Blog', 'Free'];
  navItems.forEach((item, i) => ctx.fillText(item, cX + mW - 180 + i * 44, cY + 23));

  // Hero section
  ctx.fillStyle = 'linear-gradient(#0d1117,#1a0533)';
  ctx.fillStyle = '#0d1117';
  ctx.fillRect(cX, cY + 36, cW, cH - 36);

  // Breadcrumb
  ctx.font = '10px "Arial", sans-serif';
  ctx.fillStyle = accent + '99';
  ctx.textAlign = 'left';
  ctx.fillText(`Home > Tools > ${toolName}`, cX + 14, cY + 56);

  // Tool title on page
  const titleSize = toolName.length > 20 ? 18 : 22;
  ctx.font = `bold ${titleSize}px "Arial Black", "Arial", sans-serif`;
  ctx.fillStyle = '#ffffff';
  ctx.shadowColor = accent; ctx.shadowBlur = 8;
  ctx.fillText(toolName, cX + 14, cY + 80);
  ctx.shadowBlur = 0;

  // Free badge
  const bX = cX + 14, bY = cY + 88, bW = 90, bH = 20;
  ctx.fillStyle = '#10b981';
  ctx.beginPath();
  if (typeof ctx.roundRect === 'function') ctx.roundRect(bX, bY, bW, bH, 10);
  else ctx.rect(bX, bY, bW, bH);
  ctx.fill();
  ctx.font = 'bold 11px "Arial", sans-serif';
  ctx.fillStyle = '#fff'; ctx.textAlign = 'center';
  ctx.fillText('✅ 100% FREE', bX + bW/2, bY + 13);

  ctx.fillStyle = '#f59e0b';
  ctx.beginPath();
  if (typeof ctx.roundRect === 'function') ctx.roundRect(bX + 96, bY, 80, bH, 10);
  else ctx.rect(bX + 96, bY, 80, bH);
  ctx.fill();
  ctx.font = 'bold 11px "Arial", sans-serif';
  ctx.fillStyle = '#000'; ctx.textAlign = 'center';
  ctx.fillText('NO SIGNUP', bX + 136, bY + 13);

  // Upload / tool area
  const uploadY = cY + 118, uploadH = cH - 130;
  const uploadX = cX + 14, uploadW = cW - 28;
  ctx.strokeStyle = accent + '55';
  ctx.lineWidth = 2;
  ctx.setLineDash([6,4]);
  ctx.strokeRect(uploadX, uploadY, uploadW, Math.min(uploadH, 60));
  ctx.setLineDash([]);

  // Animated "loading" bar inside upload area
  const loadW = uploadW * Math.min(1, progress * 1.2);
  ctx.fillStyle = accent + '33';
  ctx.fillRect(uploadX, uploadY, uploadW, Math.min(uploadH, 60));
  ctx.fillStyle = accent + '99';
  ctx.fillRect(uploadX, uploadY, loadW, Math.min(uploadH, 60));

  ctx.font = '12px "Arial", sans-serif';
  ctx.fillStyle = '#ffffff88'; ctx.textAlign = 'center';
  const loadPct = Math.min(100, Math.floor(progress * 120));
  ctx.fillText(
    loadPct < 100 ? `📁 Drop file here or click to upload (${loadPct}%)` : '✅ Done! Click Download',
    cX + mW/2, uploadY + 34
  );

  // Stars rating
  ctx.font = '12px serif'; ctx.fillStyle = '#f59e0b'; ctx.textAlign = 'left';
  ctx.fillText('★★★★★', cX + 14, cY + cH - 12);
  ctx.font = '11px "Arial"'; ctx.fillStyle = '#ffffff66';
  ctx.fillText(' 4.9  (12,847 reviews)', cX + 75, cY + cH - 12);

  ctx.restore();
}

// ─── Scene renderer ────────────────────────────────────────────────────────────
function renderScene(
  ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement,
  scene: VideoScene, theme: ReturnType<typeof getTheme>,
  progress: number,
  globalTime: number,
  floatingEmojis: string[],
  toolSlug = '',
  toolName = '',
  format: '16:9' | '9:16' = '16:9'
) {
  const W = canvas.width, H = canvas.height;
  const bgVariantFn = BG_VARIANTS[scene.bgVariant] || BG_VARIANTS['dark'];
  const [c1, c2] = bgVariantFn(theme);
  const isDark = scene.bgVariant === 'dark' || scene.bgVariant === 'brand';
  const textColor = isDark ? '#ffffff' : '#1a1a2e';
  const subColor = isDark ? 'rgba(255,255,255,0.75)' : 'rgba(26,26,46,0.7)';

  // Background
  drawGradientBg(ctx, W, H, c1, c2, globalTime);

  // Grid
  if (isDark) drawGrid(ctx, W, H, theme.accent, globalTime);

  // Light bg: add subtle white overlay for readability
  if (!isDark) {
    ctx.fillStyle = 'rgba(255,255,255,0.15)';
    ctx.fillRect(0, 0, W, H);
  }

  // Floating emoji particles (skip on light scenes)
  if (isDark) drawFloatingEmojis(ctx, W, H, floatingEmojis, globalTime);

  // Dot particles (skip on light scenes)
  if (isDark) drawParticles(ctx, W, H, theme.accent, globalTime, 18);

  // Glow orbs
  drawGlowCircle(ctx, W * 0.15, H * 0.2, 80, theme.glow, globalTime);
  drawGlowCircle(ctx, W * 0.85, H * 0.8, 60, theme.glow, globalTime + 1);

  // Progress rings on corners (decorative)
  drawProgressRing(ctx, 50, H - 50, 28, progress, theme.accent, globalTime);
  drawProgressRing(ctx, W - 50, H - 50, 28, progress, theme.accent, globalTime + 0.5);

  // Scanlines
  drawScanlines(ctx, W, H);

  // Neon border
  drawNeonBorder(ctx, W, H, theme.accent, globalTime);

  // Logo strip at top
  drawLogoStrip(ctx, W);

  // ── For DEMO scenes: show website mockup ────────────────────────────────
  if ((scene.type === 'demo' || scene.type === 'social-proof') && toolSlug) {
    drawWebsiteMockup(ctx, W, H, toolSlug, toolName || scene.headline, theme.accent, globalTime, progress);
    // Draw a dark overlay so text still reads well
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
  }

  // Animation offset
  let tx = 0, ty = 0, scale = 1, opacity = 1;

  if (progress < 0.12) {
    const p = progress / 0.12;
    switch (scene.animation) {
      case 'slide-left':  tx = (1 - p) * -80; opacity = p; break;
      case 'slide-right': tx = (1 - p) * 80;  opacity = p; break;
      case 'slide-up':    ty = (1 - p) * 60;  opacity = p; break;
      case 'fade-up':     ty = (1 - p) * 40;  opacity = p; break;
      case 'zoom-in':     scale = 0.7 + p * 0.3; opacity = p; break;
      case 'pulse':       scale = 0.85 + p * 0.15; opacity = p; break;
      default:            opacity = p;
    }
  } else if (progress > 0.88) {
    const p = (progress - 0.88) / 0.12;
    opacity = 1 - p;
    ty = -p * 20;
  }

  if (scene.animation === 'pulse' && progress > 0.12 && progress < 0.88) {
    scale = 1 + Math.sin(globalTime * 3) * 0.015;
  }

  ctx.save();
  ctx.globalAlpha = Math.max(0, Math.min(1, opacity));
  ctx.translate(W / 2 + tx, H / 2 + ty);
  ctx.scale(scale, scale);
  ctx.translate(-W / 2, -H / 2);

  // Emoji accent (bouncing)
  if (scene.emojiAccent) {
    const emojiY = format === '9:16'
      ? H * 0.28 + Math.sin(globalTime * 2) * 5
      : H * 0.22 + Math.sin(globalTime * 2) * 5;
    const emojiSize = format === '9:16' ? 80 : 54;
    ctx.font = `${emojiSize + Math.sin(globalTime * 1.5) * 3}px serif`;
    ctx.textAlign = 'center';
    ctx.fillText(scene.emojiAccent, W / 2, emojiY);
  }

  // Scene type badge
  const badge = scene.type.toUpperCase().replace(/-/g, ' ');
  ctx.font = 'bold 13px "Arial", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = theme.accent + 'cc';
  ctx.fillText(badge, W / 2, H * 0.3);

  // Headline
  const hSize = format === '9:16'
    ? (scene.headline.length > 22 ? 44 : scene.headline.length > 14 ? 52 : 60)
    : (scene.headline.length > 22 ? 36 : scene.headline.length > 14 ? 44 : 52);
  const hMaxWidth = format === '9:16' ? W * 0.9 : W * 0.88;
  const hY = format === '9:16' ? H * 0.40 : H * 0.36;
  ctx.font = `bold ${hSize}px "Arial Black", "Arial", sans-serif`;
  ctx.textAlign = 'center';
  ctx.fillStyle = textColor;
  if (isDark) { ctx.shadowColor = theme.accent; ctx.shadowBlur = 18; }
  wrapText(ctx, scene.headline, W / 2, hY, hMaxWidth, hSize * 1.2);
  ctx.shadowBlur = 0;

  // Subtext
  if (scene.subtext) {
    const subtextY = format === '9:16' ? H * 0.58 : H * 0.56;
    ctx.font = `${format === '9:16' ? 26 : 22}px "Arial", sans-serif`;
    ctx.fillStyle = subColor;
    wrapText(ctx, scene.subtext, W / 2, subtextY, W * 0.85, format === '9:16' ? 38 : 33);
  }

  // Body text with counter animation
  if (scene.bodyText) {
    const lines = scene.bodyText.split('\n');
    ctx.font = `${format === '9:16' ? 20 : 17}px "Arial", sans-serif`;
    ctx.fillStyle = isDark ? 'rgba(255,255,255,0.65)' : 'rgba(26,26,46,0.6)';
    const bodyStartY = format === '9:16' ? H * 0.68 : H * 0.65;
    lines.forEach((line, i) => {
      // Animate any number followed by + (e.g. "240+")
      const animLine = line.replace(/(\d+)\+/g, (_m, n) => {
        const target = parseInt(n, 10);
        const counted = getCounterValue(target, globalTime, 1.5);
        return `${counted}+`;
      });
      ctx.fillText(animLine.trim(), W / 2, bodyStartY + i * 28);
    });
  }

  // CTA button
  if (scene.cta) {
    const btnW = format === '9:16' ? 320 : 280;
    const btnH = 52;
    const btnX = W / 2 - btnW / 2;
    const btnY = format === '9:16' ? H * 0.80 : H * 0.76;
    const pulse = 1 + Math.sin(globalTime * 3) * 0.04;
    ctx.save();
    ctx.translate(W / 2, btnY + btnH / 2);
    ctx.scale(pulse, pulse);
    ctx.translate(-W / 2, -(btnY + btnH / 2));
    const btnGrad = ctx.createLinearGradient(btnX, btnY, btnX + btnW, btnY);
    btnGrad.addColorStop(0, theme.accent); btnGrad.addColorStop(1, '#ffffff22');
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') ctx.roundRect(btnX, btnY, btnW, btnH, 26);
    else ctx.rect(btnX, btnY, btnW, btnH);
    ctx.fillStyle = btnGrad; ctx.fill();
    ctx.font = 'bold 17px "Arial", sans-serif';
    ctx.fillStyle = '#fff'; ctx.textAlign = 'center';
    ctx.fillText('🎯 Try Free at QuickToolify', W / 2, btnY + 33);
    ctx.restore();
  }

  // Bottom branding (below CTA zone)
  ctx.font = '12px "Arial", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = isDark ? 'rgba(255,255,255,0.28)' : 'rgba(0,0,0,0.22)';
  ctx.fillText('quicktoolify.com — 240+ Free Tools, No Signup', W / 2, H * 0.93);

  // Progress bar
  ctx.fillStyle = theme.accent + '55';
  ctx.fillRect(0, H - 4, W, 4);
  ctx.fillStyle = theme.accent;
  ctx.fillRect(0, H - 4, W * progress, 4);

  ctx.restore();
}

// ─── VideoPlayer component ────────────────────────────────────────────────────
function VideoPlayer({
  script, clips, selectedTool, autoPlay = false, onVideoEnd,
}: {
  script: VideoScript;
  clips: string[];
  selectedTool: ToolEntry | null;
  autoPlay?: boolean;
  onVideoEnd?: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const [playing, setPlaying] = useState(false);
  const [currentScene, setCurrentScene] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [format, setFormat] = useState<'16:9' | '9:16'>('9:16'); // Default: vertical for Shorts
  const pauseOffsetRef = useRef<number>(0);
  const theme = getTheme(script.backgroundTheme || 'purple-blue');

  const scenes = script.scenes || [];
  const totalDuration = scenes.reduce((s, sc) => s + sc.duration, 0);
  const floatingEmojis = getFloatingEmojis(
    selectedTool ? categories.find(c => c.name === selectedTool.categoryName)?.slug || 'default' : 'default'
  );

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
    renderScene(ctx, canvas, scene, theme, sceneProgress, elapsedSec, floatingEmojis, selectedTool?.slug || '', selectedTool?.name || '', format);
  }, [getSceneAt, theme, totalDuration, floatingEmojis, format]);

  // Draw thumbnail on mount
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    drawThumbnailFrame(ctx, canvas, selectedTool, theme);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Auto-play if requested — use ref to avoid stale closure
  const playRef = useRef(play);
  useEffect(() => { playRef.current = play; }, [play]);

  useEffect(() => {
    if (autoPlay) {
      // Wait for canvas to render, then start playing
      const timer = setTimeout(() => playRef.current(), 1000);
      return () => clearTimeout(timer);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // run once on mount

  const stop = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    audioCtxRef.current?.close().catch(() => {});
    audioCtxRef.current = null;
    setPlaying(false);
    pauseOffsetRef.current = 0;
    setElapsed(0);
    setCurrentScene(0);
    // Redraw thumbnail
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) drawThumbnailFrame(ctx, canvas, selectedTool, theme);
    }
  }, [selectedTool, theme]);

  const play = useCallback(() => {
    if (playing) return;
    const audioCtx = createAudioContext();
    audioCtxRef.current = audioCtx;
    if (audioCtx) generateMusicTrack(audioCtx, script.musicMood || 'upbeat', totalDuration, selectedTool?.categoryName?.toLowerCase().replace(/\s+/g, '-') || '');
    setPlaying(true);
    const wallStart = performance.now() - pauseOffsetRef.current * 1000;
    let prevSceneIdx = -1;

    function loop() {
      const el = (performance.now() - wallStart) / 1000;
      setElapsed(Math.min(el, totalDuration));
      draw(el);
      const { sceneIdx } = getSceneAt(el);
      if (sceneIdx !== prevSceneIdx && audioCtx) {
        playWhoosh(audioCtx); prevSceneIdx = sceneIdx;
      }
      if (el >= totalDuration) { stop(); onVideoEnd?.(); return; }
      rafRef.current = requestAnimationFrame(loop);
    }
    rafRef.current = requestAnimationFrame(loop);
  }, [playing, script.musicMood, totalDuration, draw, getSceneAt, stop, onVideoEnd]);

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

  return (
    <div style={{
      background: '#0a0a12', borderRadius: 16, overflow: 'hidden',
      boxShadow: `0 0 60px ${theme.glow}, 0 0 0 2px ${theme.accent}44`,
    }}>
      {/* Hidden trigger — fires when video ends, starts recording in ExportPanel */}
      <button id="auto-record-trigger" style={{ display: 'none' }} aria-hidden="true" />
      {/* Format toggle — 9:16 default, 16:9 optional */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px 0', background: '#0a0a12' }}>
        <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', fontWeight: 600 }}>
          {format === '9:16' ? '📱 SHORTS / REELS (Default)' : '📺 LANDSCAPE (Optional)'}
        </span>
        <button
          onClick={() => setFormat(f => f === '16:9' ? '9:16' : '16:9')}
          style={{
            background: format === '9:16' ? 'rgba(168,85,247,0.2)' : 'rgba(255,255,255,0.08)',
            border: `1px solid ${format === '9:16' ? theme.accent : 'rgba(255,255,255,0.15)'}`,
            borderRadius: 8, padding: '5px 12px', color: '#e5e7eb',
            cursor: 'pointer', fontSize: 12, fontWeight: 700,
          }}
        >
          {format === '9:16' ? '📱 9:16 Vertical' : '📺 16:9 Horizontal'}
          <span style={{ marginLeft: 6, opacity: 0.5, fontSize: 10 }}>Switch</span>
        </button>
      </div>
      <div style={{ position: 'relative' }}>
        <canvas
          ref={canvasRef}
          width={format === '16:9' ? 800 : 450}
          height={format === '16:9' ? 450 : 800}
          style={{ width: '100%', display: 'block', aspectRatio: format === '16:9' ? '16/9' : '9/16' }}
        />
        {!playing && (
          <button onClick={play} style={{
            position: 'absolute', bottom: 12, right: 12, background: 'transparent',
            border: 'none', cursor: 'pointer', padding: 0,
          }}>
            <div style={{
              width: 52, height: 52, borderRadius: '50%', background: theme.accent,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: `0 0 20px ${theme.glow}`,
            }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="white"><path d="M8 5v14l11-7z"/></svg>
            </div>
          </button>
        )}
      </div>
      <div style={{ padding: '12px 16px', background: '#111118' }}>
        <input type="range" min={0} max={totalDuration} step={0.1} value={elapsed}
          onChange={e => seek(parseFloat(e.target.value))}
          style={{ width: '100%', accentColor: theme.accent, marginBottom: 10, cursor: 'pointer' }}
        />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: 10 }}>
            {!playing
              ? <button onClick={play} style={{ background: theme.accent, border: 'none', borderRadius: 8, padding: '8px 18px', color: '#fff', fontWeight: 700, cursor: 'pointer', fontSize: 14 }}>▶ Play</button>
              : <button onClick={pause} style={{ background: '#374151', border: 'none', borderRadius: 8, padding: '8px 18px', color: '#fff', fontWeight: 700, cursor: 'pointer', fontSize: 14 }}>⏸ Pause</button>
            }
            <button onClick={stop} style={{ background: '#1f2937', border: 'none', borderRadius: 8, padding: '8px 14px', color: '#9ca3af', cursor: 'pointer', fontSize: 14 }}>⏹ Stop</button>
          </div>
          <div style={{ color: '#6b7280', fontSize: 13, fontFamily: 'monospace' }}>
            {elapsed.toFixed(1)}s / {totalDuration}s · Scene {currentScene + 1}/{scenes.length}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── YouTube Thumbnail Canvas (1280×720) — Professional Design ───────────────
function ThumbnailCanvas({ tool, theme }: {
  tool: ToolEntry | null;
  theme: ReturnType<typeof getTheme>;
}) {
  const hzRef  = useRef<HTMLCanvasElement>(null); // 1280×720 landscape
  const vtRef  = useRef<HTMLCanvasElement>(null); // 1080×1920 vertical (Shorts/Reels)
  const [mode, setMode] = useState<'landscape' | 'vertical'>('landscape');

  // ── Draw landscape thumbnail ──────────────────────────────────────────────
  function drawLandscape(canvas: HTMLCanvasElement) {
    const ctx = canvas.getContext('2d'); if (!ctx) return;
    const W = 1280, H = 720;
    const toolName = tool?.name || 'QuickToolify Tool';

    // ── BG: dark purple with diagonal light leak ──────────────────────────
    ctx.fillStyle = '#060010'; ctx.fillRect(0, 0, W, H);

    // Diagonal warm gradient (left bright, right dark)
    const diagGrad = ctx.createLinearGradient(0, 0, W * 0.7, H);
    diagGrad.addColorStop(0, '#1e004a');
    diagGrad.addColorStop(0.55, '#0c001e');
    diagGrad.addColorStop(1, '#00000f');
    ctx.fillStyle = diagGrad; ctx.fillRect(0, 0, W, H);

    // Top-left spotlight
    const s1 = ctx.createRadialGradient(W*0.28, H*0.18, 0, W*0.28, H*0.18, W*0.65);
    s1.addColorStop(0, hexToRgba(theme.accent, 0.25));
    s1.addColorStop(0.5, hexToRgba(theme.accent, 0.06));
    s1.addColorStop(1, 'transparent');
    ctx.fillStyle = s1; ctx.fillRect(0, 0, W, H);

    // Bottom-right warm orange glow
    const s2 = ctx.createRadialGradient(W*0.88, H*0.88, 0, W*0.88, H*0.88, W*0.45);
    s2.addColorStop(0, 'rgba(255,120,0,0.2)');
    s2.addColorStop(1, 'transparent');
    ctx.fillStyle = s2; ctx.fillRect(0, 0, W, H);

    // Diagonal accent band
    ctx.save(); ctx.globalAlpha = 0.1; ctx.fillStyle = theme.accent;
    ctx.beginPath();
    ctx.moveTo(0, H*0.3); ctx.lineTo(W, H*0.1);
    ctx.lineTo(W, H*0.65); ctx.lineTo(0, H*0.85);
    ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1; ctx.restore();

    // Fine grid
    ctx.save(); ctx.globalAlpha = 0.055; ctx.strokeStyle = theme.accent; ctx.lineWidth = 0.5;
    for (let x = 0; x < W; x += 60) { ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,H); ctx.stroke(); }
    for (let y = 0; y < H; y += 60) { ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(W,y); ctx.stroke(); }
    ctx.globalAlpha = 1; ctx.restore();

    // ── LEFT SIDE: Money hook ─────────────────────────────────────────────
    // Strikethrough price
    ctx.save();
    ctx.font = 'bold 58px "Arial Black", Impact, sans-serif';
    ctx.fillStyle = '#ff4444'; ctx.textAlign = 'left';
    const priceTxt = '₹999/mo'; ctx.fillText(priceTxt, 60, H*0.33);
    const pW = ctx.measureText(priceTxt).width;
    ctx.strokeStyle = '#ff2222'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(60, H*0.33-20); ctx.lineTo(60+pW, H*0.33-20); ctx.stroke();
    ctx.restore();

    // Big ₹0 — the hero element
    ctx.save();
    ctx.font = 'bold 180px "Arial Black", Impact, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillStyle = '#ffd700'; ctx.shadowColor = 'rgba(255,215,0,0.7)'; ctx.shadowBlur = 40;
    ctx.fillText('₹0', 50, H*0.78);
    ctx.shadowBlur = 0; ctx.restore();

    // "FOREVER FREE" below
    ctx.save();
    ctx.font = 'bold 28px "Arial Black", sans-serif';
    ctx.fillStyle = '#10b981'; ctx.textAlign = 'left';
    ctx.fillText('✓ FOREVER FREE', 60, H*0.88);
    ctx.restore();

    // Vertical divider line
    ctx.save();
    const divX = W * 0.38;
    const divGrad = ctx.createLinearGradient(divX, H*0.1, divX, H*0.9);
    divGrad.addColorStop(0, 'transparent');
    divGrad.addColorStop(0.3, hexToRgba(theme.accent, 0.8));
    divGrad.addColorStop(0.7, hexToRgba(theme.accent, 0.8));
    divGrad.addColorStop(1, 'transparent');
    ctx.strokeStyle = divGrad; ctx.lineWidth = 3;
    ctx.shadowColor = theme.accent; ctx.shadowBlur = 12;
    ctx.beginPath(); ctx.moveTo(divX, H*0.1); ctx.lineTo(divX, H*0.9); ctx.stroke();
    ctx.shadowBlur = 0; ctx.restore();

    // ── RIGHT SIDE: Tool name — THE STAR ─────────────────────────────────
    const rX = W * 0.42, rW = W * 0.55;
    const nLen = toolName.length;
    const nSize = nLen > 28 ? 72 : nLen > 20 ? 86 : nLen > 14 ? 100 : 118;

    // Multi-pass text for depth: drop-shadow → outline → gradient fill
    ctx.save();
    ctx.font = `bold ${nSize}px "Arial Black", Impact, sans-serif`;
    ctx.textAlign = 'left';

    // Pass 1: deep shadow
    ctx.fillStyle = 'rgba(0,0,0,0.9)';
    ctx.fillText(toolName, rX + 8, H*0.54 + 8, rW);

    // Pass 2: thick black outline
    ctx.strokeStyle = '#000'; ctx.lineWidth = 16; ctx.lineJoin = 'round';
    ctx.strokeText(toolName, rX, H*0.54, rW);

    // Pass 3: gradient fill (white → gold → orange)
    const tg = ctx.createLinearGradient(rX, H*0.28, rX, H*0.58);
    tg.addColorStop(0, '#ffffff');
    tg.addColorStop(0.4, '#ffe44d');
    tg.addColorStop(1, '#ff8c00');
    ctx.fillStyle = tg;
    ctx.shadowColor = '#ff8c00'; ctx.shadowBlur = 30;
    ctx.fillText(toolName, rX, H*0.54, rW);
    ctx.shadowBlur = 0; ctx.restore();

    // Tool category pill
    if (tool?.categoryName) {
      ctx.save();
      ctx.font = 'bold 24px "Arial", sans-serif'; ctx.textAlign = 'left';
      const catPW = ctx.measureText(tool.categoryName).width + 36;
      const catGrad = ctx.createLinearGradient(rX, H*0.6, rX+catPW, H*0.6);
      catGrad.addColorStop(0, hexToRgba(theme.accent, 0.3));
      catGrad.addColorStop(1, hexToRgba(theme.accent, 0.15));
      ctx.fillStyle = catGrad;
      ctx.beginPath();
      if (typeof ctx.roundRect === 'function') ctx.roundRect(rX, H*0.61, catPW, 38, 19);
      else ctx.rect(rX, H*0.61, catPW, 38);
      ctx.fill();
      ctx.strokeStyle = hexToRgba(theme.accent, 0.7); ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = '#fff';
      ctx.fillText(tool.categoryName, rX + 18, H*0.61 + 26);
      ctx.restore();
    }

    // Benefit line
    ctx.save();
    ctx.font = 'bold 30px "Arial", sans-serif'; ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(255,255,255,0.82)';
    ctx.fillText('No Signup  •  No Watermark  •  Instant', rX, H*0.75);
    ctx.restore();

    // ── TOP BADGES ────────────────────────────────────────────────────────
    // "🔥 FREE FOREVER" — hot pink pill
    ctx.save();
    const fp1g = ctx.createLinearGradient(30, 28, 260, 28);
    fp1g.addColorStop(0, '#ff0080'); fp1g.addColorStop(1, '#ff4500');
    ctx.fillStyle = fp1g; ctx.shadowColor = '#ff0080'; ctx.shadowBlur = 18;
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') ctx.roundRect(28, 26, 230, 56, 28);
    else ctx.rect(28, 26, 230, 56);
    ctx.fill(); ctx.shadowBlur = 0;
    ctx.font = 'bold 26px "Arial Black", sans-serif'; ctx.fillStyle = '#fff'; ctx.textAlign = 'center';
    ctx.fillText('🔥 FREE FOREVER', 143, 62);
    ctx.restore();

    // "✅ NO SIGNUP" — green pill
    ctx.save();
    ctx.fillStyle = '#00b341'; ctx.shadowColor = '#00e05a'; ctx.shadowBlur = 14;
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') ctx.roundRect(W-268, 26, 240, 56, 28);
    else ctx.rect(W-268, 26, 240, 56);
    ctx.fill(); ctx.shadowBlur = 0;
    ctx.font = 'bold 26px "Arial Black", sans-serif'; ctx.fillStyle = '#fff'; ctx.textAlign = 'center';
    ctx.fillText('✅ NO SIGNUP', W-148, 62);
    ctx.restore();

    // Emoji (large, bottom-left area)
    if (tool?.emoji) {
      ctx.font = '110px serif';
      ctx.textAlign = 'left';
      ctx.shadowColor = theme.accent; ctx.shadowBlur = 30;
      ctx.fillText(tool.emoji, 60, H*0.68);
      ctx.shadowBlur = 0;
    }

    // ── BOTTOM BAR ────────────────────────────────────────────────────────
    const bBarY = H - 62;
    const bBarGrad = ctx.createLinearGradient(0, bBarY, W, bBarY);
    bBarGrad.addColorStop(0, '#3b0082'); bBarGrad.addColorStop(0.5, '#6d28d9'); bBarGrad.addColorStop(1, '#3b0082');
    ctx.fillStyle = bBarGrad; ctx.fillRect(0, bBarY, W, 62);
    // glow edge
    ctx.save(); ctx.strokeStyle = theme.accent; ctx.lineWidth = 2;
    ctx.shadowColor = theme.accent; ctx.shadowBlur = 10;
    ctx.beginPath(); ctx.moveTo(0,bBarY); ctx.lineTo(W,bBarY); ctx.stroke();
    ctx.shadowBlur = 0; ctx.restore();

    ctx.font = 'bold 27px "Arial Black", sans-serif'; ctx.fillStyle = '#fff'; ctx.textAlign = 'center';
    ctx.fillText('⚡ quicktoolify.com  —  240+ Free AI-Powered Tools  —  India\'s #1 Platform', W/2, bBarY + 40);

    // Star rating
    ctx.font = '22px serif'; ctx.fillStyle = '#ffd700'; ctx.textAlign = 'right';
    ctx.fillText('★★★★★', W-28, bBarY - 14);
    ctx.font = 'bold 16px Arial'; ctx.fillStyle = 'rgba(255,255,255,0.65)';
    ctx.fillText('4.9  •  12,000+ reviews', W-28, bBarY - 34);

    // WATCH NOW arrow
    ctx.font = 'bold 20px "Arial Black", sans-serif'; ctx.fillStyle = '#fffde7';
    ctx.shadowColor = '#000'; ctx.shadowBlur = 5;
    ctx.fillText('▶ WATCH NOW', W-28, bBarY - 60);
    ctx.shadowBlur = 0;

    drawScanlines(ctx, W, H);
  }

  // ── Draw vertical thumbnail (1080×1920) for Shorts/Reels ─────────────────
  function drawVertical(canvas: HTMLCanvasElement) {
    const ctx = canvas.getContext('2d'); if (!ctx) return;
    const W = 1080, H = 1920;
    const toolName = tool?.name || 'QuickToolify Tool';

    // BG
    ctx.fillStyle = '#060010'; ctx.fillRect(0, 0, W, H);
    const vGrad = ctx.createLinearGradient(0, 0, W, H);
    vGrad.addColorStop(0, '#1e004a');
    vGrad.addColorStop(0.5, '#0c001e');
    vGrad.addColorStop(1, '#001020');
    ctx.fillStyle = vGrad; ctx.fillRect(0, 0, W, H);

    // Spotlight
    const sp = ctx.createRadialGradient(W*0.5, H*0.3, 0, W*0.5, H*0.3, W*0.9);
    sp.addColorStop(0, hexToRgba(theme.accent, 0.3));
    sp.addColorStop(0.5, hexToRgba(theme.accent, 0.07));
    sp.addColorStop(1, 'transparent');
    ctx.fillStyle = sp; ctx.fillRect(0, 0, W, H);

    // Grid
    ctx.save(); ctx.globalAlpha = 0.05; ctx.strokeStyle = theme.accent; ctx.lineWidth = 0.5;
    for (let x = 0; x < W; x += 60) { ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,H); ctx.stroke(); }
    for (let y = 0; y < H; y += 60) { ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(W,y); ctx.stroke(); }
    ctx.globalAlpha = 1; ctx.restore();

    // Neon border
    ctx.save(); ctx.strokeStyle = theme.accent; ctx.lineWidth = 8;
    ctx.shadowColor = theme.accent; ctx.shadowBlur = 22; ctx.globalAlpha = 0.7;
    ctx.strokeRect(10, 10, W-20, H-20);
    ctx.shadowBlur = 0; ctx.globalAlpha = 1; ctx.restore();

    // ── Content: stacked vertically ──────────────────────────────────────
    // "🔥 FREE FOREVER" top pill
    ctx.save();
    const pfg = ctx.createLinearGradient(W*0.15, H*0.06, W*0.85, H*0.06);
    pfg.addColorStop(0, '#ff0080'); pfg.addColorStop(1, '#ff4500');
    ctx.fillStyle = pfg; ctx.shadowColor = '#ff0080'; ctx.shadowBlur = 22;
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') ctx.roundRect(W*0.15, H*0.06, W*0.7, 90, 45);
    else ctx.rect(W*0.15, H*0.06, W*0.7, 90);
    ctx.fill(); ctx.shadowBlur = 0;
    ctx.font = 'bold 46px "Arial Black", sans-serif'; ctx.fillStyle = '#fff'; ctx.textAlign = 'center';
    ctx.fillText('🔥 FREE FOREVER', W/2, H*0.06 + 60);
    ctx.restore();

    // Emoji (huge)
    ctx.font = '220px serif'; ctx.textAlign = 'center';
    ctx.shadowColor = theme.accent; ctx.shadowBlur = 40;
    ctx.fillText(tool?.emoji || '⚡', W/2, H*0.32);
    ctx.shadowBlur = 0;

    // Strikethrough price
    ctx.save();
    ctx.font = 'bold 72px "Arial Black", sans-serif'; ctx.fillStyle = '#ff4444'; ctx.textAlign = 'center';
    ctx.fillText('₹999/month', W/2, H*0.41);
    const spW = ctx.measureText('₹999/month').width;
    ctx.strokeStyle = '#ff2222'; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.moveTo(W/2 - spW/2, H*0.41-26); ctx.lineTo(W/2 + spW/2, H*0.41-26); ctx.stroke();
    ctx.restore();

    // "VS" divider
    ctx.font = 'bold 52px "Arial Black", sans-serif'; ctx.fillStyle = 'rgba(255,255,255,0.4)'; ctx.textAlign = 'center';
    ctx.fillText('VS', W/2, H*0.47);

    // ₹0 — massive
    ctx.save();
    ctx.font = 'bold 260px "Arial Black", Impact, sans-serif'; ctx.textAlign = 'center';
    ctx.fillStyle = '#ffd700'; ctx.shadowColor = 'rgba(255,215,0,0.8)'; ctx.shadowBlur = 50;
    ctx.strokeStyle = '#000'; ctx.lineWidth = 20; ctx.lineJoin = 'round';
    ctx.strokeText('₹0', W/2, H*0.59);
    ctx.fillText('₹0', W/2, H*0.59);
    ctx.shadowBlur = 0; ctx.restore();

    // Tool name
    const vtNameSize = toolName.length > 24 ? 76 : toolName.length > 16 ? 90 : 106;
    ctx.save();
    ctx.font = `bold ${vtNameSize}px "Arial Black", sans-serif`;
    ctx.textAlign = 'center';
    ctx.strokeStyle = '#000'; ctx.lineWidth = 14; ctx.lineJoin = 'round';
    ctx.strokeText(toolName, W/2, H*0.69, W*0.9);
    const tg2 = ctx.createLinearGradient(0, H*0.6, 0, H*0.72);
    tg2.addColorStop(0, '#ffffff'); tg2.addColorStop(0.5, '#ffe44d'); tg2.addColorStop(1, '#ff8c00');
    ctx.fillStyle = tg2; ctx.shadowColor = '#ff8c00'; ctx.shadowBlur = 28;
    ctx.fillText(toolName, W/2, H*0.69, W*0.9);
    ctx.shadowBlur = 0; ctx.restore();

    // Benefits list
    ['✅ No Signup Required', '✅ No Watermark', '✅ Instant Results', '✅ 100% Private & Safe'].forEach((line, i) => {
      ctx.font = 'bold 42px "Arial", sans-serif'; ctx.fillStyle = 'rgba(255,255,255,0.88)'; ctx.textAlign = 'center';
      ctx.fillText(line, W/2, H*0.75 + i*56);
    });

    // "NO SIGNUP" green pill
    ctx.save();
    ctx.fillStyle = '#00b341'; ctx.shadowColor = '#00e05a'; ctx.shadowBlur = 18;
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') ctx.roundRect(W*0.2, H*0.88, W*0.6, 80, 40);
    else ctx.rect(W*0.2, H*0.88, W*0.6, 80);
    ctx.fill(); ctx.shadowBlur = 0;
    ctx.font = 'bold 40px "Arial Black", sans-serif'; ctx.fillStyle = '#fff'; ctx.textAlign = 'center';
    ctx.fillText('✅ NO SIGNUP NEEDED', W/2, H*0.88 + 52);
    ctx.restore();

    // Stars
    ctx.font = '44px serif'; ctx.fillStyle = '#ffd700'; ctx.textAlign = 'center';
    ctx.fillText('★★★★★', W/2, H*0.928);
    ctx.font = 'bold 30px Arial'; ctx.fillStyle = 'rgba(255,255,255,0.65)';
    ctx.fillText('4.9 out of 5  •  12,000+ Reviews', W/2, H*0.96);

    // Bottom bar
    const vBarY = H - 90;
    const vBarG = ctx.createLinearGradient(0, vBarY, W, vBarY);
    vBarG.addColorStop(0, '#3b0082'); vBarG.addColorStop(0.5, '#6d28d9'); vBarG.addColorStop(1, '#3b0082');
    ctx.fillStyle = vBarG; ctx.fillRect(0, vBarY, W, 90);
    ctx.font = 'bold 34px "Arial Black", sans-serif'; ctx.fillStyle = '#fff'; ctx.textAlign = 'center';
    ctx.fillText('⚡ quicktoolify.com  —  240+ Free AI Tools', W/2, vBarY + 56);

    drawScanlines(ctx, W, H);
  }

  useEffect(() => {
    if (hzRef.current) drawLandscape(hzRef.current);
    if (vtRef.current) drawVertical(vtRef.current);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tool, theme]);

  function downloadCanvas(ref: React.RefObject<HTMLCanvasElement>, suffix: string) {
    const canvas = ref.current; if (!canvas) return;
    const link = document.createElement('a');
    link.download = `thumbnail-${tool?.slug || 'quicktoolify'}-${suffix}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }

  const activeRef = mode === 'landscape' ? hzRef : vtRef;
  const activeSuffix = mode === 'landscape' ? '1280x720' : '1080x1920';

  return (
    <div style={{ marginTop: 24 }}>
      {/* Header row */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12, flexWrap: 'wrap', gap: 10 }}>
        <h3 style={{ margin: 0, fontWeight: 800, fontSize: 16, color: '#111' }}>🖼️ YouTube Thumbnail Preview</h3>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          {/* Format toggle */}
          <div style={{ display: 'flex', background: '#f3f4f6', borderRadius: 8, padding: 3 }}>
            {(['landscape','vertical'] as const).map(m => (
              <button key={m} onClick={() => setMode(m)} style={{
                background: mode === m ? '#7c3aed' : 'transparent',
                border: 'none', borderRadius: 6, padding: '5px 14px',
                color: mode === m ? '#fff' : '#374151', fontWeight: 700,
                fontSize: 12, cursor: 'pointer', transition: 'all 0.15s',
              }}>
                {m === 'landscape' ? '📺 16:9' : '📱 9:16'}
              </button>
            ))}
          </div>
          <button onClick={() => downloadCanvas(activeRef, activeSuffix)} style={{
            background: 'linear-gradient(135deg, #7c3aed, #a855f7)',
            border: 'none', borderRadius: 8, padding: '9px 18px',
            color: '#fff', fontWeight: 700, fontSize: 13, cursor: 'pointer',
            boxShadow: '0 4px 14px rgba(168,85,247,0.35)',
          }}>⬇️ Download Thumbnail</button>
        </div>
      </div>

      {/* Canvas previews */}
      <div style={{ borderRadius: 14, overflow: 'hidden', boxShadow: '0 0 40px rgba(168,85,247,0.35)', border: '2px solid rgba(168,85,247,0.3)' }}>
        <canvas ref={hzRef} width={1280} height={720}
          style={{ width: '100%', display: mode === 'landscape' ? 'block' : 'none', aspectRatio: '16/9' }} />
        <canvas ref={vtRef} width={1080} height={1920}
          style={{ width: '100%', display: mode === 'vertical' ? 'block' : 'none', aspectRatio: '9/16', maxHeight: 500, objectFit: 'contain' }} />
      </div>

      <p style={{ fontSize: 12, color: '#9ca3af', margin: '8px 0 0' }}>
        {mode === 'landscape' ? '📺 YouTube Thumbnail — 1280×720px (16:9)' : '📱 Shorts/Reels Cover — 1080×1920px (9:16)'}
        {' '}• Professional clickbait design • Download PNG
      </p>
    </div>
  );
}

// ─── YouTube Description builder ─────────────────────────────────────────────
function buildDescription(script: VideoScript, tool: ToolEntry | null): string {
  const name = tool?.name || script.videoTitle;
  const slug = tool?.slug || '';
  const toolUrl = slug ? `https://www.quicktoolify.com/tools/${slug}` : 'https://www.quicktoolify.com/tools';

  // Build timestamps
  let time = 0;
  const timestamps = script.scenes?.map((s, i) => {
    const mm = String(Math.floor(time / 60)).padStart(2, '0');
    const ss = String(Math.floor(time % 60)).padStart(2, '0');
    const label = `${mm}:${ss} — Scene ${i + 1}: ${s.headline.slice(0, 45)}`;
    time += s.duration;
    return label;
  }) || [];

  const featureLines = [
    '✅ 100% Free — no credit card, no hidden fees',
    '✅ No Signup Required — instant access',
    '✅ No Watermark on output',
    '✅ Files deleted instantly after processing',
    '✅ Works in your browser — no software to install',
    '✅ Lightning-fast results',
  ];

  const tags = script.hashtags?.join(' ') || '#freeonlinetools #quicktoolify #aitools #nodownload';

  return `🎯 ${name} — FREE Online Tool | No Signup • No Watermark • Instant

🔗 Try it FREE: ${toolUrl}
🌐 Website: https://www.quicktoolify.com
🛠️ 240+ Free Tools: https://www.quicktoolify.com/tools
📚 Blog & Tutorials: https://www.quicktoolify.com/blog

─────────────────────────────────────
✨ KEY FEATURES
─────────────────────────────────────
${featureLines.join('\n')}

─────────────────────────────────────
📌 ABOUT THIS TOOL
─────────────────────────────────────
${tool?.desc || `Use ${name} completely free at QuickToolify — no signup, no watermark, instant results.`}

No signup • No watermark • Instant delete • 100% free forever

─────────────────────────────────────
⏱️ TIMESTAMPS
─────────────────────────────────────
${timestamps.join('\n')}

─────────────────────────────────────
🏷️ TAGS
─────────────────────────────────────
${tags} #${slug ? slug.replace(/-/g, '') : 'quicktoolify'} #freetool #onlinetool #nodownload #nosignup

─────────────────────────────────────
👍 If this helped you, LIKE & SUBSCRIBE for more free tools!
📢 Share this video to help others discover free tools.
`;
}

// ─── YouTube Pinned Comment builder ──────────────────────────────────────────
function buildPinnedComment(tool: ToolEntry | null, slug: string): string {
  const toolUrl = slug ? `https://www.quicktoolify.com/tools/${slug}` : 'https://www.quicktoolify.com/tools';
  return `👇 Try this FREE tool instantly — no signup needed!
🔗 ${toolUrl}

⚡ 240+ free AI-powered tools at quicktoolify.com
✅ Instant delete after use • No watermark • Free forever

🌐 Explore all tools → https://www.quicktoolify.com/tools
📚 Blog & guides → https://www.quicktoolify.com/blog`;
}

// ─── CopyBox component ────────────────────────────────────────────────────────
function CopyBox({
  label, icon, value, multiline = false,
}: { label: string; icon: string; value: string; multiline?: boolean }) {
  const [copied, setCopied] = useState(false);

  function handleCopy() {
    navigator.clipboard.writeText(value).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <div style={{
      background: '#fff', borderRadius: 14, border: '1px solid #e5e7eb',
      padding: 16, boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
        <h4 style={{ margin: 0, fontWeight: 700, fontSize: 14, color: '#374151' }}>{icon} {label}</h4>
        <button onClick={handleCopy} style={{
          background: copied ? '#10b981' : 'linear-gradient(135deg,#7c3aed,#a855f7)',
          border: 'none', borderRadius: 8, padding: '6px 14px',
          color: '#fff', fontWeight: 700, fontSize: 12, cursor: 'pointer',
          transition: 'all 0.2s',
        }}>
          {copied ? '✅ Copied!' : '📋 Copy'}
        </button>
      </div>
      {multiline ? (
        <pre style={{
          margin: 0, background: '#f9fafb', borderRadius: 8,
          padding: '12px 14px', fontSize: 12, color: '#374151',
          overflowX: 'auto', whiteSpace: 'pre-wrap', lineHeight: 1.6,
          maxHeight: 260, overflowY: 'auto',
          border: '1px solid #e5e7eb', fontFamily: '"Courier New", monospace',
        }}>
          {value}
        </pre>
      ) : (
        <div style={{
          background: '#f9fafb', borderRadius: 8, padding: '10px 12px',
          fontSize: 13, color: '#374151', lineHeight: 1.6,
          border: '1px solid #e5e7eb',
        }}>
          {value}
        </div>
      )}
    </div>
  );
}

// ─── ToolCard component ───────────────────────────────────────────────────────
function ToolCard({
  tool, onShuffle,
}: { tool: ToolEntry; onShuffle: () => void }) {
  const catColor = tool.categoryColor || '#7c3aed';
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 14,
      background: 'linear-gradient(135deg, #faf5ff, #f3e8ff)',
      border: `2px solid ${catColor}44`,
      borderRadius: 14, padding: '14px 16px',
    }}>
      <div style={{
        width: 52, height: 52, borderRadius: 12, flexShrink: 0,
        background: `${catColor}22`, display: 'flex', alignItems: 'center',
        justifyContent: 'center', fontSize: 26,
        border: `1.5px solid ${catColor}44`,
      }}>
        {tool.emoji}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 800, fontSize: 15, color: '#111', marginBottom: 3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {tool.name}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{
            background: catColor, color: '#fff', borderRadius: 999,
            padding: '2px 10px', fontSize: 10, fontWeight: 700, letterSpacing: '0.04em',
          }}>
            {tool.categoryName}
          </span>
          {tool.badge && (
            <span style={{
              background: tool.badge === 'LIVE' ? '#10b981' : tool.badge === 'NEW' ? '#f59e0b' : '#6b7280',
              color: '#fff', borderRadius: 999, padding: '2px 8px', fontSize: 10, fontWeight: 700,
            }}>
              {tool.badge}
            </span>
          )}
        </div>
      </div>
      <button onClick={onShuffle} title="Pick random tool" style={{
        background: 'linear-gradient(135deg,#7c3aed,#a855f7)',
        border: 'none', borderRadius: 10, padding: '10px 14px',
        color: '#fff', fontWeight: 800, fontSize: 18, cursor: 'pointer',
        boxShadow: '0 4px 12px rgba(168,85,247,0.35)', flexShrink: 0,
        transition: 'transform 0.15s',
      }}
        onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.08) rotate(-8deg)')}
        onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1) rotate(0deg)')}
      >
        🎲
      </button>
    </div>
  );
}

// ─── Export & Publish Panel ───────────────────────────────────────────────────
function ExportPublishPanel({
  script, selectedTool, toolSlug,
}: {
  script: VideoScript;
  selectedTool: ToolEntry | null;
  toolSlug: string;
}) {
  // States
  const [recording, setRecording]     = useState(false);
  const [recordProgress, setRecordProgress] = useState(0);
  const [videoBlob, setVideoBlob]     = useState<Blob | null>(null);
  const [videoUrl, setVideoUrl]       = useState<string | null>(null);
  const [cloudVideoUrl, setCloudVideoUrl]   = useState<string | null>(null);
  const [metaUrl, setMetaUrl]         = useState<string | null>(null);
  const [exporting, setExporting]     = useState(false);
  const [exportDone, setExportDone]   = useState(false);
  const [publishing, setPublishing]   = useState(false);
  const [publishResult, setPublishResult] = useState<{ videoId: string; videoUrl: string } | null>(null);
  const [statusMsg, setStatusMsg]     = useState('');
  const [errorMsg, setErrorMsg]       = useState('');
  const mediaRecRef = useRef<MediaRecorder | null>(null);
  const chunksRef   = useRef<Blob[]>([]);

  // ── Auto-start recording AFTER video finishes (triggered by onVideoEnd) ─
  useEffect(() => {
    const btn = document.getElementById('auto-record-trigger');
    if (!btn) return;
    const handler = () => { setTimeout(() => startRecording(), 500); };
    btn.addEventListener('click', handler);
    return () => btn.removeEventListener('click', handler);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Find the video player canvas — supports both 16:9 and 9:16
  async function startRecording() {
    const canvas = document.querySelector('canvas[width="800"], canvas[width="450"]') as HTMLCanvasElement | null;
    if (!canvas) {
      setErrorMsg('Canvas not found — play the video first to make sure it is rendered');
      return;
    }

    setRecording(true);
    setErrorMsg('');
    setVideoBlob(null);
    setVideoUrl(null);
    setExportDone(false);
    chunksRef.current = [];

    const totalDuration = script.scenes?.reduce((s, sc) => s + sc.duration, 0) || 60;

    try {
      // Capture canvas stream at 30fps
      const stream = (canvas as any).captureStream?.(30) as MediaStream | undefined;
      if (!stream) {
        setErrorMsg('captureStream not supported in this browser. Try Chrome or Edge.');
        setRecording(false);
        return;
      }

      // Pick best supported format
      const mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
        ? 'video/webm;codecs=vp9'
        : MediaRecorder.isTypeSupported('video/webm')
          ? 'video/webm'
          : 'video/mp4';

      const rec = new MediaRecorder(stream, { mimeType, videoBitsPerSecond: 2_500_000 });
      mediaRecRef.current = rec;

      rec.ondataavailable = (e) => { if (e.data.size > 0) chunksRef.current.push(e.data); };

      rec.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: mimeType });
        const url  = URL.createObjectURL(blob);
        setVideoBlob(blob);
        setVideoUrl(url);
        setRecording(false);
        setRecordProgress(100);
        setStatusMsg(`✅ Recording done! ${(blob.size / 1024 / 1024).toFixed(1)}MB — Auto-exporting to Cloudinary...`);
        // Auto-export after recording
        setTimeout(() => autoExport(blob), 500);
      };

      rec.start(1000); // collect data every 1 second

      // Track progress
      const interval = setInterval(() => {
        setRecordProgress(p => Math.min(p + (100 / totalDuration), 99));
      }, 1000);

      // Auto-stop after video duration
      setTimeout(() => {
        clearInterval(interval);
        if (rec.state === 'recording') rec.stop();
      }, (totalDuration + 1) * 1000);

    } catch (err) {
      setErrorMsg(`Recording failed: ${err instanceof Error ? err.message : String(err)}`);
      setRecording(false);
    }
  }

  function stopRecording() {
    if (mediaRecRef.current?.state === 'recording') {
      mediaRecRef.current.stop();
    }
  }

  // ── Convert blob to base64 ─────────────────────────────────────────────
  function blobToBase64(blob: Blob): Promise<string> {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.readAsDataURL(blob);
    });
  }

  // ── Get thumbnail base64 from canvas ──────────────────────────────────
  function getThumbnailBase64(width: number): string | null {
    const canvas = document.querySelector(`canvas[width="${width}"]`) as HTMLCanvasElement | null;
    return canvas ? canvas.toDataURL('image/jpeg', 0.92) : null;
  }

  // ── Auto export + publish chain ───────────────────────────────────────
  async function autoExport(blob: Blob) {
    await exportToCloudinaryWithBlob(blob);
  }

  // ── Export to Cloudinary ───────────────────────────────────────────────
  async function exportToCloudinary() {
    if (!videoBlob) { setErrorMsg('Record the video first'); return; }
    await exportToCloudinaryWithBlob(videoBlob);
  }

  async function exportToCloudinaryWithBlob(blob: Blob) {
    setExporting(true);
    setErrorMsg('');
    setStatusMsg('📤 Uploading to Cloudinary...');

    try {
      const videoBase64 = await blobToBase64(blob);
      const thumbBase64     = getThumbnailBase64(1280) || getThumbnailBase64(800) || '';
      const thumbVertBase64 = getThumbnailBase64(1080) || '';

      const meta = {
        title:           script.videoTitle || `${selectedTool?.name} — Free Tool`,
        description:     buildDescription(script, selectedTool),
        tags:            script.hashtags?.map((h: string) => h.replace('#', '')) || [],
        pinnedComment:   buildPinnedComment(selectedTool, toolSlug),
        hashtags:        script.hashtags || [],
        toolName:        selectedTool?.name || '',
        toolSlug:        toolSlug,
        voiceoverScript: script.voiceoverScript || '',
        timestamps:      script.scenes?.map((s: VideoScene, i: number) => {
          let t = script.scenes.slice(0, i).reduce((a: number, sc: VideoScene) => a + sc.duration, 0);
          const mm = String(Math.floor(t / 60)).padStart(2,'0');
          const ss = String(t % 60).padStart(2,'0');
          return `${mm}:${ss} — ${s.headline}`;
        }) || [],
      };

      const res = await fetch('/api/admin/video-export', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ videoBase64, thumbnailBase64: thumbBase64, thumbnailVertBase64: thumbVertBase64, meta }),
      });

      const data = await res.json();
      if (!data.success) throw new Error(data.message || 'Export failed');

      setCloudVideoUrl(data.assets.videoUrl);
      setMetaUrl(data.assets.metaUrl);
      setExportDone(true);
      setStatusMsg('✅ Saved to Cloudinary! Auto-publishing to YouTube...');
      // Auto-publish immediately after export
      await autoPublish(data.assets.videoUrl);
    } catch (err) {
      setErrorMsg(`Export failed: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setExporting(false);
    }
  }

  // ── Auto-publish after export ─────────────────────────────────────────
  async function autoPublish(videoUrl: string) {
    await publishToYouTubeWithUrl(videoUrl);
  }

  // ── Publish to YouTube ─────────────────────────────────────────────────
  async function publishToYouTube() {
    if (!cloudVideoUrl) { setErrorMsg('Export to Cloudinary first'); return; }
    await publishToYouTubeWithUrl(cloudVideoUrl);
  }

  async function publishToYouTubeWithUrl(videoUrl: string) {
    setPublishing(true);
    setErrorMsg('');
    setStatusMsg('🚀 Publishing to YouTube @QuickToolify...');

    try {
      const res = await fetch('/api/admin/youtube-publish', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          videoUrl,
          // No thumbnail — removed as requested
          title:         script.videoTitle || `${selectedTool?.name} — 100% Free Tool | QuickToolify`,
          description:   buildDescription(script, selectedTool),
          tags:          [...(script.hashtags?.map((h: string) => h.replace('#','')) || []), selectedTool?.name || '', 'quicktoolify', 'free online tools', 'india', 'no signup', 'free forever'],
          categoryId:    '28',
          privacyStatus: 'public',
          pinnedComment: buildPinnedComment(selectedTool, toolSlug),
          madeForKids:   false,
        }),
      });

      const data = await res.json();
      if (!data.success) throw new Error(data.message || 'Publish failed');

      setPublishResult({ videoId: data.videoId, videoUrl: data.videoUrl });
      setStatusMsg(`🎉 Published! youtube.com/watch?v=${data.videoId}`);
    } catch (err) {
      setErrorMsg(`Publish failed: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setPublishing(false);
    }
  }

  // ── Download local video ───────────────────────────────────────────────
  function downloadVideo() {
    if (!videoUrl) return;
    const a = document.createElement('a');
    a.href = videoUrl;
    a.download = `${toolSlug || 'video'}-quicktoolify.webm`;
    a.click();
  }

  return (
    <div style={{
      marginTop: 20,
      background: 'linear-gradient(135deg, #0f0628 0%, #0d1b4b 100%)',
      borderRadius: 16, border: '1px solid rgba(168,85,247,0.25)',
      padding: 20, color: '#fff',
    }}>
      <h3 style={{ margin: '0 0 16px', fontWeight: 800, fontSize: 16, color: '#fff', display: 'flex', alignItems: 'center', gap: 8 }}>
        <span>🚀</span> Export &amp; Publish
      </h3>

      {/* Step indicators */}
      <div style={{ display: 'flex', gap: 4, marginBottom: 18, flexWrap: 'wrap' }}>
        {[
          { n: 1, label: 'Record', done: !!videoBlob },
          { n: 2, label: 'Export', done: exportDone },
          { n: 3, label: 'Publish', done: !!publishResult },
        ].map(({ n, label, done }) => (
          <div key={n} style={{
            display: 'flex', alignItems: 'center', gap: 6,
            background: done ? 'rgba(16,185,129,0.2)' : 'rgba(255,255,255,0.06)',
            border: `1px solid ${done ? '#10b981' : 'rgba(255,255,255,0.12)'}`,
            borderRadius: 999, padding: '4px 12px', fontSize: 12, fontWeight: 700,
          }}>
            <span style={{
              width: 18, height: 18, borderRadius: '50%',
              background: done ? '#10b981' : 'rgba(168,85,247,0.4)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 10, fontWeight: 800,
            }}>
              {done ? '✓' : n}
            </span>
            {label}
          </div>
        ))}
      </div>

      {/* STEP 1: Record */}
      <div style={{ marginBottom: 14, background: 'rgba(255,255,255,0.04)', borderRadius: 10, padding: 14 }}>
        <p style={{ margin: '0 0 10px', fontSize: 13, color: 'rgba(255,255,255,0.7)', fontWeight: 600 }}>
          Step 1: Record video from canvas
        </p>
        <p style={{ margin: '0 0 10px', fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>
          Press Play on the video first, then click Record. The canvas will be captured in real-time.
        </p>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {!recording ? (
            <button onClick={startRecording} disabled={recording} style={{
              background: 'linear-gradient(135deg, #ef4444, #dc2626)',
              border: 'none', borderRadius: 8, padding: '9px 18px',
              color: '#fff', fontWeight: 700, fontSize: 13, cursor: 'pointer',
              boxShadow: '0 4px 14px rgba(239,68,68,0.35)',
            }}>
              🔴 Start Recording
            </button>
          ) : (
            <button onClick={stopRecording} style={{
              background: '#374151', border: 'none', borderRadius: 8,
              padding: '9px 18px', color: '#fff', fontWeight: 700, fontSize: 13, cursor: 'pointer',
            }}>
              ⏹ Stop Recording
            </button>
          )}
          {videoBlob && (
            <button onClick={downloadVideo} style={{
              background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)',
              borderRadius: 8, padding: '9px 14px', color: '#fff', fontWeight: 600, fontSize: 13, cursor: 'pointer',
            }}>
              ⬇️ Download WebM
            </button>
          )}
        </div>
        {recording && (
          <div style={{ marginTop: 10 }}>
            <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: 999, height: 6, overflow: 'hidden' }}>
              <div style={{
                background: 'linear-gradient(90deg, #ef4444, #f97316)',
                height: '100%', width: `${recordProgress}%`, transition: 'width 1s linear',
                borderRadius: 999,
              }} />
            </div>
            <p style={{ margin: '6px 0 0', fontSize: 11, color: '#f87171' }}>
              🔴 Recording... {recordProgress.toFixed(0)}% — Auto-stops when video ends
            </p>
          </div>
        )}
        {videoBlob && (
          <video src={videoUrl || ''} controls style={{ width: '100%', marginTop: 10, borderRadius: 8, maxHeight: 200 }} />
        )}
      </div>

      {/* STEP 2: Export to Cloudinary */}
      <div style={{ marginBottom: 14, background: 'rgba(255,255,255,0.04)', borderRadius: 10, padding: 14 }}>
        <p style={{ margin: '0 0 10px', fontSize: 13, color: 'rgba(255,255,255,0.7)', fontWeight: 600 }}>
          Step 2: Save to Cloudinary + Generate Meta File
        </p>
        <button onClick={exportToCloudinary} disabled={!videoBlob || exporting} style={{
          background: !videoBlob || exporting
            ? 'rgba(255,255,255,0.1)'
            : 'linear-gradient(135deg, #f97316, #fb923c)',
          border: 'none', borderRadius: 8, padding: '9px 18px',
          color: !videoBlob ? 'rgba(255,255,255,0.35)' : '#fff',
          fontWeight: 700, fontSize: 13,
          cursor: !videoBlob || exporting ? 'not-allowed' : 'pointer',
          boxShadow: videoBlob && !exporting ? '0 4px 14px rgba(249,115,22,0.35)' : 'none',
        }}>
          {exporting ? '⏳ Uploading...' : '☁️ Export to Cloudinary'}
        </button>
        {exportDone && (
          <div style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 6 }}>
            {cloudVideoUrl && (
              <a href={cloudVideoUrl} target="_blank" style={{ color: '#10b981', fontSize: 12, wordBreak: 'break-all' }}>
                🎬 Video: {cloudVideoUrl.slice(0, 60)}...
              </a>
            )}
            {metaUrl && (
              <a href={metaUrl} target="_blank" style={{ color: '#a78bfa', fontSize: 12, wordBreak: 'break-all' }}>
                📄 Meta JSON: {metaUrl.slice(0, 60)}...
              </a>
            )}
          </div>
        )}
      </div>

      {/* STEP 3: Publish to YouTube */}
      <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 10, padding: 14 }}>
        <p style={{ margin: '0 0 10px', fontSize: 13, color: 'rgba(255,255,255,0.7)', fontWeight: 600 }}>
          Step 3: Publish to YouTube @QuickToolify
        </p>

        {!process.env.NEXT_PUBLIC_YOUTUBE_CONFIGURED && (
          <div style={{
            background: 'rgba(234,179,8,0.1)', border: '1px solid rgba(234,179,8,0.3)',
            borderRadius: 8, padding: '10px 12px', marginBottom: 12, fontSize: 12, color: '#fbbf24',
          }}>
            ⚙️ YouTube not configured yet.{' '}
            <a href="/api/admin/youtube-auth" target="_blank" style={{ color: '#fde68a', fontWeight: 700 }}>
              Click here to connect YouTube →
            </a>
            <br />After connecting, add <code>YOUTUBE_CLIENT_ID</code>, <code>YOUTUBE_CLIENT_SECRET</code>,{' '}
            <code>YOUTUBE_REFRESH_TOKEN</code>, <code>YOUTUBE_CHANNEL_ID</code> to Vercel env.
          </div>
        )}

        <button onClick={publishToYouTube} disabled={!exportDone || publishing} style={{
          background: !exportDone || publishing
            ? 'rgba(255,255,255,0.1)'
            : 'linear-gradient(135deg, #ff0000, #cc0000)',
          border: 'none', borderRadius: 8, padding: '10px 20px',
          color: !exportDone ? 'rgba(255,255,255,0.35)' : '#fff',
          fontWeight: 800, fontSize: 14,
          cursor: !exportDone || publishing ? 'not-allowed' : 'pointer',
          boxShadow: exportDone && !publishing ? '0 4px 20px rgba(255,0,0,0.4)' : 'none',
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          {publishing
            ? <><span style={{ animation: 'spin 1s linear infinite', display: 'inline-block' }}>🔄</span> Publishing...</>
            : <>▶ Publish to YouTube</>
          }
        </button>

        {publishResult && (
          <div style={{
            marginTop: 14, background: 'rgba(16,185,129,0.15)',
            border: '1px solid rgba(16,185,129,0.3)', borderRadius: 10, padding: 14,
          }}>
            <p style={{ margin: '0 0 8px', fontWeight: 800, fontSize: 15, color: '#10b981' }}>
              🎉 Published to YouTube!
            </p>
            <a href={publishResult.videoUrl} target="_blank" style={{
              color: '#34d399', fontWeight: 700, fontSize: 14,
              textDecoration: 'none', display: 'block', marginBottom: 6,
            }}>
              ▶ {publishResult.videoUrl}
            </a>
            <p style={{ margin: 0, fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>
              Video ID: {publishResult.videoId} · Thumbnail + Pinned comment auto-set
            </p>
          </div>
        )}
      </div>

      {/* Status / Error */}
      {statusMsg && !errorMsg && (
        <p style={{ margin: '12px 0 0', fontSize: 13, color: '#10b981', fontWeight: 600 }}>{statusMsg}</p>
      )}
      {errorMsg && (
        <div style={{
          marginTop: 12, background: 'rgba(239,68,68,0.1)',
          border: '1px solid rgba(239,68,68,0.3)', borderRadius: 8, padding: '10px 12px',
          fontSize: 12, color: '#f87171',
        }}>
          ❌ {errorMsg}
        </div>
      )}

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

// ─── Main export ──────────────────────────────────────────────────────────────
export default function VideoStudioTab({
  topic, setTopic, toolName, setToolName, toolSlug, setToolSlug,
  loading, script, clips, error, onGenerate,
}: Props) {
  const allTools = getAllLiveTools();
  const [selectedTool, setSelectedTool] = useState<ToolEntry | null>(null);
  const [showToolPicker, setShowToolPicker] = useState(false);
  const [toolSearch, setToolSearch] = useState('');
  
  // TTS state
  const [ttsLoading, setTtsLoading] = useState(false);
  const [ttsAudioUrl, setTtsAudioUrl] = useState<string | null>(null);
  const [ttsError, setTtsError] = useState<string | null>(null);
  const [selectedVoice, setSelectedVoice] = useState<'indian-male' | 'indian-female'>('indian-male');

  // Auto-pick a random tool on mount
  useEffect(() => {
    const random = pickRandomTool(allTools);
    applyTool(random);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // TTS generation handler
  async function handleGenerateTTS() {
    if (!script?.voiceoverScript) return;
    setTtsLoading(true);
    setTtsError(null);
    setTtsAudioUrl(null);
    try {
      const res = await fetch('/api/admin/video-tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: script.voiceoverScript, voice: selectedVoice }),
      });
      const data = await res.json();
      if (data.fallback === 'browser') {
        // Web Speech API fallback
        const utter = new window.SpeechSynthesisUtterance(script.voiceoverScript);
        utter.lang = 'en-IN';
        utter.pitch = 0.9;
        utter.rate = 0.9;
        window.speechSynthesis.speak(utter);
        setTtsError('🔊 Using browser voice (no server TTS available). Playing now...');
      } else if (data.audioDataUrl) {
        setTtsAudioUrl(data.audioDataUrl);
      } else {
        setTtsError(data.error || 'TTS generation failed');
      }
    } catch {
      setTtsError('Failed to connect to TTS server. Trying browser voice...');
      if (script?.voiceoverScript) {
        const utter = new window.SpeechSynthesisUtterance(script.voiceoverScript);
        utter.lang = 'en-IN';
        utter.pitch = 0.9;
        utter.rate = 0.9;
        window.speechSynthesis.speak(utter);
      }
    } finally {
      setTtsLoading(false);
    }
  }

  // Script quality score calculator
  function calcQualityScore(s: VideoScript): { total: number; hook: number; emotion: number; cta: number; social: number } {
    const v = s.voiceoverScript || '';
    const allText = [v, ...s.scenes.map(sc => sc.headline + ' ' + sc.subtext + ' ' + sc.bodyText)].join(' ').toLowerCase();
    // Hook (25pts): has question mark + price indicator
    const hookQ = (allText.includes('?') ? 12 : 0) + (allText.includes('₹') || allText.includes('rs.') || allText.includes('rupee') ? 13 : 0);
    // Emotion (25pts): trigger words
    const emoWords = ['free', 'trust', 'save', 'easy', 'fast', 'instant', 'simple', 'bilkul', 'ekdum', 'zaroor'];
    const emoCount = emoWords.filter(w => allText.includes(w)).length;
    const emoScore = Math.min(25, emoCount * 5);
    // CTA (25pts): clear call-to-action
    const ctaWords = ['try', 'click', 'visit', 'download', 'start', 'get', 'join', 'subscribe'];
    const ctaCount = ctaWords.filter(w => allText.includes(w)).length;
    const ctaScore = Math.min(25, ctaCount * 6);
    // Social proof (25pts)
    const socialWords = ['users', 'people', 'thousand', 'lakh', 'million', 'rating', 'trusted', 'verified', '240+', 'free'];
    const socialCount = socialWords.filter(w => allText.includes(w)).length;
    const socialScore = Math.min(25, socialCount * 5);
    return { hook: hookQ, emotion: emoScore, cta: ctaScore, social: socialScore, total: hookQ + emoScore + ctaScore + socialScore };
  }

  function applyTool(t: ToolEntry) {
    setSelectedTool(t);
    setTopic(t.name);
    setToolName(t.name);
    setToolSlug(t.slug);
    setShowToolPicker(false);
    setToolSearch('');
  }

  function shuffleTool() {
    // Pick a different tool than current
    let next = pickRandomTool(allTools);
    let attempts = 0;
    while (next.slug === selectedTool?.slug && attempts < 10) {
      next = pickRandomTool(allTools);
      attempts++;
    }
    applyTool(next);
  }

  const filteredTools = toolSearch
    ? allTools.filter(t =>
        t.name.toLowerCase().includes(toolSearch.toLowerCase()) ||
        t.slug.includes(toolSearch.toLowerCase()) ||
        t.categoryName.toLowerCase().includes(toolSearch.toLowerCase())
      )
    : allTools.slice(0, 36);

  const theme = script ? getTheme(script.backgroundTheme || 'purple-blue') : getTheme('purple-blue');

  return (
    <div style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' }}>

      {/* ── Header ── */}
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
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, margin: '2px 0 0' }}>
                Generate trending YouTube shorts · Drums + Bass + Synth · Motion graphics · 100% free
              </p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {['✅ AI Script', '🥁 Drum Beat', '🎸 Bass Line', '✨ Motion Text', '🖼️ Thumbnail', '📋 YT Description'].map(f => (
              <span key={f} style={{
                background: 'rgba(168,85,247,0.15)', border: '1px solid rgba(168,85,247,0.3)',
                borderRadius: 999, padding: '3px 10px', fontSize: 12, color: '#c084fc', fontWeight: 600,
              }}>{f}</span>
            ))}
          </div>
        </div>
      </div>

      {/* ── Input form ── */}
      <div style={{
        background: '#fff', borderRadius: 16, border: '1px solid #e5e7eb',
        padding: '24px', marginBottom: 20, boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
      }}>
        <h3 style={{ margin: '0 0 16px', fontWeight: 700, color: '#111', fontSize: 16 }}>🎯 Configure Your Video</h3>

        {/* Tool card */}
        {selectedTool && (
          <div style={{ marginBottom: 14 }}>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#6b7280', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              🎲 Selected Tool <span style={{ color: '#a855f7' }}>(random)</span>
            </label>
            <ToolCard tool={selectedTool} onShuffle={shuffleTool} />
          </div>
        )}

        {/* Optional search / manual select */}
        <div style={{ marginBottom: 14 }}>
          <button
            onClick={() => setShowToolPicker(!showToolPicker)}
            style={{
              background: '#f3f4f6', border: '1.5px solid #e5e7eb', borderRadius: 10,
              padding: '9px 16px', fontSize: 13, cursor: 'pointer', color: '#374151',
              fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6,
            }}
          >
            🔍 Search &amp; Pick a Different Tool
            <span style={{ color: '#9ca3af', fontSize: 12, fontWeight: 400 }}>({allTools.length} live tools)</span>
          </button>
        </div>

        {/* Tool picker dropdown */}
        {showToolPicker && (
          <div style={{
            background: '#f9fafb', border: '1px solid #e5e7eb',
            borderRadius: 12, padding: 14, marginBottom: 16,
          }}>
            <input
              type="text" value={toolSearch} onChange={e => setToolSearch(e.target.value)}
              placeholder="Search by name, category..." autoFocus
              style={{
                width: '100%', border: '1.5px solid #d1d5db', borderRadius: 8,
                padding: '8px 12px', marginBottom: 10, fontSize: 13,
                boxSizing: 'border-box', outline: 'none',
              }}
            />
            <div style={{
              display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))',
              gap: 6, maxHeight: 240, overflowY: 'auto',
            }}>
              {filteredTools.map(t => (
                <button key={t.slug} onClick={() => applyTool(t)} style={{
                  background: selectedTool?.slug === t.slug ? '#f3e8ff' : '#fff',
                  border: selectedTool?.slug === t.slug ? '1.5px solid #a855f7' : '1px solid #e5e7eb',
                  borderRadius: 8, padding: '8px 10px', fontSize: 12,
                  cursor: 'pointer', textAlign: 'left', color: '#374151',
                }}
                onMouseEnter={e => { (e.currentTarget.style.background = '#f3e8ff'); (e.currentTarget.style.borderColor = '#a855f7'); }}
                onMouseLeave={e => {
                  (e.currentTarget.style.background = selectedTool?.slug === t.slug ? '#f3e8ff' : '#fff');
                  (e.currentTarget.style.borderColor = selectedTool?.slug === t.slug ? '#a855f7' : '#e5e7eb');
                }}
                >
                  <div style={{ fontWeight: 600 }}>{t.emoji} {t.name}</div>
                  <div style={{ color: '#9ca3af', fontSize: 10, marginTop: 2 }}>{t.categoryName}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Generate button — always enabled */}
        <button onClick={onGenerate} disabled={loading} style={{
          width: '100%', padding: '15px',
          background: loading
            ? 'rgba(168,85,247,0.35)'
            : 'linear-gradient(135deg, #7c3aed 0%, #a855f7 50%, #ec4899 100%)',
          border: 'none', borderRadius: 12,
          color: loading ? 'rgba(255,255,255,0.5)' : '#fff',
          fontSize: 16, fontWeight: 800,
          cursor: loading ? 'not-allowed' : 'pointer',
          boxShadow: loading ? 'none' : '0 8px 32px rgba(168,85,247,0.4)',
          transition: 'all 0.2s', letterSpacing: '0.02em',
        }}>
          {loading
            ? <span>🔄 AI is writing your video script... hold tight</span>
            : <span>🎬 Generate Video Script &amp; Preview</span>
          }
        </button>
        <p style={{ fontSize: 12, color: '#9ca3af', textAlign: 'center', margin: '10px 0 0' }}>
          Uses Gemini AI · Drums + Bass + Synth Music · No file saved · 100% browser-based
        </p>
      </div>

      {/* ── Error ── */}
      {error && (
        <div style={{
          background: '#fef2f2', border: '1px solid #fecaca',
          borderRadius: 12, padding: '14px 16px', marginBottom: 16,
          color: '#dc2626', fontSize: 14,
        }}>
          ❌ {error}
        </div>
      )}

      {/* ── Video preview + sidebar ── */}
      {script && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 20, alignItems: 'start' }}>
          {/* Player column */}
          <div>
            <div style={{ marginBottom: 14 }}>
              <h3 style={{ margin: '0 0 4px', fontWeight: 800, fontSize: 18, color: '#111' }}>{script.videoTitle}</h3>
              <p style={{ margin: 0, color: '#6b7280', fontSize: 13 }}>
                For: {script.targetAudience} · {script.totalDuration}s · {script.scenes?.length} scenes
              </p>
            </div>
            <VideoPlayer 
              script={script} 
              clips={clips} 
              selectedTool={selectedTool}
              autoPlay={true}
              onVideoEnd={() => {
                // Auto-trigger recording start signal — ExportPublishPanel handles it
                const btn = document.getElementById('auto-record-trigger');
                if (btn) btn.click();
              }}
            />

            {/* Thumbnail preview */}
            <ThumbnailCanvas tool={selectedTool} theme={theme} />

            {/* YouTube Description */}
            <div style={{ marginTop: 24 }}>
              <CopyBox
                label="YouTube Description"
                icon="📝"
                value={buildDescription(script, selectedTool)}
                multiline
              />
            </div>

            {/* Pinned comment */}
            <div style={{ marginTop: 14 }}>
              <CopyBox
                label="Pinned Comment (Post this as your first comment)"
                icon="📌"
                value={buildPinnedComment(selectedTool, toolSlug)}
                multiline
              />
            </div>

            {/* ── Export & Publish Panel ── */}
            <ExportPublishPanel
              script={script}
              selectedTool={selectedTool}
              toolSlug={toolSlug}
            />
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
                      <span style={{ fontSize: 11, fontWeight: 700, color: '#7c3aed', textTransform: 'uppercase' }}>
                        Scene {i + 1} · {scene.type}
                      </span>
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
                <strong>💡 How to use:</strong> Press Play to preview with drums, bass &amp; synth music. Download the 1280×720 thumbnail. Copy the description &amp; pinned comment. Paste into YouTube Studio.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
