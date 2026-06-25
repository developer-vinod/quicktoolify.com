import Link from 'next/link';
import { categories, type Category, type Tool } from '@/lib/categories';
import type { Metadata } from 'next';

interface SearchPageProps {
  searchParams: {
    q?: string;
  };
}

const allTools = categories.flatMap((category) =>
  category.tools.map((tool) => ({
    ...tool,
    categoryName: category.name,
    categorySlug: category.slug,
  })));

function normalize(value: string) {
  return value.trim().toLowerCase();
}

function getSearchResults(query: string) {
  const normalizedQuery = normalize(query);
  if (!normalizedQuery) return { tools: [], categories: [] };

  const tools = allTools.filter((tool) => {
    const haystack = [tool.name, tool.desc, tool.keyword || '', tool.slug].join(' ').toLowerCase();
    return haystack.includes(normalizedQuery);
  });

  const categoriesMatch = categories.filter((category) => {
    const haystack = [category.name, category.desc, category.slug].join(' ').toLowerCase();
    return haystack.includes(normalizedQuery) || category.tools.some((tool) =>
      [tool.name, tool.desc, tool.keyword || '', tool.slug].join(' ').toLowerCase().includes(normalizedQuery)
    );
  });

  return { tools, categories: categoriesMatch };
}

export const metadata: Metadata = {
  title: 'Search Tools — QuickToolify',
  description: 'Search QuickToolify tools and categories by name, description or keywords.',
};

export default function SearchPage({ searchParams }: SearchPageProps) {
  const query = searchParams.q ?? '';
  const { tools, categories: matchingCategories } = getSearchResults(query);

  return (
    <main className="container search-page">
      <section className="search-hero">
        <div>
          <p className="search-label">Search QuickToolify</p>
          <h1 className="search-title">Find the right tool in seconds</h1>
          <p className="search-subtitle">
            Search across 240+ free tools by name, category, keyword or purpose.
          </p>
        </div>
        <div className="search-query-box">
          <span className="search-query-label">Your query:</span>
          <strong className="search-query-text">{query || 'Type a tool name, category, or keyword'}</strong>
        </div>
      </section>

      {query ? (
        <section className="search-results">
          <div className="search-results-header">
            <div>
              <p className="search-results-count">{tools.length} tools found</p>
              <h2 className="search-results-title">Search results for "{query}"</h2>
            </div>
            {matchingCategories.length > 0 && (
              <div className="search-category-summary">
                <p>{matchingCategories.length} matching categories</p>
              </div>
            )}
          </div>

          {matchingCategories.length > 0 && (
            <div className="search-category-grid">
              {matchingCategories.map((category) => (
                <Link key={category.slug} href={`/category/${category.slug}`} className="search-category-card">
                  <span className="search-category-name">{category.name}</span>
                  <span className="search-category-desc">{category.desc}</span>
                  <span className="search-category-tools">{category.count} tools</span>
                </Link>
              ))}
            </div>
          )}

          {tools.length > 0 ? (
            <div className="search-tools-grid">
              {tools.map((tool) => (
                <Link key={tool.slug} href={`/tools/${tool.slug}`} className="search-tool-card">
                  <div>
                    <h3>{tool.name}</h3>
                    <p>{tool.desc}</p>
                  </div>
                  <span className="search-tool-meta">{tool.categoryName}</span>
                </Link>
              ))}
            </div>
          ) : (
            <div className="search-empty-state">
              <p>No tools matched your query.</p>
              <div className="search-empty-actions">
                <Link href="/category/image-tools" className="btn-explore-header">Browse Image Tools</Link>
                <Link href="/category/seo-tools" className="btn-nav-link">Browse SEO Tools</Link>
              </div>
            </div>
          )}
        </section>
      ) : (
        <section className="search-welcome">
          <div className="search-welcome-card">
            <h2>Smart search for every tool</h2>
            <p>Type any tool name, action, or keyword to find the best QuickToolify tool instantly.</p>
          </div>
          <div className="search-suggestions-grid">
            {['AI Image Generator', 'PDF Compressor', 'Meta Description Writer', 'Word Counter'].map((suggestion) => (
              <Link key={suggestion} href={`/search?q=${encodeURIComponent(suggestion)}`} className="search-suggestion-card">
                {suggestion}
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
