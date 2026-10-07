/**
 * Dynamic OG Image Generator
 * GET /api/og?title=PDF+Compressor&category=PDF+Tools&color=%238b5cf6&emoji=📄
 * 
 * Generates a 1200×630 Open Graph image for each tool.
 * Used in tool page metadata for better CTR in search results and social sharing.
 */

import { ImageResponse } from 'next/og';
import { NextRequest } from 'next/server';

export const runtime = 'edge';

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;

  const title    = searchParams.get('title')    || 'Free Online Tool';
  const category = searchParams.get('category') || 'QuickToolify';
  const color    = searchParams.get('color')    || '#4f46e5';
  const emoji    = searchParams.get('emoji')    || '🛠️';
  const sub      = searchParams.get('sub')      || 'Free · No Signup · No Watermark';

  // Truncate title if too long
  const displayTitle = title.length > 45 ? title.slice(0, 42) + '...' : title;

  return new ImageResponse(
    (
      <div
        style={{
          width: '1200px',
          height: '630px',
          display: 'flex',
          flexDirection: 'column',
          background: `linear-gradient(135deg, #0f0f1a 0%, #1a1040 40%, #0f0f1a 100%)`,
          position: 'relative',
          overflow: 'hidden',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        {/* Background decorative circles */}
        <div style={{
          position: 'absolute', top: '-120px', right: '-120px',
          width: '500px', height: '500px', borderRadius: '50%',
          background: `radial-gradient(circle, ${color}33 0%, transparent 70%)`,
          display: 'flex',
        }} />
        <div style={{
          position: 'absolute', bottom: '-80px', left: '-80px',
          width: '350px', height: '350px', borderRadius: '50%',
          background: `radial-gradient(circle, ${color}22 0%, transparent 70%)`,
          display: 'flex',
        }} />

        {/* Grid pattern overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `linear-gradient(${color}08 1px, transparent 1px), linear-gradient(90deg, ${color}08 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
          display: 'flex',
        }} />

        {/* Content wrapper */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          padding: '60px 72px',
          height: '100%',
          justifyContent: 'space-between',
          position: 'relative',
        }}>

          {/* Top: Logo + Brand */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '40px', height: '40px', borderRadius: '10px',
              background: color, display: 'flex', alignItems: 'center',
              justifyContent: 'center', fontSize: '22px',
            }}>⚡</div>
            <span style={{ color: '#ffffff', fontSize: '22px', fontWeight: '700', letterSpacing: '0.5px' }}>
              QuickToolify
            </span>
            <div style={{
              marginLeft: '12px', padding: '4px 14px', borderRadius: '20px',
              background: `${color}25`, border: `1px solid ${color}50`,
              color: color, fontSize: '13px', fontWeight: '600',
            }}>
              {category}
            </div>
          </div>

          {/* Middle: Main content */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* Emoji icon */}
            <div style={{
              width: '80px', height: '80px', borderRadius: '20px',
              background: `${color}20`, border: `2px solid ${color}40`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '44px',
            }}>
              {emoji}
            </div>

            {/* Tool title */}
            <div style={{
              fontSize: displayTitle.length > 30 ? '52px' : '62px',
              fontWeight: '800',
              color: '#ffffff',
              lineHeight: '1.1',
              letterSpacing: '-1px',
            }}>
              {displayTitle}
            </div>

            {/* Subtitle */}
            <div style={{
              fontSize: '22px',
              color: '#94a3b8',
              fontWeight: '400',
            }}>
              {sub}
            </div>
          </div>

          {/* Bottom: Trust badges */}
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            {['✅ 100% Free', '🚫 No Signup', '💧 No Watermark', '⚡ Instant Results'].map((badge) => (
              <div key={badge} style={{
                padding: '8px 18px', borderRadius: '30px',
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.15)',
                color: '#cbd5e1', fontSize: '14px', fontWeight: '500',
                display: 'flex', alignItems: 'center',
              }}>
                {badge}
              </div>
            ))}
            <div style={{
              marginLeft: 'auto',
              padding: '10px 24px', borderRadius: '30px',
              background: color, color: '#ffffff',
              fontSize: '15px', fontWeight: '700',
              display: 'flex', alignItems: 'center',
            }}>
              Use Free →
            </div>
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
