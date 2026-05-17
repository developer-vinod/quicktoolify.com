import Header from '../components/Header';
import Hero from '../components/Hero';
import Sections from '../components/Sections';
import Sections2 from '../components/Sections2';
import Footer from '../components/Footer';
import {
  VignetteAd,
  InPagePushAd,
  SocialBarAd,
  Banner728x90,
  Banner300x250,
  Banner160x600,
  NativeBanner,
} from '../components/AdSlots';

export default function HomePage() {
  return (
    <main>
      {/* Global ads — load once */}
      <VignetteAd />
      <InPagePushAd />
      <SocialBarAd />

      <Header />
      <Hero />

      {/* After Hero — Leaderboard 728x90 (high visibility) */}
      <Banner728x90 />

      <Sections />

      {/* After Sections — Native Banner (blends with content) */}
      <NativeBanner id="container-62a04801372140a106e46c78da1dbbcd" />

      <Sections2 />

      {/* After Sections2 — 300x250 Rectangle (high CTR) */}
      <Banner300x250 id="ad-300x250-mid" />

      <Footer />

      {/* After Footer — 728x90 bottom leaderboard */}
      <Banner728x90 />
    </main>
  );
}
