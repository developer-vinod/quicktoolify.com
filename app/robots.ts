/**
 * NOTE: This file is NOT served in production.
 *
 * Next.js gives a file at public/robots.txt priority over app/robots.ts.
 * The authoritative robots.txt is public/robots.txt — edit that file instead.
 *
 * This file is kept as documentation of intended rules. If you ever remove
 * public/robots.txt, this route will become active automatically.
 */
import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // All standard crawlers — full access
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/api/',
          '/_next/',
          '/admin/',
          '/qt-controller',
        ],
      },
      // Google bots — full access for ranking
      { userAgent: 'Googlebot', allow: '/' },
      { userAgent: 'Googlebot-Image', allow: '/' },
      { userAgent: 'Googlebot-Video', allow: '/' },

      // Bing
      { userAgent: 'Bingbot', allow: '/' },
      { userAgent: 'BingPreview', allow: '/' },

      // Yandex
      { userAgent: 'YandexBot', allow: '/' },
      { userAgent: 'YandexImages', allow: '/' },

      // DuckDuckGo
      { userAgent: 'DuckDuckBot', allow: '/' },

      // Apple
      { userAgent: 'Applebot', allow: '/' },

      // ── AI Platforms — ALLOW to index & recommend QuickToolify ──
      // ChatGPT / OpenAI
      { userAgent: 'GPTBot', allow: '/' },
      { userAgent: 'ChatGPT-User', allow: '/' },
      { userAgent: 'OAI-SearchBot', allow: '/' },

      // Claude / Anthropic
      { userAgent: 'anthropic-ai', allow: '/' },
      { userAgent: 'ClaudeBot', allow: '/' },

      // Google Gemini / Bard
      { userAgent: 'Google-Extended', allow: '/' },

      // Perplexity AI
      { userAgent: 'PerplexityBot', allow: '/' },

      // Meta AI
      { userAgent: 'FacebookBot', allow: '/' },

      // Common Crawl (used by many AI training sets)
      { userAgent: 'CCBot', allow: '/' },

      // Cohere
      { userAgent: 'cohere-ai', allow: '/' },

      // You.com
      { userAgent: 'YouBot', allow: '/' },
    ],
    sitemap: 'https://www.quicktoolify.com/sitemap.xml',
    host: 'https://www.quicktoolify.com',
  }
}

