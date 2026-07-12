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

// ─── Thumbnail frame (drawn before play, looks like YouTube thumbnail) ────────
function drawThumbnailFrame(
  ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement,
  tool: { name: string; emoji: string; categoryName: string } | null,
  theme: ReturnType<typeof getTheme>
) {
  const W = canvas.width, H = canvas.height;

  // Background gradient
  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, theme.bg[0]);
  grad.addColorStop(1, theme.bg[1]);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // Grid
  drawGrid(ctx, W, H, theme.accent, 0);

  // Glow orbs
  drawGlowCircle(ctx, W * 0.2, H * 0.25, 90, theme.glow, 0);
  drawGlowCircle(ctx, W * 0.8, H * 0.75, 70, theme.glow, 1);

  // Logo strip
  drawLogoStrip(ctx, W);

  // Neon border
  drawNeonBorder(ctx, W, H, theme.accent, 0.5);

  // "FREE" badge in top-right
  ctx.save();
  ctx.font = 'bold 20px "Arial Black", sans-serif';
  ctx.textAlign = 'center';
  const freeW = 90, freeH = 36;
  const freeX = W - freeW - 16, freeY = 40;
  const freeGrad = ctx.createLinearGradient(freeX, freeY, freeX + freeW, freeY + freeH);
  freeGrad.addColorStop(0, '#f59e0b');
  freeGrad.addColorStop(1, '#ef4444');
  ctx.fillStyle = freeGrad;
  ctx.beginPath();
  if (typeof ctx.roundRect === 'function') ctx.roundRect(freeX, freeY, freeW, freeH, 8);
  else ctx.rect(freeX, freeY, freeW, freeH);
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.shadowColor = 'rgba(0,0,0,0.5)';
  ctx.shadowBlur = 4;
  ctx.fillText('FREE', freeX + freeW / 2, freeY + 25);
  ctx.restore();

  // Emoji accent
  if (tool?.emoji) {
    ctx.font = `${60 + Math.sin(0) * 3}px serif`;
    ctx.textAlign = 'center';
    ctx.fillText(tool.emoji, W / 2, H * 0.3);
  }

  // Tool name (big bold)
  const toolDisplayName = tool?.name || 'QuickToolify';
  const nameSize = toolDisplayName.length > 20 ? 38 : toolDisplayName.length > 13 ? 46 : 56;
  ctx.font = `bold ${nameSize}px "Arial Black", "Arial", sans-serif`;
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.shadowColor = theme.accent;
  ctx.shadowBlur = 20;
  wrapText(ctx, toolDisplayName, W / 2, H * 0.48, W * 0.85, nameSize * 1.25);
  ctx.shadowBlur = 0;

  // Category badge
  if (tool?.categoryName) {
    ctx.font = 'bold 14px "Arial", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = hexToRgba(theme.accent, 0.9);
    ctx.fillText(tool.categoryName.toUpperCase(), W / 2, H * 0.63);
  }

  // "NO SIGNUP" pill
  const ns = 'NO SIGNUP NEEDED';
  ctx.font = 'bold 13px "Arial", sans-serif';
  ctx.textAlign = 'center';
  const nsW = ctx.measureText(ns).width + 28;
  const nsX = W / 2 - nsW / 2, nsY = H * 0.7;
  ctx.fillStyle = '#10b981';
  ctx.beginPath();
  if (typeof ctx.roundRect === 'function') ctx.roundRect(nsX, nsY, nsW, 26, 13);
  else ctx.rect(nsX, nsY, nsW, 26);
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.fillText(ns, W / 2, nsY + 18);

  // Stats strip
  ctx.font = 'bold 12px "Arial", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(255,255,255,0.45)';
  ctx.fillText('240+ Tools  •  100% Free  •  No Watermark  •  Instant Results', W / 2, H * 0.85);

  // Bottom branding
  ctx.font = '12px "Arial", sans-serif';
  ctx.fillStyle = 'rgba(255,255,255,0.25)';
  ctx.fillText('quicktoolify.com', W / 2, H * 0.93);

  // Progress bar (zero)
  ctx.fillStyle = theme.accent + '55';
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
  toolName = ''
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

  // Floating emoji particles
  if (isDark) drawFloatingEmojis(ctx, W, H, floatingEmojis, globalTime);

  // Dot particles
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
    ctx.fillStyle = 'rgba(0,0,0,0.45)';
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
    const emojiY = H * 0.22 + Math.sin(globalTime * 2) * 5;
    ctx.font = `${54 + Math.sin(globalTime * 1.5) * 3}px serif`;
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
  const hSize = scene.headline.length > 22 ? 36 : scene.headline.length > 14 ? 44 : 52;
  ctx.font = `bold ${hSize}px "Arial Black", "Arial", sans-serif`;
  ctx.textAlign = 'center';
  ctx.fillStyle = textColor;
  if (isDark) { ctx.shadowColor = theme.accent; ctx.shadowBlur = 18; }
  wrapText(ctx, scene.headline, W / 2, H * 0.4, W * 0.85, hSize * 1.2);
  ctx.shadowBlur = 0;

  // Subtext
  if (scene.subtext) {
    ctx.font = `22px "Arial", sans-serif`;
    ctx.fillStyle = subColor;
    wrapText(ctx, scene.subtext, W / 2, H * 0.56, W * 0.8, 33);
  }

  // Body text with counter animation
  if (scene.bodyText) {
    const lines = scene.bodyText.split('\n');
    ctx.font = '17px "Arial", sans-serif';
    ctx.fillStyle = isDark ? 'rgba(255,255,255,0.65)' : 'rgba(26,26,46,0.6)';
    lines.forEach((line, i) => {
      // Animate any number followed by + (e.g. "240+")
      const animLine = line.replace(/(\d+)\+/g, (_m, n) => {
        const target = parseInt(n, 10);
        const counted = getCounterValue(target, globalTime, 1.5);
        return `${counted}+`;
      });
      ctx.fillText(animLine.trim(), W / 2, H * 0.65 + i * 26);
    });
  }

  // CTA button
  if (scene.cta) {
    const btnW = 280, btnH = 52, btnX = W / 2 - 140, btnY = H * 0.76;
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
  script, clips, selectedTool,
}: {
  script: VideoScript;
  clips: string[];
  selectedTool: ToolEntry | null;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const [playing, setPlaying] = useState(false);
  const [currentScene, setCurrentScene] = useState(0);
  const [elapsed, setElapsed] = useState(0);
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
    renderScene(ctx, canvas, scene, theme, sceneProgress, elapsedSec, floatingEmojis, selectedTool?.slug || '', selectedTool?.name || '');
  }, [getSceneAt, theme, totalDuration, floatingEmojis]);

  // Draw thumbnail on mount
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    drawThumbnailFrame(ctx, canvas, selectedTool, theme);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
      if (el >= totalDuration) { stop(); return; }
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

  return (
    <div style={{
      background: '#0a0a12', borderRadius: 16, overflow: 'hidden',
      boxShadow: `0 0 60px ${theme.glow}, 0 0 0 2px ${theme.accent}44`,
    }}>
      <div style={{ position: 'relative' }}>
        <canvas
          ref={canvasRef} width={800} height={450}
          style={{ width: '100%', display: 'block', aspectRatio: '16/9' }}
        />
        {!playing && (
          <button onClick={play} style={{
            position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.3)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            border: 'none', cursor: 'pointer',
          }}>
            <div style={{
              width: 72, height: 72, borderRadius: '50%', background: theme.accent,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: `0 0 30px ${theme.glow}`,
            }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="white"><path d="M8 5v14l11-7z"/></svg>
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

// ─── YouTube Thumbnail Canvas (1280×720) ──────────────────────────────────────
function ThumbnailCanvas({ tool, theme }: {
  tool: ToolEntry | null;
  theme: ReturnType<typeof getTheme>;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const W = 1280, H = 720;

    // Dark gradient bg
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, '#0f0618');
    grad.addColorStop(0.4, '#1a0533');
    grad.addColorStop(1, '#0d1b4b');
    ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);

    // Grid
    drawGrid(ctx, W, H, theme.accent, 0.2);

    // Glow orbs
    drawGlowCircle(ctx, W * 0.15, H * 0.2, 150, theme.glow, 0);
    drawGlowCircle(ctx, W * 0.85, H * 0.75, 120, theme.glow, 1);

    // Neon border
    ctx.save();
    ctx.strokeStyle = theme.accent;
    ctx.lineWidth = 6;
    ctx.shadowColor = theme.accent;
    ctx.shadowBlur = 30;
    ctx.globalAlpha = 0.8;
    ctx.strokeRect(6, 6, W - 12, H - 12);
    ctx.restore();

    // "FREE" badge top-left
    ctx.save();
    const freeGrad = ctx.createLinearGradient(30, 30, 200, 90);
    freeGrad.addColorStop(0, '#f59e0b');
    freeGrad.addColorStop(1, '#ef4444');
    ctx.fillStyle = freeGrad;
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') ctx.roundRect(30, 30, 170, 62, 14);
    else ctx.rect(30, 30, 170, 62);
    ctx.fill();
    ctx.font = 'bold 42px "Arial Black", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#fff';
    ctx.shadowColor = 'rgba(0,0,0,0.6)';
    ctx.shadowBlur = 8;
    ctx.fillText('FREE', 115, 75);
    ctx.restore();

    // "NO SIGNUP" badge top-right
    ctx.save();
    ctx.fillStyle = '#10b981';
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') ctx.roundRect(W - 260, 30, 230, 62, 14);
    else ctx.rect(W - 260, 30, 230, 62);
    ctx.fill();
    ctx.font = 'bold 26px "Arial Black", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#fff';
    ctx.fillText('NO SIGNUP', W - 145, 69);
    ctx.restore();

    // Large emoji
    const emoji = tool?.emoji || '⚡';
    ctx.font = '130px serif';
    ctx.textAlign = 'center';
    ctx.fillText(emoji, W * 0.18, H * 0.58);

    // Tool name — big bold yellow
    const toolName = tool?.name || 'QuickToolify Tools';
    const nameSize = toolName.length > 24 ? 68 : toolName.length > 16 ? 80 : 96;
    ctx.font = `bold ${nameSize}px "Arial Black", "Arial", sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillStyle = '#facc15';
    ctx.shadowColor = '#f59e0b';
    ctx.shadowBlur = 28;
    wrapText(ctx, toolName, W / 2, H * 0.42, W * 0.85, nameSize * 1.2);
    ctx.shadowBlur = 0;

    // Benefit subline
    ctx.font = 'bold 36px "Arial", sans-serif';
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.textAlign = 'center';
    ctx.fillText('100% Free • Instant Results • No Upload', W / 2, H * 0.7);

    // Category pill
    if (tool?.categoryName) {
      const catText = tool.categoryName;
      ctx.font = 'bold 28px "Arial", sans-serif';
      ctx.textAlign = 'center';
      const catW = ctx.measureText(catText).width + 48;
      const catX = W / 2 - catW / 2;
      ctx.fillStyle = hexToRgba(theme.accent, 0.3);
      ctx.strokeStyle = hexToRgba(theme.accent, 0.8);
      ctx.lineWidth = 2;
      ctx.beginPath();
      if (typeof ctx.roundRect === 'function') ctx.roundRect(catX, H * 0.76, catW, 46, 23);
      else ctx.rect(catX, H * 0.76, catW, 46);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fff';
      ctx.fillText(catText, W / 2, H * 0.76 + 32);
    }

    // Branding strip at bottom
    const stripGrad = ctx.createLinearGradient(0, H - 60, W, H);
    stripGrad.addColorStop(0, '#4c1d95');
    stripGrad.addColorStop(1, '#6d28d9');
    ctx.fillStyle = stripGrad;
    ctx.fillRect(0, H - 60, W, 60);
    ctx.font = 'bold 28px "Arial", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#fff';
    ctx.fillText('⚡ quicktoolify.com  —  240+ Free AI Tools', W / 2, H - 22);

    // Scanlines
    drawScanlines(ctx, W, H);
  }, [tool, theme]);

  function downloadThumbnail() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `thumbnail-${tool?.slug || 'quicktoolify'}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }

  return (
    <div style={{ marginTop: 24 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <h3 style={{ margin: 0, fontWeight: 800, fontSize: 16, color: '#111' }}>🖼️ YouTube Thumbnail Preview</h3>
        <button onClick={downloadThumbnail} style={{
          background: 'linear-gradient(135deg, #7c3aed, #a855f7)',
          border: 'none', borderRadius: 8, padding: '9px 18px',
          color: '#fff', fontWeight: 700, fontSize: 13, cursor: 'pointer',
          boxShadow: '0 4px 14px rgba(168,85,247,0.35)',
        }}>
          ⬇️ Download Thumbnail
        </button>
      </div>
      <div style={{ borderRadius: 12, overflow: 'hidden', boxShadow: `0 0 40px ${theme.glow}` }}>
        <canvas ref={canvasRef} width={1280} height={720} style={{ width: '100%', display: 'block', aspectRatio: '16/9' }} />
      </div>
      <p style={{ fontSize: 12, color: '#9ca3af', margin: '8px 0 0' }}>1280×720px • Ready for YouTube upload</p>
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
            <VideoPlayer script={script} clips={clips} selectedTool={selectedTool} />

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
