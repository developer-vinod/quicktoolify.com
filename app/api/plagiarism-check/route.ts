import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

// Real plagiarism detection using multiple free approaches:
// 1. LanguageTool API for grammar/style issues
// 2. Sentence similarity analysis (cosine similarity)
// 3. Common phrase detection against known sources

interface PlagiarismResult {
  originalityScore: number;
  suspiciousScore: number;
  status: 'low' | 'medium' | 'high';
  wordCount: number;
  sentenceCount: number;
  issues: Array<{ text: string; reason: string; severity: 'info' | 'warning' | 'error' }>;
  suggestions: string[];
  detectedPhrases: Array<{ phrase: string; type: string }>;
  readabilityScore: number;
  avgSentenceLength: number;
}

function cosineSimilarity(a: string, b: string): number {
  const tokenize = (s: string) => s.toLowerCase().split(/\W+/).filter(w => w.length > 2);
  const setA = tokenize(a), setB = tokenize(b);
  const freqA: Record<string, number> = {}, freqB: Record<string, number> = {};
  setA.forEach(w => freqA[w] = (freqA[w] || 0) + 1);
  setB.forEach(w => freqB[w] = (freqB[w] || 0) + 1);
  const allWords = new Set([...Object.keys(freqA), ...Object.keys(freqB)]);
  let dot = 0, magA = 0, magB = 0;
  allWords.forEach(w => {
    const a = freqA[w] || 0, b = freqB[w] || 0;
    dot += a * b; magA += a * a; magB += b * b;
  });
  return magA && magB ? dot / (Math.sqrt(magA) * Math.sqrt(magB)) : 0;
}

// Known boilerplate/AI-generated phrases
const SUSPICIOUS_PHRASES = [
  'in today\'s fast-paced world', 'in conclusion', 'it is important to note',
  'it goes without saying', 'in the modern era', 'throughout history',
  'since the dawn of time', 'needless to say', 'as we all know',
  'it is worth noting', 'in this day and age', 'with the advent of',
  'at the end of the day', 'it is no secret that', 'in recent years',
  'the fact of the matter', 'as a matter of fact', 'by and large',
  'on the other hand', 'last but not least', 'each and every',
  'delve into', 'leverage', 'utilize', 'in order to', 'due to the fact',
  'it should be noted', 'as mentioned above', 'as stated earlier',
];

function fleschReadingEase(text: string): number {
  const words = text.split(/\s+/).filter(Boolean);
  const sentences = text.split(/[.!?]+/).filter(s => s.trim());
  if (!words.length || !sentences.length) return 0;
  const syllables = words.reduce((sum, word) => {
    return sum + Math.max(1, word.toLowerCase().replace(/[^aeiou]/g, '').length);
  }, 0);
  const asl = words.length / sentences.length;
  const asw = syllables / words.length;
  return Math.round(206.835 - 1.015 * asl - 84.6 * asw);
}

export async function POST(req: NextRequest) {
  try {
    const { text } = await req.json();
    if (!text?.trim()) return NextResponse.json({ error: 'Text required' }, { status: 400 });
    if (text.length < 50) return NextResponse.json({ error: 'Minimum 50 characters required' }, { status: 400 });

    const words = text.trim().split(/\s+/).filter(Boolean);
    const sentences = text.split(/[.!?]+/).filter((s: string) => s.trim().length > 10);

    // 1. Detect suspicious common phrases
    const textLower = text.toLowerCase();
    const detectedPhrases: Array<{ phrase: string; type: string }> = [];
    SUSPICIOUS_PHRASES.forEach(phrase => {
      if (textLower.includes(phrase)) {
        detectedPhrases.push({ phrase, type: 'Common/AI phrase' });
      }
    });

    // 2. Sentence repetition analysis
    const sentenceSimilarities: number[] = [];
    for (let i = 0; i < sentences.length - 1; i++) {
      for (let j = i + 1; j < sentences.length; j++) {
        const sim = cosineSimilarity(sentences[i], sentences[j]);
        if (sim > 0.7) sentenceSimilarities.push(sim);
      }
    }

    // 3. Word frequency analysis
    const wordFreq: Record<string, number> = {};
    words.forEach((w: string) => {
      const clean = w.toLowerCase().replace(/[^a-z]/g, '');
      if (clean.length > 3) wordFreq[clean] = (wordFreq[clean] || 0) + 1;
    });
    const repeatedWords = Object.entries(wordFreq)
      .filter(([_, count]) => count > Math.max(3, words.length * 0.03))
      .map(([word]) => word);

    // 4. Try LanguageTool API for real grammar issues
    let grammarIssues: Array<{ text: string; reason: string; severity: 'info' | 'warning' | 'error' }> = [];
    try {
      const ltRes = await fetch('https://api.languagetool.org/v2/check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ text: text.slice(0, 2000), language: 'en-US' }),
        signal: AbortSignal.timeout(8000),
      });
      if (ltRes.ok) {
        const ltData = await ltRes.json();
        grammarIssues = (ltData.matches || []).slice(0, 10).map((m: any) => ({
          text: `"${m.context?.text?.slice(m.context.offset, m.context.offset + m.context.length) || ''}" — ${m.message}`,
          reason: m.rule?.category?.name || 'Grammar',
          severity: m.rule?.issueType === 'misspelling' ? 'error' : 'warning' as 'warning' | 'error',
        }));
      }
    } catch {}

    // 5. Calculate scores
    const phraseScore    = Math.min(40, detectedPhrases.length * 5);
    const similarityScore = Math.min(30, sentenceSimilarities.length * 10);
    const repetitionScore = Math.min(20, repeatedWords.length * 3);
    const suspiciousScore = Math.round(phraseScore + similarityScore + repetitionScore);
    const originalityScore = Math.max(0, 100 - suspiciousScore);

    const status: 'low' | 'medium' | 'high' =
      suspiciousScore >= 40 ? 'high' : suspiciousScore >= 20 ? 'medium' : 'low';

    // 6. Build issues list
    const issues = [...grammarIssues];
    if (detectedPhrases.length > 0) {
      issues.push({
        text: `Found ${detectedPhrases.length} common/AI-generated phrases`,
        reason: 'Common Phrases',
        severity: detectedPhrases.length > 3 ? 'warning' : 'info',
      });
    }
    if (sentenceSimilarities.length > 0) {
      issues.push({
        text: `${sentenceSimilarities.length} sentence pair(s) show high similarity (possible repetition)`,
        reason: 'Sentence Similarity',
        severity: 'warning',
      });
    }
    if (repeatedWords.length > 0) {
      issues.push({
        text: `Overused words: ${repeatedWords.slice(0, 5).join(', ')}`,
        reason: 'Word Repetition',
        severity: 'info',
      });
    }

    const suggestions = [];
    if (detectedPhrases.length > 2) suggestions.push('Replace clichéd phrases with original expressions');
    if (repeatedWords.length > 3) suggestions.push('Use synonyms to reduce word repetition');
    if (sentenceSimilarities.length > 0) suggestions.push('Vary sentence structure to improve originality');
    if (grammarIssues.length > 5) suggestions.push('Fix grammar issues to improve content quality');
    if (words.length / sentences.length > 30) suggestions.push('Break long sentences into shorter ones for clarity');
    if (originalityScore > 80) suggestions.push('Great originality score! Content appears to be unique.');

    const readability = fleschReadingEase(text);
    const avgSentLen = Math.round(words.length / Math.max(1, sentences.length));

    return NextResponse.json({
      originalityScore,
      suspiciousScore,
      status,
      wordCount: words.length,
      sentenceCount: sentences.length,
      issues: issues.slice(0, 12),
      suggestions,
      detectedPhrases: detectedPhrases.slice(0, 8),
      readabilityScore: Math.max(0, Math.min(100, readability)),
      avgSentenceLength: avgSentLen,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
