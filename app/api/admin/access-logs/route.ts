import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { isAuthorizedHeader as isAuthorized } from '@/lib/auth-helpers';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  if (!supabaseUrl || !supabaseKey) {
    return NextResponse.json({ logs: [] });
  }
  
  try {
    const supabase = createClient(supabaseUrl, supabaseKey);
    const { data, error } = await supabase
      .from('admin_access_logs')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(100);
      
    if (error) {
      console.error('Error fetching access logs:', error);
      return NextResponse.json({ logs: [] });
    }
    
    return NextResponse.json({ logs: data || [] });
  } catch (err) {
    console.error('Error:', err);
    return NextResponse.json({ logs: [] });
  }
}
