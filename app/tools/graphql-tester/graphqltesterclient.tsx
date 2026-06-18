'use client';

import { useState } from 'react';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import HowItWorks from '@/components/HowItWorks';
import FAQ from '@/components/FAQ';
import RelatedTools from '@/components/RelatedTools';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import CTABanner from '@/components/CTABanner';

interface GraphQLResponse {
  data?: Record<string, any>;
  errors?: Array<{ message: string }>;
}

export default function GraphQLTesterClient() {
  const [endpoint, setEndpoint] = useState('https://api.github.com/graphql');
  const [query, setQuery] = useState(
    `query {
  viewer {
    login
    name
  }
}`
  );
  const [variables, setVariables] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [aiSuggestions, setAiSuggestions] = useState('');
  const [loadingAI, setLoadingAI] = useState(false);

  const testQuery = async () => {
    if (!endpoint.trim() || !query.trim()) {
      setError('Please enter both endpoint URL and GraphQL query');
      return;
    }

    setLoading(true);
    setError('');
    setResponse('');

    try {
      const payload: Record<string, any> = { query };
      if (variables.trim()) {
        try {
          payload.variables = JSON.parse(variables);
        } catch {
          setError('Invalid JSON in variables field');
          setLoading(false);
          return;
        }
      }

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data: GraphQLResponse = await res.json();
      setResponse(JSON.stringify(data, null, 2));

      // Get AI suggestions
      if (data.errors) {
        getAISuggestions(data.errors[0].message, query);
      }
    } catch (err: any) {
      setError(`Error: ${err.message || 'Failed to execute query'}`);
    } finally {
      setLoading(false);
    }
  };

  const getAISuggestions = async (errorMsg: string, queryText: string) => {
    setLoadingAI(true);
    try {
      const prompt = `I got this GraphQL error: "${errorMsg}" when executing this query: ${queryText}. Can you suggest how to fix it?`;

      const res = await fetch(`https://api.groq.com/openai/v1/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${process.env.NEXT_PUBLIC_GROQ_API_KEY}`,
        },
        body: JSON.stringify({
          model: 'mixtral-8x7b-32768',
          messages: [{ role: 'user', content: prompt }],
          max_tokens: 500,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setAiSuggestions(data.choices?.[0]?.message?.content || '');
      }
    } catch (err) {
      console.log('AI suggestions not available');
    } finally {
      setLoadingAI(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(response);
    alert('Response copied to clipboard!');
  };

  const clearAll = () => {
    setEndpoint('https://api.github.com/graphql');
    setQuery('');
    setVariables('');
    setResponse('');
    setError('');
    setAiSuggestions('');
  };

  const loadSampleQuery = () => {
    setQuery(`query GetUser($login: String!) {
  user(login: $login) {
    name
    bio
    followers {
      totalCount
    }
  }
}`);
    setVariables(JSON.stringify({ login: 'octocat' }, null, 2));
  };

  return (
    <ToolLayout>
      <ToolHeader
        slug="graphql-tester"
        title="GraphQL Query Tester"
        subtitle="Test GraphQL APIs and debug queries"
        description="Test GraphQL queries and mutations against any GraphQL API endpoint. Get instant results with detailed response inspection. AI-powered error suggestions included."
        reviews="5120"
        categorySlug="developer-tools"
      />

      <SimpleAdSlots position="top" />

      <div className="space-y-6 mb-8">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-2">GraphQL Endpoint URL</label>
            <input
              type="url"
              value={endpoint}
              onChange={(e) => setEndpoint(e.target.value)}
              placeholder="https://api.github.com/graphql"
              className="w-full p-3 border-2 border-gray-300 rounded-lg font-mono text-sm focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">GraphQL Query</label>
            <textarea
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter your GraphQL query here..."
              className="w-full h-64 p-3 border-2 border-gray-300 rounded-lg font-mono text-sm focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Variables (JSON)</label>
            <textarea
              value={variables}
              onChange={(e) => setVariables(e.target.value)}
              placeholder='{&#10;  "key": "value"&#10;}'
              className="w-full h-32 p-3 border-2 border-gray-300 rounded-lg font-mono text-sm focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={testQuery}
              disabled={loading}
              className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-400 font-medium transition"
            >
              {loading ? 'Testing...' : 'Execute Query'}
            </button>
            <button
              onClick={loadSampleQuery}
              className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 font-medium transition"
            >
              Load Sample
            </button>
            <button
              onClick={clearAll}
              className="px-6 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 font-medium transition"
            >
              Clear All
            </button>
          </div>

          {error && (
            <div className="p-4 bg-red-50 border-l-4 border-red-500 rounded">
              <p className="font-semibold text-red-700">Error:</p>
              <p className="text-red-600 text-sm mt-1">{error}</p>
            </div>
          )}
        </div>

        {response && (
          <div className="space-y-4">
            <div className="flex gap-3">
              <button
                onClick={copyToClipboard}
                className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 font-medium transition text-sm"
              >
                Copy Response
              </button>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold">Response</label>
              <pre className="p-4 bg-gray-900 text-green-400 rounded-lg overflow-x-auto text-xs max-h-64 font-mono">
                {response}
              </pre>
            </div>

            {aiSuggestions && (
              <div className="p-4 bg-blue-50 border-l-4 border-blue-500 rounded">
                <p className="font-semibold text-blue-700 mb-2">🤖 AI Suggestion:</p>
                <p className="text-blue-600 text-sm">{aiSuggestions}</p>
              </div>
            )}

            {loadingAI && (
              <div className="p-4 bg-blue-50 border-l-4 border-blue-500 rounded">
                <p className="font-semibold text-blue-700">Getting AI suggestions...</p>
              </div>
            )}
          </div>
        )}
      </div>

      <SimpleAdSlots position="middle" />

      <HowItWorks
        steps={[
          {
            number: '1',
            title: 'Enter GraphQL Endpoint',
            description: 'Provide the GraphQL API endpoint URL you want to test against.',
          },
          {
            number: '2',
            title: 'Write a Query',
            description: 'Enter your GraphQL query or mutation. Use the sample to see a working example.',
          },
          {
            number: '3',
            title: 'Add Variables (Optional)',
            description: 'If needed, provide any variables as JSON to pass to your query.',
          },
          {
            number: '4',
            title: 'Execute & Debug',
            description: 'Click Execute Query to test it. Get AI-powered suggestions for errors.',
          },
        ]}
      />

      <FAQ
        faqs={[
          {
            question: 'What is GraphQL?',
            answer:
              'GraphQL is a query language for APIs that allows clients to request exactly the data they need. It provides a more efficient, powerful and flexible alternative to traditional REST APIs.',
          },
          {
            question: 'Where can I test GraphQL queries?',
            answer:
              'You can use this tool with any public GraphQL API endpoint. Popular examples include GitHub API, Shopify, Twitter, and many others.',
          },
          {
            question: 'Do I need authentication?',
            answer:
              'It depends on the GraphQL API. Public APIs dont require authentication. For protected APIs, youll need to add authentication headers in your request.',
          },
          {
            question: 'What does the AI suggestion do?',
            answer:
              'When your query returns an error, our AI analyzes it and provides suggestions on how to fix your GraphQL query using Groq AI.',
          },
        ]}
      />

      <RelatedTools
        title="Related Developer Tools"
        tools={[
          { name: 'JSON Formatter', slug: 'json-formatter', description: 'Format and validate JSON' },
          { name: 'JWT Decoder', slug: 'jwt-decoder', description: 'Decode JWT tokens' },
          { name: 'URL Encoder/Decoder', slug: 'url-encoder', description: 'Encode and decode URLs' },
        ]}
      />

      <SimpleAdSlots position="bottom" />

      <CTABanner />
    </ToolLayout>
  );
}
