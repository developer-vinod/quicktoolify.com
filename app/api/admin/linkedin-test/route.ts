import { NextRequest, NextResponse } from 'next/server'
import { publishToLinkedIn } from '@/lib/blog-publisher'

// Quick LinkedIn connection test — sends a real test post
export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({})) as { dry_run?: boolean }

    // Validate token is configured at all
    if (!process.env.LINKEDIN_ACCESS_TOKEN) {
      return NextResponse.json({
        success: false,
        step: 'config',
        error: 'LINKEDIN_ACCESS_TOKEN is not set in environment variables',
        help: 'Follow the setup guide to get your access token',
      })
    }

    // Step 1: Verify token by calling /userinfo
    const meRes = await fetch('https://api.linkedin.com/v2/userinfo', {
      headers: { Authorization: `Bearer ${process.env.LINKEDIN_ACCESS_TOKEN}` },
    })

    if (!meRes.ok) {
      const errText = await meRes.text()
      return NextResponse.json({
        success: false,
        step: 'auth',
        status: meRes.status,
        error: meRes.status === 401
          ? 'Access token is expired or invalid. Generate a new one.'
          : `LinkedIn API error: ${errText}`,
        help: meRes.status === 401
          ? 'Go to https://www.linkedin.com/developers/apps → your app → Auth → generate a new token with: r_liteprofile, w_member_social'
          : 'Check your LinkedIn Developer App settings',
      })
    }

    const me = await meRes.json() as {
      sub?: string
      name?: string
      email?: string
      picture?: string
    }

    // If dry_run, just return profile info without posting
    if (body.dry_run) {
      return NextResponse.json({
        success: true,
        step: 'auth_only',
        message: '✅ Token is valid! Profile fetched successfully.',
        profile: {
          id: me.sub,
          name: me.name,
          email: me.email,
          picture: me.picture,
        },
      })
    }

    // Step 2: Send a real test post to LinkedIn
    const testPost = {
      id: 'test-' + Date.now(),
      title: '🧪 QuickToolify LinkedIn Integration Test',
      slug: 'linkedin-integration-test',
      excerpt: 'This is an automated test post from QuickToolify to verify LinkedIn cross-posting is working correctly. 240+ free tools — no signup, no watermark!',
      content: 'Test post content',
      tags: ['QuickToolify', 'FreeTools', 'AITools', 'Test'],
      category: 'Test',
      reading_time: '1 min',
      published_at: new Date().toISOString(),
      featured_image: undefined,
    } as any

    const result = await publishToLinkedIn(testPost)

    return NextResponse.json({
      success: result.success,
      step: 'post',
      profile: {
        id: me.sub,
        name: me.name,
      },
      linkedin_result: result,
      message: result.success
        ? `✅ Test post published to LinkedIn successfully! Check your LinkedIn profile.`
        : `❌ Post failed: ${result.error}`,
    })
  } catch (err: any) {
    return NextResponse.json({
      success: false,
      step: 'exception',
      error: err.message,
    }, { status: 500 })
  }
}

// GET — just check token validity without posting
export async function GET() {
  if (!process.env.LINKEDIN_ACCESS_TOKEN) {
    return NextResponse.json({
      configured: false,
      error: 'LINKEDIN_ACCESS_TOKEN not set',
    })
  }

  const meRes = await fetch('https://api.linkedin.com/v2/userinfo', {
    headers: { Authorization: `Bearer ${process.env.LINKEDIN_ACCESS_TOKEN}` },
  })

  if (!meRes.ok) {
    return NextResponse.json({
      configured: true,
      token_valid: false,
      status: meRes.status,
      error: meRes.status === 401 ? 'Token expired or invalid' : `HTTP ${meRes.status}`,
    })
  }

  const me = await meRes.json() as { sub?: string; name?: string; email?: string }
  return NextResponse.json({
    configured: true,
    token_valid: true,
    profile: { id: me.sub, name: me.name, email: me.email },
  })
}
