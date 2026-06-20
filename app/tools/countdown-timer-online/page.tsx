import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import CountdownTimerClient from './countdowntimerclient'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import FAQ from '@/components/FAQ'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'Countdown Timer Online - Free Timer & Stopwatch',
  description: 'Free online countdown timer with sound alarm. Perfect for workouts, cooking, studying, meetings. Set custom time & get alerts.',
  keywords: 'countdown timer, online timer, free timer, stopwatch, time management, pomodoro timer',
  openGraph: {
    title: 'Countdown Timer - Online Free Timer',
    description: 'Easy-to-use countdown timer with alarm notifications',
    type: 'website',
    url: 'https://quicktoolify.com/tools/countdown-timer-online',
  },
}

const faqs = [
  {
    question: 'How do I set a custom time on the timer?',
    answer: 'Enter hours, minutes, and seconds in the input fields and click Start.',
  },
  {
    question: 'Will the timer work if I close the tab?',
    answer: 'No, the timer runs in-browser so keep the tab open. Bookmark it for quick access.',
  },
  {
    question: 'Can I pause and resume the timer?',
    answer: 'Yes! Click Pause to freeze time, then Resume to continue from where you left off.',
  },
]

export default function CountdownTimerPage() {
  return (
    <ToolLayout>
      <ToolHeader
        title="Countdown Timer"
        subtitle="Free online timer with alarm"
        description="Set custom time, get notifications, perfect for productivity, workouts, cooking, and studying."
        category="Time Tools"
        categorySlug="time-tools"
        slug="countdown-timer-online"
        iconBg="#fef3c7"
        iconColor="#f59e0b"
      />
      <SimpleAdSlots position="top" />
      <CountdownTimerClient />
      <SimpleAdSlots position="between" />
      <FAQ faqs={faqs} />
      <SimpleAdSlots position="bottom" />
    </ToolLayout>
  )
}
