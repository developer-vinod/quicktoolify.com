import { Metadata } from 'next';
import PodcastEditorClient from './PodcastEditorClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import { Params } from 'next/dist/shared/lib/utils';

export const metadata: Metadata = {
  title: 'Podcast Editor | Edit & Merge Podcast Audio',
  description: 'Edit and merge multiple audio tracks for podcasts. Add fade in/out effects, adjust volume. Free online podcast editor.',
  keywords: 'podcast editor, edit podcast, merge audio, podcast editing, audio mixing',
  openGraph: {
    title: 'Podcast Editor',
    description: 'Edit and merge podcast audio tracks instantly',
    type: 'website',
    url: 'https://quicktoolify.com/tools/podcast-editor',
  },
};

const faqs = [
  {
    question: 'Can I merge multiple audio tracks?',
    answer: 'Yes, add multiple audio files and they will be combined in order. Perfect for podcast episodes with multiple sections.',
  },
  {
    question: 'What editing features are available?',
    answer: 'Fade in/out transitions, volume adjustment, and track ordering. More features can be added as needed.',
  },
  {
    question: 'How do I add intro music?',
    answer: 'Add your intro music as the first track, then add the main podcast audio. They will be merged together.',
  },
  {
    question: 'Can I remove parts of tracks?',
    answer: 'Use the MP3 Cutter tool to trim individual tracks first, then add them to the podcast editor.',
  },
  {
    question: 'What output format?',
    answer: 'The final podcast is exported as MP3, which is the most compatible format for podcast platforms.',
  },
];

export default function PodcastEditorPage({ params }: { params: Params }) {
  return (
    <ToolLayout>
      <ToolHeader
        title="Podcast Editor"
        badge="NEW"
        description="Edit and merge podcast audio tracks. Add effects, adjust volume, combine segments. Perfect for podcast production and audio editing."
      />
      <PodcastEditorClient />
      <section className="tool-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Merge multiple tracks</li>
          <li>✓ Fade in/out effects</li>
          <li>✓ Volume adjustment</li>
          <li>✓ Track ordering</li>
          <li>✓ Real-time preview</li>
          <li>✓ Export to MP3</li>
        </ul>
      </section>
      <FAQ faqs={faqs} />
    </ToolLayout>
  );
}
