"use client";

import { useState } from "react";

export default function TestGeoAPI() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string>("");

  const testTopics = [
    { keyword: "best free pdf compressor us 2026", category: "pdf", targetCountry: "US" },
    { keyword: "passport photo maker online free uk standards 2026", category: "image", targetCountry: "UK" },
    { keyword: "mortgage calculator canada 2026 monthly payment", category: "calculator", targetCountry: "CA" },
    { keyword: "remove background from photo free online australia", category: "image", targetCountry: "AU" },
    { keyword: "gst calculator singapore 2026 free online", category: "calculator", targetCountry: "SG" },
  ];

  async function testAPI(topic: any) {
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch("/api/blog/generate-content-geo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(topic),
      });

      const data = await response.json();

      if (response.ok) {
        setResult(data);
      } else {
        setError(data.error || "API Error");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-2">🌍 Geo-Targeted Blog API Tester</h1>
        <p className="text-gray-600 mb-8">
          Test the geo-targeted blog generation API for US/UK/CA/AU/SG
        </p>

        {/* Test Topics */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Quick Test Topics</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {testTopics.map((topic, idx) => (
              <button
                key={idx}
                onClick={() => testAPI(topic)}
                disabled={loading}
                className="text-left p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xl">{getCountryFlag(topic.targetCountry)}</span>
                  <span className="text-xs font-semibold text-blue-600 bg-blue-100 px-2 py-1 rounded">
                    {topic.targetCountry}
                  </span>
                </div>
                <p className="text-sm font-medium text-gray-800 line-clamp-2">
                  {topic.keyword}
                </p>
                <p className="text-xs text-gray-500 mt-1">Category: {topic.category}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-blue-800 font-medium">Generating geo-targeted blog post...</p>
            <p className="text-blue-600 text-sm mt-2">This may take 30-60 seconds</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-50 border-2 border-red-200 rounded-lg p-6">
            <h3 className="text-red-800 font-semibold mb-2">❌ Error</h3>
            <p className="text-red-600">{error}</p>
          </div>
        )}

        {/* Success State */}
        {result && result.success && (
          <div className="bg-green-50 border-2 border-green-200 rounded-lg p-6">
            <h3 className="text-green-800 font-semibold mb-4 flex items-center">
              ✅ Blog Post Generated Successfully!
            </h3>

            <div className="space-y-4">
              {/* Title */}
              <div className="bg-white rounded-lg p-4">
                <label className="text-xs font-semibold text-gray-500 uppercase">Title</label>
                <p className="text-lg font-bold text-gray-800 mt-1">
                  {result.blogPost.title}
                </p>
              </div>

              {/* Meta Info */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <div className="bg-white rounded-lg p-3">
                  <label className="text-xs font-semibold text-gray-500">Country</label>
                  <p className="text-xl font-bold text-blue-600 mt-1">
                    {getCountryFlag(result.blogPost.targetCountry)} {result.blogPost.targetCountry}
                  </p>
                </div>
                <div className="bg-white rounded-lg p-3">
                  <label className="text-xs font-semibold text-gray-500">Word Count</label>
                  <p className="text-xl font-bold text-green-600 mt-1">
                    {result.blogPost.wordCount}
                  </p>
                </div>
                <div className="bg-white rounded-lg p-3">
                  <label className="text-xs font-semibold text-gray-500">Category</label>
                  <p className="text-xl font-bold text-purple-600 mt-1">
                    {result.blogPost.category}
                  </p>
                </div>
                <div className="bg-white rounded-lg p-3">
                  <label className="text-xs font-semibold text-gray-500">Slug</label>
                  <p className="text-sm text-gray-600 mt-1 truncate">
                    {result.blogPost.slug}
                  </p>
                </div>
              </div>

              {/* Meta Description */}
              <div className="bg-white rounded-lg p-4">
                <label className="text-xs font-semibold text-gray-500 uppercase">
                  Meta Description
                </label>
                <p className="text-sm text-gray-700 mt-1">
                  {result.blogPost.metaDescription}
                </p>
              </div>

              {/* Content Preview */}
              <div className="bg-white rounded-lg p-4">
                <label className="text-xs font-semibold text-gray-500 uppercase mb-2 block">
                  Content Preview (First 500 chars)
                </label>
                <div className="prose prose-sm max-w-none">
                  <pre className="whitespace-pre-wrap text-xs bg-gray-50 p-3 rounded border">
                    {result.blogPost.content.substring(0, 500)}...
                  </pre>
                </div>
              </div>

              {/* Full Content (Collapsible) */}
              <details className="bg-white rounded-lg p-4">
                <summary className="text-xs font-semibold text-gray-500 uppercase cursor-pointer">
                  📄 View Full Content (Click to expand)
                </summary>
                <div className="prose prose-sm max-w-none mt-4">
                  <pre className="whitespace-pre-wrap text-xs bg-gray-50 p-3 rounded border max-h-96 overflow-y-auto">
                    {result.blogPost.content}
                  </pre>
                </div>
              </details>

              {/* Copy Button */}
              <button
                onClick={() => {
                  navigator.clipboard.writeText(result.blogPost.content);
                  alert("Content copied to clipboard!");
                }}
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                📋 Copy Full Content to Clipboard
              </button>
            </div>
          </div>
        )}

        {/* Instructions */}
        <div className="mt-8 bg-gray-100 rounded-lg p-6">
          <h3 className="font-semibold mb-3">📖 How to Use:</h3>
          <ol className="list-decimal list-inside space-y-2 text-sm text-gray-700">
            <li>Click any test topic button above</li>
            <li>Wait 30-60 seconds for generation</li>
            <li>Review the generated content</li>
            <li>Copy content and publish to your blog</li>
            <li>Track traffic from target country in Google Analytics</li>
          </ol>

          <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded">
            <p className="text-sm text-yellow-800">
              <strong>💡 Pro Tip:</strong> US posts have highest CPM ($4-5). Start with US topics first!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function getCountryFlag(country: string): string {
  const flags: Record<string, string> = {
    US: "🇺🇸",
    UK: "🇬🇧",
    CA: "🇨🇦",
    AU: "🇦🇺",
    SG: "🇸🇬",
    DE: "🇩🇪",
    GLOBAL: "🌍",
  };
  return flags[country] || "🌍";
}
