import { NextRequest, NextResponse } from 'next/server';

interface ModelSelection {
  model: string;
  category: string;
  reason: string;
}

// ============================================
// SMART MODEL SELECTOR
// ============================================
function selectBestModel(prompt: string): ModelSelection {
  const lowerPrompt = prompt.toLowerCase();

  // GEMINI - SEO, Content, Articles, Keywords
  if (
    lowerPrompt.includes('seo') ||
    lowerPrompt.includes('article') ||
    lowerPrompt.includes('blog') ||
    lowerPrompt.includes('keyword') ||
    lowerPrompt.includes('content') ||
    lowerPrompt.includes('meta') ||
    lowerPrompt.includes('description') ||
    lowerPrompt.includes('title')
  ) {
    return {
      model: 'gemini',
      category: 'SEO/Content',
      reason: '✨ Using Gemini for SEO optimization',
    };
  }

  // KIRO - Debugging, Error Fixing, Complex Issues
  if (
    lowerPrompt.includes('debug') ||
    lowerPrompt.includes('error') ||
    lowerPrompt.includes('fix') ||
    lowerPrompt.includes('issue') ||
    lowerPrompt.includes('bug') ||
    lowerPrompt.includes('problem') ||
    lowerPrompt.includes('why') ||
    lowerPrompt.includes('wrong')
  ) {
    return {
      model: 'kiro',
      category: 'Debugging',
      reason: '🔧 Using Kiro for complex debugging',
    };
  }

  // QWEN - Main coding (default)
  return {
    model: 'qwen',
    category: 'Code Generation',
    reason: '⚡ Using Qwen for code generation',
  };
}

// ============================================
// LOCAL CODE GENERATION (FALLBACK)
// ============================================
const codeTemplates: Record<string, string> = {
  'react-component': `'use client';

import { useState } from 'react';

export default function MyComponent() {
  const [state, setState] = useState('');

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">My Component</h1>
      <p className="mt-4">{state}</p>
    </div>
  );
}`,

  'typescript-function': `// Function with TypeScript
function myFunction(name: string, age: number): string {
  return \`\${name} is \${age} years old\`;
}

// Usage
const result = myFunction('John', 25);
console.log(result);`,

  'api-route': `import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  try {
    // Your logic here
    const data = { message: 'Success' };
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { error: 'Something went wrong' },
      { status: 500 }
    );
  }
}`,

  'react-hook': `import { useState, useEffect } from 'react';

export function useCustomHook() {
  const [state, setState] = useState(null);

  useEffect(() => {
    // Setup logic here
    return () => {
      // Cleanup logic here
    };
  }, []);

  return { state, setState };
}`,

  'tailwind-form': `'use client';

import { useState } from 'react';

export default function Form() {
  const [formData, setFormData] = useState({ name: '', email: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto p-6">
      <input
        type="text"
        placeholder="Name"
        className="w-full p-2 border rounded mb-4"
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
      />
      <input
        type="email"
        placeholder="Email"
        className="w-full p-2 border rounded mb-4"
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
      />
      <button className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600">
        Submit
      </button>
    </form>
  );
}`,

  'database-query': `// Example using Prisma
import { prisma } from '@/lib/prisma';

export async function getUserById(id: string) {
  try {
    const user = await prisma.user.findUnique({
      where: { id },
    });
    return user;
  } catch (error) {
    console.error('Database error:', error);
    throw error;
  }
}`,

  'seo-article': `# SEO-Optimized Article Title

## Introduction
Start with an engaging introduction that includes your target keyword naturally.

## Main Section
Develop your content with proper heading hierarchy.

### Subsection
Break down complex topics into manageable sections.

## Benefits
- Benefit 1
- Benefit 2
- Benefit 3

## Conclusion
End with a strong call-to-action.`,
};

function generateLocalCode(prompt: string): string {
  const lowerPrompt = prompt.toLowerCase();

  if (lowerPrompt.includes('react') && lowerPrompt.includes('component')) {
    return codeTemplates['react-component'];
  } else if (lowerPrompt.includes('typescript') || lowerPrompt.includes('function')) {
    return codeTemplates['typescript-function'];
  } else if (lowerPrompt.includes('api') || lowerPrompt.includes('route')) {
    return codeTemplates['api-route'];
  } else if (lowerPrompt.includes('hook')) {
    return codeTemplates['react-hook'];
  } else if (lowerPrompt.includes('form') || lowerPrompt.includes('input')) {
    return codeTemplates['tailwind-form'];
  } else if (lowerPrompt.includes('database') || lowerPrompt.includes('prisma')) {
    return codeTemplates['database-query'];
  } else if (lowerPrompt.includes('article') || lowerPrompt.includes('seo')) {
    return codeTemplates['seo-article'];
  }

  return `// Generated based on: ${prompt}\n// Add your code here`;
}

// ============================================
// MAIN API HANDLER
// ============================================
export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();

    if (!prompt || typeof prompt !== 'string') {
      return NextResponse.json(
        { error: 'Invalid prompt' },
        { status: 400 }
      );
    }

    // Select best model based on prompt
    const modelSelection = selectBestModel(prompt);

    // Respect header to force local-only behavior
    const forceLocal = (req.headers && (req.headers.get?.('x-force-local') === '1' || req.headers.get?.('x-force-local') === 'true'));

    // Local-first: generate a code snippet from templates immediately
    let generatedCode = generateLocalCode(prompt);
    let source = 'Local';
    let modelUsed = modelSelection.model;

    // If remote router is explicitly enabled and not forced-local, try remote for a higher-quality result
    if (!forceLocal && (process.env.GROQ_API_KEY || process.env.USE_GROQ_API || process.env.NEXT_PUBLIC_9ROUTER_URL)) {
      const routerUrl = process.env.NEXT_PUBLIC_9ROUTER_URL || 'http://localhost:20128/v1';
      try {
        const response = await fetch(`${routerUrl}/chat/completions`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            model: modelSelection.model,
            messages: [
              { role: 'system', content: 'You are an expert code generator. Write clean, secure, and well-documented code.' },
              { role: 'user', content: prompt },
            ],
            temperature: 0.7,
            max_tokens: 2000,
          }),
        });

        if (response.ok) {
          const data = await response.json();
          const remoteCode = data.choices?.[0]?.message?.content || '';
          if (remoteCode && remoteCode.trim().length > 0) {
            generatedCode = remoteCode;
            source = '9Router (Gemini)';
            modelUsed = modelSelection.model;
          }
        }
      } catch (routerError) {
        console.warn('Remote code generation failed; keeping local snippet', routerError);
      }
    }

    return NextResponse.json({
      success: true,
      code: generatedCode,
      language: 'typescript',
      model: modelUsed,
      category: modelSelection.category,
      reason: modelSelection.reason,
      source,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json(
      { error: 'Failed to generate code' },
      { status: 500 }
    );
  }
}
