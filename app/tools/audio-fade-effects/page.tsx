import ToolLayout from '@/components/ToolLayout';
import AudioFadeEffectsClient from './audio-fade-effectsClient';

export const metadata = {
  title: 'Audio Fade In/Out - Free Online Tool | QuickToolify',
  description: 'Add fade in and fade out effects to audio.',
  keywords: 'audio fade effects',
};

export default function AudioFadeEffectsPage() {
  return (
    <ToolLayout>
      <AudioFadeEffectsClient />
    </ToolLayout>
  );
}
