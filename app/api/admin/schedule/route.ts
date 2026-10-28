import { NextRequest, NextResponse } from 'next/server';
import { isAuthorizedHeader as isAuthorized } from '@/lib/auth-helpers';

const weeklySchedule = [
  { day: 'Monday', contentType: 'SEO Guide', platforms: ['Website', 'LinkedIn'], priority: 'high' },
  { day: 'Tuesday', contentType: 'Tool Review', platforms: ['Website', 'Twitter'], priority: 'medium' },
  { day: 'Wednesday', contentType: 'How-to Guide', platforms: ['Website', 'Instagram'], priority: 'high' },
  { day: 'Thursday', contentType: 'Comparison', platforms: ['Website'], priority: 'medium' },
  { day: 'Friday', contentType: 'Listicle', platforms: ['Website', 'LinkedIn'], priority: 'high' },
  { day: 'Saturday', contentType: 'Video Script', platforms: ['YouTube', 'Instagram'], priority: 'low' },
  { day: 'Sunday', contentType: 'Case Study', platforms: ['Website'], priority: 'medium' }
];

const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const today = new Date();
  const dayName = days[today.getDay()];
  const todaySchedule = weeklySchedule.find(s => s.day === dayName) || weeklySchedule[1];

  return NextResponse.json({
    success: true,
    today: {
      dayName,
      contentType: todaySchedule.contentType,
      topic: 'How to optimize images for web 2026',
      platforms: todaySchedule.platforms,
      nextCron: 'Every day at 8:00 PM IST'
    },
    weeklySchedule
  });
}
