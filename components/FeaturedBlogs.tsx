import Link from 'next/link'
import Image from 'next/image'
import { getAllBlogsFromSupabase } from '@/lib/blog-supabase'

/**
 * FeaturedBlogs — Server component that fetches the latest 3 blog posts
 * from Supabase and renders them on the homepage.
 *
 * Replaces the previous hardcoded blog slugs in Sections.tsx which could 404
 * if the blog posts didn't exist in the database.
 */
export default async function FeaturedBlogs() {
  let posts: Array<{
    slug: string
    title: string
    excerpt: string
    category?: string
    featured_image?: string
  }> = []

  try {
    const allPosts = await getAllBlogsFromSupabase()
    posts = allPosts.slice(0, 3).map(p => ({
      slug: p.slug,
      title: p.title,
      excerpt: p.excerpt || '',
      category: p.category,
      featured_image: p.featured_image,
    }))
  } catch {
    // If Supabase is unavailable, render nothing — the blog index link still works
    return null
  }

  if (posts.length === 0) return null

  const fallbackImg = 'https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png'

  return (
    <section className="py-8 bg-gradient-to-b from-white to-gray-50">
      <div className="container">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-4xl font-extrabold text-gray-900">📚 Featured Guides</h2>
            <p className="text-gray-600 mt-2 text-lg">Free tutorials to help you work faster</p>
          </div>
          <Link href="/blog" className="text-orange-600 font-semibold hover:text-orange-700">
            View All Articles →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((blog) => (
            <Link
              key={blog.slug}
              href={`/blog/${blog.slug}`}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all group"
            >
              <div className="p-4">
                <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl h-32 flex items-center justify-center mb-4">
                  <Image
                    src={blog.featured_image || fallbackImg}
                    alt={blog.title}
                    width={80}
                    height={80}
                    className="object-contain"
                    loading="lazy"
                  />
                </div>
                <span className="inline-block px-3 py-1 bg-orange-100 text-orange-800 text-xs font-semibold rounded-full mb-3">
                  {blog.category || 'Tools Guide'}
                </span>
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                  {blog.title}
                </h3>
                <p className="text-gray-600 text-sm line-clamp-3">{blog.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
