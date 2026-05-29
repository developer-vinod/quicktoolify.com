import type { Tool } from '@/types';

export interface Tool {
  name: string;
  slug: string;
  desc: string;
  isLive: boolean;
  badge?: string;
}

export interface Category {
  name: string;
  slug: string;
  desc: string;
  color: string;
  bg: string;
  count: string;
  tools: Tool[];
}

export const categories: Category[] = [
  {
    name: 'Image Tools',
    slug: 'image-tools',
    desc: 'Edit, convert & enhance images instantly.',
    color: '#3b82f6',
    bg: '#dbeafe',
    count: '1',
    tools: [
      { name: 'Image Background Remover', slug: 'image-background-remover', desc: 'Remove image backgrounds instantly with AI. 100% free, no signup needed.', isLive: true, badge: 'LIVE' },
    ],
  },
  {
    name: 'AI Writer Tools',
    slug: 'ai-writer-tools',
    desc: 'Write, rewrite & generate content with AI.',
    color: '#ef4444',
    bg: '#fee2e2',
    count: '0',
    tools: []
  },
  {
    name: 'Image Tools',
    slug: 'image-tools',
    desc: 'Edit, convert & enhance images instantly.',
    color: '#3b82f6',
    bg: '#dbeafe',
    count: '1',
    tools: [
      { name: 'Image Background Remover', slug: 'image-background-remover', desc: 'Remove image backgrounds instantly with AI. 100% free, no signup needed.', isLive: true, badge: 'LIVE' },
    ],
  },
  {
    name: 'SEO Tools',
    slug: 'seo-tools',
    desc: 'Optimize, analyze & rank higher on search.',
    color: '#ec4899',
    bg: '#fce7f3',
    count: '0',
    tools: []
  },
  {
    name: 'PDF Tools',
    slug: 'pdf-tools',
    desc: 'Convert, edit & manage PDFs with ease.',
    color: '#8b5cf6',
    bg: '#ede9fe',
    count: '0',
    tools: []
  },
  {
    name: 'Developer Tools',
    slug: 'developer-tools',
    desc: 'Code, format, convert & debug like a pro.',
    color: '#4f46e5',
    bg: '#e0e7ff',
    count: '0',
    tools: []
  },
  {
    name: 'Text Tools',
    slug: 'text-tools',
    desc: 'Modify, analyze & improve your text.',
    color: '#10b981',
    bg: '#d1fae5',
    count: '0',
    tools: []
  },
  {
    name: 'Converter Tools',
    slug: 'converter-tools',
    desc: 'Convert files, units & formats instantly.',
    color: '#7c3aed',
    bg: '#f5f3ff',
    count: '0',
    tools: []
  },
  {
    name: 'Video Tools',
    slug: 'video-tools',
    desc: 'Edit, convert & optimize videos easily.',
    color: '#06b6d4',
    bg: '#cffafe',
    count: '0',
    tools: []
  },
  {
    name: 'Audio Tools',
    slug: 'audio-tools',
    desc: 'Convert, edit & enhance audio files.',
    color: '#ec4899',
    bg: '#fce7f3',
    count: '0',
    tools: []
  },
  {
    name: 'Unit Converter',
    slug: 'unit-converter',
    desc: 'Convert between 1000+ units instantly.',
    color: '#6366f1',
    bg: '#e0e7ff',
    count: '0',
    tools: []
  },
  {
    name: 'Excel Tools',
    slug: 'excel-tools',
    desc: 'Simplify Excel tasks & boost productivity.',
    color: '#16a34a',
    bg: '#dcfce7',
    count: '0',
    tools: []
  },
  {
    name: 'Color Tools',
    slug: 'color-tools',
    desc: 'Pick, convert & create perfect colors.',
    color: '#f59e0b',
    bg: '#fef3c7',
    count: '0',
    tools: []
  },
  {
    name: 'Random Tools',
    slug: 'random-tools',
    desc: 'Generate, decide & get random results.',
    color: '#10b981',
    bg: '#d1fae5',
    count: '0',
    tools: []
  },
  {
    name: 'Web Tools',
    slug: 'web-tools',
    desc: 'Analyze, check & improve web performance.',
    color: '#3b82f6',
    bg: '#dbeafe',
    count: '0',
    tools: []
  },
  {
    name: 'Date & Time Tools',
    slug: 'date-time-tools',
    desc: 'Calculate, convert & manage dates easily.',
    color: '#ef4444',
    bg: '#fee2e2',
    count: '0',
    tools: []
  },
  {
    name: 'File Tools',
    slug: 'file-tools',
    desc: 'Split, merge, compress & manage files.',
    color: '#f59e0b',
    bg: '#fef3c7',
    count: '0',
    tools: []
  }
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
