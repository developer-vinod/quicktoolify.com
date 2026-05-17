import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'QuickToolify — AI Tools',
  description: 'Free online AI-powered tools for developers, marketers, and creators.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
