'use client';
import { useState } from 'react';
import { useCallback } from 'react';

export default function TextEncryptionToolClient() {
  const [plaintext, setPlaintext] = useState('');
  const [ciphertext, setCiphertext] = useState('');
  const [password, setPassword] = useState('');
  const [method, setMethod] = useState<'encrypt' | 'decrypt'>('encrypt');
  const [encryptionType, setEncryptionType] = useState('base64');
  const [copied, setCopied] = useState(false);

  // Simple XOR encryption
  const xorEncrypt = useCallback((text: string, key: string): string => {
    let result = '';
    for (let i = 0; i < text.length; i++) {
      result += String.fromCharCode(text.charCodeAt(i) ^ key.charCodeAt(i % key.length));
    }
    return btoa(result); // Convert to base64 for display
  }, []);

  const xorDecrypt = useCallback((encrypted: string, key: string): string => {
    try {
      const result = atob(encrypted);
      let decrypted = '';
      for (let i = 0; i < result.length; i++) {
        decrypted += String.fromCharCode(result.charCodeAt(i) ^ key.charCodeAt(i % key.length));
      }
      return decrypted;
    } catch {
      return 'Invalid encrypted text';
    }
  }, []);

  const handleEncrypt = () => {
    if (!plaintext || !password || encryptionType === 'base64') return;

    if (encryptionType === 'xor') {
      const result = xorEncrypt(plaintext, password);
      setCiphertext(result);
    }
  };

  const handleDecrypt = () => {
    if (!ciphertext || !password || encryptionType === 'base64') return;

    if (encryptionType === 'xor') {
      const result = xorDecrypt(ciphertext, password);
      setPlaintext(result);
    }
  };

  const handleBase64Encode = () => {
    if (!plaintext) return;
    setCiphertext(btoa(plaintext));
  };

  const handleBase64Decode = () => {
    if (!ciphertext) return;
    try {
      setPlaintext(atob(ciphertext));
    } catch {
      setPlaintext('Invalid base64 text');
    }
  };

  const handleCopy = () => {
    const text = method === 'encrypt' ? ciphertext : plaintext;
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="uploader-section">
      <div className="jf-wrapper">
        <div className="jf-toolbar">
          <div className="jf-toolbar-left">
            <select aria-label="Encryption type" value={encryptionType} onChange={(e) => setEncryptionType(e.target.value)} className="jf-btn" style={{ padding: '8px 12px' }}>
              <option value="base64">Base64</option>
              <option value="xor">XOR Cipher</option>
            </select>
            <select aria-label="Encryption method" value={method} onChange={(e) => setMethod(e.target.value as any)} className="jf-btn" style={{ padding: '8px 12px', marginLeft: '8px' }}>
              <option value="encrypt">Encrypt</option>
              <option value="decrypt">Decrypt</option>
            </select>
          </div>
          <div className="jf-toolbar-right">
            <button onClick={handleCopy} disabled={method === 'encrypt' ? !ciphertext : !plaintext} className="jf-btn jf-btn-primary">
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
        </div>

        <div className="jf-editors">
          <div className="jf-editor-col">
            <div className="jf-editor-header">
              <span className="jf-editor-label">{method === 'encrypt' ? 'Plain Text' : 'Encrypted Text'}</span>
              <span className="jf-editor-meta">{method === 'encrypt' ? plaintext.length : ciphertext.length} chars</span>
            </div>
            <textarea
              value={method === 'encrypt' ? plaintext : ciphertext}
              onChange={(e) => (method === 'encrypt' ? setPlaintext(e.target.value) : setCiphertext(e.target.value))}
              className="jf-textarea"
              placeholder={method === 'encrypt' ? 'Paste text to encrypt...' : 'Paste encrypted text to decrypt...'}
              style={{ minHeight: '300px' }}
            />
          </div>

          <div className="jf-divider">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>

          <div className="jf-editor-col">
            <div className="jf-editor-header">
              <span className="jf-editor-label">{method === 'encrypt' ? 'Encrypted Text' : 'Plain Text'}</span>
              <span className="jf-editor-meta">{method === 'encrypt' ? ciphertext.length : plaintext.length} chars</span>
            </div>
            <textarea
              value={method === 'encrypt' ? ciphertext : plaintext}
              readOnly
              className="jf-textarea"
              placeholder={method === 'encrypt' ? 'Encrypted result will appear here...' : 'Decrypted result will appear here...'}
              style={{ minHeight: '300px', backgroundColor: '#f8fafc' }}
            />

            <div style={{ marginTop: 16, display: 'flex', gap: '8px' }}>
              {encryptionType === 'base64' ? (
                <>
                  <button onClick={handleBase64Encode} className="jf-btn jf-btn-primary" style={{ flex: 1 }}>
                    Base64 Encode
                  </button>
                  <button onClick={handleBase64Decode} className="jf-btn jf-btn-primary" style={{ flex: 1 }}>
                    Base64 Decode
                  </button>
                </>
              ) : (
                <>
                  {password && (
                    <>
                      <button onClick={handleEncrypt} className="jf-btn jf-btn-primary" style={{ flex: 1 }}>
                        Encrypt
                      </button>
                      <button onClick={handleDecrypt} className="jf-btn jf-btn-primary" style={{ flex: 1 }}>
                        Decrypt
                      </button>
                    </>
                  )}
                </>
              )}
            </div>

            {encryptionType === 'xor' && (
              <div style={{ marginTop: 16, padding: '12px', backgroundColor: '#f8fafc', borderRadius: '6px', borderLeft: '3px solid #3b82f6' }}>
                <p style={{ margin: '0 0 8px 0', fontSize: '12px', fontWeight: 600 }}>Encryption Password:</p>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="jf-input"
                  placeholder="Enter encryption password..."
                />
                <p style={{ margin: '8px 0 0 0', fontSize: '11px', color: '#64748b' }}>
                  Use the same password to decrypt the text.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
