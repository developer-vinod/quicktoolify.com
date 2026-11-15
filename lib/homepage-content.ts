import { categories } from '@/lib/categories'
import { LIVE_TOOL_SLUGS } from '@/lib/sitemap-urls'
import { HOMEPAGE_FAQS } from '@/lib/homepage-faqs'

export { HOMEPAGE_FAQS }

export const LIVE_TOOL_COUNT = new Set(LIVE_TOOL_SLUGS).size
export const LIVE_CATEGORY_COUNT = new Set(categories.map(category => category.slug)).size
