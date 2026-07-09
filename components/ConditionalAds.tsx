'use client';
import { usePathname } from 'next/navigation';
import GlobalAds from './GlobalAds';

// Conditionally show ads (skip admin panel)
export default function ConditionalAds() {
  const pathname = usePathname();

  if (pathname?.startsWith('/qt-controller')) return null;

  return <GlobalAds />;
}
