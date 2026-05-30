import './globals.css';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import GlobalAds from '@/components/GlobalAds';

export const metadata: Metadata = {
  title: 'QuickToolify — AI Tools',
  description: 'Free online AI-powered tools for developers, marketers, and creators.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Preconnect to ad servers — resolves DNS before ads load (~200-400ms faster) */}
        <link rel="preconnect" href="https://verticallysaturate.com" />
        <link rel="preconnect" href="https://n6wxm.com" />
        <link rel="preconnect" href="https://nap5k.com" />
        <link rel="dns-prefetch" href="https://verticallysaturate.com" />
        <link rel="dns-prefetch" href="https://n6wxm.com" />
        <link rel="dns-prefetch" href="https://nap5k.com" />
      </head>
      <body>
        <Header />
        {children}
        <Footer />
        {/* Global overlay ads: Vignette (best CPM), In-Page Push, Social Bar */}
        <GlobalAds />
      </body>
    </html>
  );
}
