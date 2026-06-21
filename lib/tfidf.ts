export interface SummarizeOptions {
  length?: 'short' | 'medium' | 'long';
}

function splitSentences(text: string): string[] {
  // Keep sentence enders and trim
  return text
    .replace(/\n+/g, ' ')
    .split(/(?<=[.?!])\s+(?=[A-Z0-9"'`])/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

export function summarizeTFIDF(text: string, opts: SummarizeOptions = {}): string {
  const length = opts.length || 'medium';
  const sentences = splitSentences(text);
  if (sentences.length <= 2) return text;

  const docs = sentences.map((s) => tokenize(s));

  // Document frequency
  const df: Record<string, number> = {};
  for (const doc of docs) {
    const seen = new Set<string>();
    for (const term of doc) {
      if (!seen.has(term)) {
        df[term] = (df[term] || 0) + 1;
        seen.add(term);
      }
    }
  }

  const N = docs.length;
  const idf: Record<string, number> = {};
  for (const term in df) idf[term] = Math.log((N + 1) / (df[term] + 1)) + 1;

  // Sentence scores
  const scores: number[] = docs.map((doc) => {
    const tf: Record<string, number> = {};
    for (const t of doc) tf[t] = (tf[t] || 0) + 1;
    let score = 0;
    for (const term in tf) {
      score += tf[term] * (idf[term] || 0);
    }
    return score;
  });

  // Select top sentences
  let ratio = 0.5;
  if (length === 'short') ratio = 0.3;
  if (length === 'long') ratio = 0.8;
  const target = Math.max(1, Math.ceil(sentences.length * ratio));

  const idx = scores
    .map((s, i) => ({ s, i }))
    .sort((a, b) => b.s - a.s)
    .slice(0, target)
    .map((x) => x.i)
    .sort((a, b) => a - b); // keep original order

  const result = idx.map((i) => sentences[i]).join(' ');
  return result;
}

export default summarizeTFIDF;
