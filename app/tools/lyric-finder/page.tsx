import { Metadata } from 'next';
import LyricFinderClient from './LyricFinderClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'Lyric Finder | Find Song Lyrics Online',
  description: 'Find lyrics for any song instantly. Search by song title and artist. Access millions of song lyrics. Free lyrics finder tool.',
  keywords: 'lyrics finder, song lyrics, find lyrics, lyrics search, music lyrics',
  openGraph: {
    title: 'Lyric Finder',
    description: 'Find lyrics for any song instantly',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/lyric-finder',
  },
};

const faqs = [
  {
    question: 'How do I search for lyrics?',
    answer: 'Enter the song title and artist name, then click "Find Lyrics". The tool will search the music database.',
  },
  {
    question: 'Can I search by partial names?',
    answer: 'Yes, you can enter partial song titles or artist names, and the tool will show matching results.',
  },
  {
    question: 'How many songs are in the database?',
    answer: 'The tool has access to millions of songs including popular hits, classics, and indie music.',
  },
  {
    question: 'Can I copy the lyrics?',
    answer: 'Yes, you can copy lyrics to clipboard with one click. You can also download them as a text file.',
  },
  {
    question: 'Are these lyrics copyrighted?',
    answer: 'Yes, lyrics are copyrighted material. They are provided for personal reference and educational purposes.',
  },
];

export default function LyricFinderPage() {
  return (
    <ToolLayout>
      <ToolHeader
        title="Lyric Finder"
        subtitle="Find lyrics for any song instantly"
        description="Find lyrics for any song instantly. Search by song title and artist name. Access millions of lyrics. Perfect for singers and fans."
        category="Audio Tools"
        categorySlug="audio-tools"
        slug="lyric-finder"
        iconBg="#fce7f3"
        iconColor="#ec4899"
      />
        <SimpleAdSlots position="top" />
      <LyricFinderClient />
      <section className="tool-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Search millions of songs</li>
          <li>✓ Partial name matching</li>
          <li>✓ Copy to clipboard</li>
          <li>✓ Download as text file</li>
          <li>✓ Multiple music genres</li>
          <li>✓ Instant results</li>
        </ul>
      </section>
      <FAQ faqs={faqs} />
    </ToolLayout>
  );
}
