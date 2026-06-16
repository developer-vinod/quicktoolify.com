'use client';
import { useState } from 'react';

const LOREM_WORDS = ['lorem', 'ipsum', 'dolor', 'sit', 'amet', 'consectetur', 'adipiscing', 'elit', 'sed', 'do', 'eiusmod', 'tempor', 'incididunt', 'ut', 'labore', 'et', 'dolore', 'magna', 'aliqua', 'enim', 'ad', 'minim', 'veniam', 'quis', 'nostrud', 'exercitation', 'ullamco', 'laboris', 'nisi', 'aliquip', 'ex', 'ea', 'commodo', 'consequat', 'duis', 'aute', 'irure', 'in', 'reprehenderit', 'voluptate', 'velit', 'esse', 'cillum', 'fugiat', 'nulla', 'pariatur', 'excepteur', 'sint', 'occaecat', 'cupidatat', 'non', 'proident', 'sunt', 'culpa', 'qui', 'officia', 'deserunt', 'mollit', 'anim', 'id', 'est', 'laborum', 'perspiciatis', 'unde', 'omnis', 'iste', 'natus', 'error', 'accusantium', 'doloremque', 'laudantium', 'totam', 'rem', 'aperiam', 'eaque', 'ipsa', 'quae', 'ab', 'illo', 'inventore', 'veritatis', 'quasi', 'architecto', 'beatae', 'vitae', 'dicta', 'explicabo', 'nemo', 'ipsam', 'quia', 'voluptas', 'aspernatur', 'odit', 'fugit', 'consequuntur', 'magni', 'dolores', 'eos', 'ratione', 'sequi', 'nesciunt', 'neque', 'porro', 'quisquam', 'dolorem'];

function randWord() { return LOREM_WORDS[Math.floor(Math.random() * LOREM_WORDS.length)]; }
function randSentence(minW = 8, maxW = 16) {
  const len = minW + Math.floor(Math.random() * (maxW - minW));
  const words = Array.from({ length: len }, randWord);
  words[0] = words[0].charAt(0).toUpperCase() + words[0].slice(1);
  return words.join(' ') + '.';
}
function randParagraph(minS = 4, maxS = 7) {
  const len = minS + Math.floor(Math.random() * (maxS - minS));
  return Array.from({ length: len }, randSentence).join(' ');
}

export default function LoremIpsumClient() {
  const [type, setType] = useState<'paragraphs' | 'sentences' | 'words' | 'bytes'>('paragraphs');
  const [count, setCount] = useState(5);
  const [startLorem, setStartLorem] = useState(true);
  const [output, setOutput] = useState('');
  const [copied, setCopied] = useState(false);

  const generate = () => {
    let result = '';
    switch (type) {
      case 'paragraphs': {
        const paras = Array.from({ length: count }, (_, i) => {
          const p = randParagraph();
          if (i === 0 && startLorem) return 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. ' + p;
          return p;
        });
        result = paras.join('\n\n');
        break;
      }
      case 'sentences': {
        const sents = Array.from({ length: count }, (_, i) => {
          if (i === 0 && startLorem) return 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.';
          return randSentence();
        });
        result = sents.join(' ');
        break;
      }
      case 'words': {
        const words = Array.from({ length: count }, randWord);
        if (startLorem && count > 4) {
          words[0] = 'Lorem'; words[1] = 'ipsum'; words[2] = 'dolor'; words[3] = 'sit'; words[4] = 'amet';
        }
        result = words.join(' ');
        break;
      }
      case 'bytes': {
        let text = '';
        while (text.length < count) text += randParagraph() + '\n\n';
        result = text.slice(0, count);
        break;
      }
    }
    setOutput(result);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="lorem-wrap">
      <div className="lorem-controls">
        <div className="lorem-type-row">
          {(['paragraphs', 'sentences', 'words', 'bytes'] as const).map(t => (
            <button key={t} onClick={() => setType(t)} className={`lorem-type-btn ${type === t ? 'lorem-active' : ''}`}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
        <div className="lorem-count-row">
          <label className="lorem-label">
            Number of {type}:
            <input
              type="number"
              min={1}
              max={type === 'bytes' ? 100000 : 500}
              value={count}
              onChange={e => setCount(Math.max(1, Number(e.target.value)))}
              className="lorem-count-input"
            />
          </label>
          <label className="lorem-checkbox">
            <input type="checkbox" checked={startLorem} onChange={e => setStartLorem(e.target.checked)} />
            Start with "Lorem ipsum..."
          </label>
          <button onClick={generate} className="lorem-gen-btn">Generate</button>
        </div>
      </div>

      {output && (
        <div className="lorem-output-box">
          <div className="lorem-output-header">
            <span>{output.split(/\s+/).length} words · {output.length} characters</span>
            <button onClick={handleCopy} className="lorem-copy-btn">{copied ? '✓ Copied!' : 'Copy All'}</button>
          </div>
          <div className="lorem-output-text">{output}</div>
        </div>
      )}
    </div>
  );
}
