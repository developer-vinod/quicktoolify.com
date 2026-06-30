"use client";
import { useState, useEffect, useRef } from 'react';

export default function NativeAdSlider({ label }: { label: string }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const adRef = useRef<HTMLDivElement>(null);

  // Cycle through ads every 2 seconds (fast impressions boost!)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % 5); // 5 different "ad slots"
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // For safety: inject the ad script every time we change index, to refresh ad network!
  useEffect(() => {
    if (adRef.current) {
      // Clear any existing ad
      adRef.current.innerHTML = '';
      
      // Create a new ad container with unique key
      const adContainer = document.createElement('div');
      adContainer.id = `native-ad-slider-${label}-${Date.now()}`;
      adRef.current.appendChild(adContainer);

      // Re-inject ad script (this tricks ad network to load new ad!
      const script = document.createElement('script');
      script.src = 'https://verticallysaturate.com/62a04801372140a106e46c78da1dbbcd/invoke.js'; // your native ad provider script
      script.async = true;
      adContainer.appendChild(script);
    }
  }, [currentIndex, label]);

  return (
    <div 
      ref={adRef}
      className="native-ad-slider-wrapper"
      style={{
        width: '100%',
        background: 'white',
        borderRadius: '16px',
        padding: '12px',
        marginBottom: '20px',
        boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
      }}
    />
  );
}
