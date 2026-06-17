'use client';

import { useState } from 'react';
import { Copy, Loader, Zap, Brain, Bug, FileText } from 'lucide-react';

interface GeneratedResponse {
  code: string;
  model: string;
  category: string;
  reason: string;
  language: string;
  source: string;
}

export default function CodeGenWithCopilot() {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState<GeneratedResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError('कृपया code describe करो');
      return;
    }

    setLoading(true);
    setError('');
    setResponse(null);

    try {
      const fetchResponse = await fetch('/api/code-generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt }),
      });

      if (!fetchResponse.ok) {
        throw new Error('Failed to generate code');
      }

      const data = await fetchResponse.json();
      setResponse(data);
    } catch (err) {
      setError(`Error: ${err instanceof Error ? err.message : 'Unknown error occurred'}`);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (response?.code) {
      navigator.clipboard.writeText(response.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      handleGenerate();
    }
  };

  const getModelIcon = (model: string) => {
    switch (model.toLowerCase()) {
      case 'qwen':
        return <Zap className="w-4 h-4" />;
      case 'kiro':
        return <Bug className="w-4 h-4" />;
      case 'gemini':
        return <FileText className="w-4 h-4" />;
      default:
        return <Brain className="w-4 h-4" />;
    }
  };

  const getModelColor = (model: string) => {
    switch (model.toLowerCase()) {
      case 'qwen':
        return 'from-blue-500 to-blue-600 text-blue-100';
      case 'kiro':
        return 'from-purple-500 to-purple-600 text-purple-100';
      case 'gemini':
        return 'from-orange-500 to-orange-600 text-orange-100';
      default:
        return 'from-gray-500 to-gray-600 text-gray-100';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Brain className="w-8 h-8 text-amber-400" />
            <h1 className="text-4xl md:text-5xl font-bold text-white">
              Smart Code Generator
            </h1>
          </div>
          <p className="text-lg text-slate-300">
            ✨ AI-Powered Code Generation - Qwen + Kiro + Gemini via 9Router
          </p>
          <p className="text-sm text-slate-400 mt-2">
            Powered by 9Router (60+ AI providers) • Automatically selects the best model
          </p>
        </div>

        {/* Model Selection Info */}
        <div className="grid md:grid-cols-3 gap-3 mb-8">
          <div className="bg-slate-800 border border-blue-500 border-opacity-30 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-5 h-5 text-blue-400" />
              <span className="font-semibold text-blue-300">Qwen</span>
            </div>
            <p className="text-sm text-slate-400">Main code generation & complex logic</p>
          </div>
          <div className="bg-slate-800 border border-purple-500 border-opacity-30 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Bug className="w-5 h-5 text-purple-400" />
              <span className="font-semibold text-purple-300">Kiro</span>
            </div>
            <p className="text-sm text-slate-400">Debugging & error fixing</p>
          </div>
          <div className="bg-slate-800 border border-orange-500 border-opacity-30 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <FileText className="w-5 h-5 text-orange-400" />
              <span className="font-semibold text-orange-300">Gemini</span>
            </div>
            <p className="text-sm text-slate-400">SEO content & articles</p>
          </div>
        </div>

        {/* Main Container */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Input Section */}
          <div className="space-y-4">
            <div className="bg-slate-800 rounded-lg p-6 shadow-xl">
              <label className="block text-lg font-semibold text-white mb-3">
                📝 What do you need?
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={`Examples:
• React form component
• Debug fetch error
• SEO meta tags
• TypeScript utility
• Fix async issue`}
                className="w-full h-48 p-4 bg-slate-700 text-white rounded-lg border border-slate-600 focus:border-amber-400 focus:outline-none placeholder-slate-400 resize-none"
              />

              <div className="mt-4 flex gap-3">
                <button
                  onClick={handleGenerate}
                  disabled={loading || !prompt.trim()}
                  className="flex-1 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 disabled:opacity-50 disabled:cursor-not-allowed text-black font-bold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition"
                >
                  {loading ? (
                    <>
                      <Loader className="w-5 h-5 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Brain className="w-5 h-5" />
                      Generate with AI
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Info Box */}
            <div className="bg-green-900 border-l-4 border-green-500 p-4 rounded-lg">
              <p className="text-green-100 font-semibold flex items-center gap-2">
                ✅ 100% Free - No API Keys Needed
              </p>
              <p className="text-green-200 text-sm mt-1">
                Unlimited generations • Smart model routing • Zero credits
              </p>
            </div>
          </div>

          {/* Output Section */}
          <div className="space-y-4">
            {error && (
              <div className="bg-red-900 border-l-4 border-red-500 p-4 rounded-lg">
                <p className="text-red-100 font-semibold">❌ Error</p>
                <p className="text-red-200 text-sm mt-1">{error}</p>
              </div>
            )}

            {response && (
              <div className="bg-slate-800 rounded-lg p-6 shadow-xl">
                {/* Model Badge */}
                <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4 bg-gradient-to-r ${getModelColor(response.model)}`}>
                  {getModelIcon(response.model)}
                  <span className="font-semibold capitalize">{response.model}</span>
                  <span className="text-sm">— {response.category}</span>
                </div>

                {/* Source Badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1 ml-2 mb-4 rounded-full bg-slate-700 text-xs font-semibold text-slate-200">
                  {response.source === '9Router' ? '🌐 9Router' : '💻 Local'}
                </div>

                {/* Reason */}
                <p className="text-sm text-slate-400 mb-4 italic block">
                  {response.reason}
                </p>

                {/* Code Display */}
                <div className="flex items-center justify-between mb-4">
                  <label className="text-lg font-semibold text-white">
                    💻 Generated {response.language.toUpperCase()}
                  </label>
                  <button
                    onClick={handleCopy}
                    className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition"
                  >
                    <Copy className="w-4 h-4" />
                    {copied ? 'Copied!' : 'Copy'}
                  </button>
                </div>

                <pre className="bg-slate-900 text-green-400 p-4 rounded-lg overflow-auto max-h-96 font-mono text-sm border border-slate-700">
                  <code>{response.code}</code>
                </pre>
              </div>
            )}

            {!response && !error && (
              <div className="bg-slate-800 rounded-lg p-6 shadow-xl border border-slate-700 border-dashed">
                <p className="text-slate-300 text-center py-12">
                  👈 Describe what you need and let AI choose the best model
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Features */}
        <div className="mt-12 grid md:grid-cols-4 gap-4">
          <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
            <p className="font-semibold text-white mb-2">⚡ Instant</p>
            <p className="text-slate-400 text-sm">Get code instantly</p>
          </div>
          <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
            <p className="font-semibold text-white mb-2">🤖 Smart Routing</p>
            <p className="text-slate-400 text-sm">Auto-selects best model</p>
          </div>
          <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
            <p className="font-semibold text-white mb-2">🆓 Completely Free</p>
            <p className="text-slate-400 text-sm">No credits or API keys</p>
          </div>
          <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
            <p className="font-semibold text-white mb-2">📋 Easy Copy</p>
            <p className="text-slate-400 text-sm">One-click copy</p>
          </div>
        </div>
      </div>
    </div>
  );
}
