import Hero from '../components/Hero';
import Sections from '../components/Sections';
import Sections2 from '../components/Sections2';
import {
  StickyLeftAd,
  StickyRightAd,
  Banner728,
  NativeBanner,
} from '../components/AdSlots';

export default function HomePage() {
  return (
    <main>
      {/* ── Sticky left + right skyscrapers ── */}
      <StickyLeftAd />
      <StickyRightAd />

      {/* 1. Hero */}
      <Hero />

      {/* After Hero — Leaderboard */}
      <Banner728 label="after-hero" />

      {/* 2. Sections (comparison, how it works, why, all-in-one) */}
      <Sections />

      {/* Between sections — Native (blends with content, high CTR) */}
      <NativeBanner label="mid" />

      {/* 3. Sections2 (pricing, categories, what can you do, faq, cta) */}
      <Sections2 />

      {/* Bottom leaderboard */}
      <Banner728 label="bottom" />
    </main>
  );
}
