import ToolLayout from '@/components/ToolLayout';
import AudioFadeEffectsClient from './audio-fade-effectsClient';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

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
