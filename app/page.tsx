import Header from '../components/Header';
import Hero from '../components/Hero';
import Sections from '../components/Sections';
import Sections2 from '../components/Sections2';
import Footer from '../components/Footer';
import {
  VignetteAd,
  InPagePushAd,
  SocialBarAd,
  StickyLeftAd,
  StickyRightAd,
  Banner728,
  Banner300,
  NativeBanner,
} from '../components/AdSlots';

export default function HomePage() {
  return (
    <main>
      {/* ── Global background ads ── */}
      <VignetteAd />
      <InPagePushAd />
      <SocialBarAd />

      {/* ── Sticky left + right skyscrapers ── */}
      <StickyLeftAd />
      <StickyRightAd />

      <Header />

      {/* 1. Hero */}
      <Hero />

      {/* After Hero — Leaderboard */}
      <Banner728 label="after-hero" />

      {/* 2. Sections (comparison, how it works, why, all-in-one) */}
      <Sections />

      {/* After Sections — Native (blends with content) */}
      <NativeBanner label="after-sections" />

      {/* Between sections — 300x250 rectangle */}
      <Banner300 label="mid-1" />

      {/* 3. Sections2 (pricing, categories, what can you do, faq, cta) */}
      <Sections2 />

      {/* After Sections2 — Leaderboard */}
      <Banner728 label="after-sections2" />

      {/* Native banner mid-page */}
      <NativeBanner label="after-sections2-native" />

      {/* 4. Footer */}
      <Footer />

      {/* Bottom leaderboard — last impression */}
      <Banner728 label="bottom" />
    </main>
  );
}
