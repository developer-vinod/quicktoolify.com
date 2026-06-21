const fetch = global.fetch || require('node-fetch');

async function run() {
  const base = 'http://localhost:3001/api';

  const tests = [
    {
      path: 'paraphrase',
      body: { text: 'This is a good test to see if the paraphrase works and it should replace some words and make it better.', style: 'casual' },
    },
    {
      path: 'content-optimize',
      body: { content: 'This is a short sample content to test optimization and readability improvements. It needs headers and better flow.', focusArea: 'engagement' },
    },
    {
      path: 'grammar-check',
      body: { text: 'this is a test with  double  spaces and the the repeated words. lowercase sentence.' },
    },
    {
      path: 'article-generate',
      body: { topic: 'Test Automation', keywords: 'automation,testing', tone: 'informal', length: 'short' },
    },
  ];

  for (const t of tests) {
    try {
      const res = await fetch(`${base}/${t.path}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-force-local': '1' },
        body: JSON.stringify(t.body),
      });
      const json = await res.json();
      console.log('==>', t.path, res.status, JSON.stringify(json));
    } catch (err) {
      console.error('ERROR', t.path, err.message);
    }
  }
}

run().catch((e) => { console.error(e); process.exit(1); });
