import { Metadata } from 'next';
import ScreenRecordingToolClient from './ScreenRecordingToolClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import { Params } from 'next/dist/shared/lib/utils';

export const metadata: Metadata = {
  title: 'Screen Recording Tool | Capture Screen Online',
  description: 'Record your screen with audio. Browser-based screen recording tool. Create tutorials, demos, and presentations. Free online screen recorder.',
  keywords: 'screen recorder, screen capture, record screen, screen recording tool, online screen recorder',
  openGraph: {
    title: 'Screen Recording Tool',
    description: 'Record your screen with audio instantly',
    type: 'website',
    url: 'https://quicktoolify.com/tools/screen-recording-tool',
  },
};

const faqs = [
  {
    question: 'Can I record the entire screen?',
    answer: 'Yes, you can choose to record the entire screen or a specific window. When you start recording, you\'ll be prompted to select what to capture.',
  },
  {
    question: 'Can I record audio with video?',
    answer: 'Yes, you can enable system audio recording when starting the recording. Audio support depends on your browser and system permissions.',
  },
  {
    question: 'What about microphone input?',
    answer: 'Some browsers allow recording microphone input. Check your browser settings and grant necessary permissions when asked.',
  },
  {
    question: 'What video format is used?',
    answer: 'Videos are recorded in WebM format, which is widely compatible. You can convert to other formats using our MP4 Converter tool.',
  },
  {
    question: 'Can I pause and resume recording?',
    answer: 'Yes, the tool includes pause and resume buttons to temporarily stop recording without saving.',
  },
];

export default function ScreenRecordingToolPage({ params }: { params: Params }) {
  return (
    <ToolLayout>
      <ToolHeader
        title="Screen Recording Tool"
        badge="NEW"
        description="Record your screen with optional audio. Create tutorials, demos, presentations, and gameplay videos. Browser-based recording tool."
      />
      <ScreenRecordingToolClient />
      <section className="tool-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Full screen recording</li>
          <li>✓ Window selection</li>
          <li>✓ Optional system audio</li>
          <li>✓ Pause/resume functionality</li>
          <li>✓ Cursor display</li>
          <li>✓ Automatic download</li>
        </ul>
      </section>
      <FAQ faqs={faqs} />
    </ToolLayout>
  );
}
