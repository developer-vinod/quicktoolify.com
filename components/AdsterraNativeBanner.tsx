'use client';

import Script from 'next/script';

/**
 * AdsterraNativeBanner — Native ad that blends with content.
 * Placement: between tool sections, blog posts, category pages.
 * Looks like content recommendation — high CTR.
 */
export default function AdsterraNativeBanner({ className = '' }: { className?: string }) {
  const id = '62a04801372140a106e46c78da1dbbcd';

  return (
    <div
      className={className}
      aria-label="Sponsored content"
      style={{ margin: '24px 0', overflow: 'hidden', minHeight: 80, contain: 'layout' }}
    >
      <Script
        id={`adsterra-native-${id}`}
        strategy="lazyOnload"
        src={`https://bicea.org/21/${id}`}
        fetchPriority="high"
        data-cfasync="false"
      />
      <div id={`container-${id}`} />
    </div>
  );
}
