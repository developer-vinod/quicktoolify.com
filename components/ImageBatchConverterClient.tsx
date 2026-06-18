'use client';

import React, { useState } from 'react';

interface FileItem {
  id: string;
  name: string;
  size: number;
}

export default function ImageBatchConverterClient() {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [targetFormat, setTargetFormat] = useState('png');

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files).map((file) => ({
        id: Math.random().toString(36).substr(2, 9),
        name: file.name,
        size: file.size,
      }));
      setFiles([...files, ...newFiles]);
    }
  };

  const removeFile = (id: string) => {
    setFiles(files.filter((f) => f.id !== id));
  };

  const moveUp = (id: string) => {
    const index = files.findIndex((f) => f.id === id);
    if (index > 0) {
      const newFiles = [...files];
      [newFiles[index], newFiles[index - 1]] = [newFiles[index - 1], newFiles[index]];
      setFiles(newFiles);
    }
  };

  const moveDown = (id: string) => {
    const index = files.findIndex((f) => f.id === id);
    if (index < files.length - 1) {
      const newFiles = [...files];
      [newFiles[index], newFiles[index + 1]] = [newFiles[index + 1], newFiles[index]];
      setFiles(newFiles);
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }} className="jf-wrapper">
      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>
          Target Format:
        </label>
        <select
          value={targetFormat}
          onChange={(e) => setTargetFormat(e.target.value)}
          style={{
            padding: '8px 12px',
            border: '1px solid #ddd',
            borderRadius: '4px',
            fontSize: '14px',
            width: '100%',
            maxWidth: '200px'
          }}
        >
          <option value="png">PNG</option>
          <option value="jpg">JPG</option>
          <option value="webp">WebP</option>
          <option value="gif">GIF</option>
          <option value="svg">SVG</option>
        </select>
      </div>

      <div style={{
        border: '2px dashed #4ECDC4',
        borderRadius: '8px',
        padding: '20px',
        textAlign: 'center',
        marginBottom: '20px'
      }}>
        <input
          type="file"
          multiple
          accept="image/*"
          onChange={handleFileSelect}
          style={{ display: 'none' }}
          id="imageInput"
        />
        <label htmlFor="imageInput" style={{ cursor: 'pointer' }}>
          <div style={{ fontSize: '14px', color: '#666' }}>
            Click to select images or drag and drop here
          </div>
        </label>
      </div>

      {files.length > 0 && (
        <div style={{ marginBottom: '20px' }}>
          <h3>Images to Convert ({files.length})</h3>
          <div style={{ border: '1px solid #ddd', borderRadius: '4px', overflow: 'hidden' }}>
            {files.map((file, idx) => (
              <div
                key={file.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '10px',
                  borderBottom: idx < files.length - 1 ? '1px solid #eee' : 'none',
                  backgroundColor: idx % 2 === 0 ? '#f9f9f9' : 'white'
                }}
              >
                <div style={{ flex: 1 }}>
                  <strong>{file.name}</strong>
                  <div style={{ fontSize: '12px', color: '#999' }}>
                    {(file.size / 1024).toFixed(2)} KB
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '5px' }}>
                  <button
                    onClick={() => moveUp(file.id)}
                    style={{
                      padding: '5px 10px',
                      backgroundColor: '#f0f0f0',
                      border: '1px solid #ddd',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    ↑
                  </button>
                  <button
                    onClick={() => moveDown(file.id)}
                    style={{
                      padding: '5px 10px',
                      backgroundColor: '#f0f0f0',
                      border: '1px solid #ddd',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    ↓
                  </button>
                  <button
                    onClick={() => removeFile(file.id)}
                    style={{
                      padding: '5px 10px',
                      backgroundColor: '#ff6b6b',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <button
        onClick={() => alert(`Converting ${files.length} images to ${targetFormat}`)}
        disabled={files.length === 0}
        style={{
          padding: '12px 24px',
          backgroundColor: files.length === 0 ? '#ccc' : '#4ECDC4',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: files.length === 0 ? 'not-allowed' : 'pointer',
          fontSize: '16px',
          fontWeight: 'bold'
        }}
      >
        Convert Images
      </button>
    </div>
  );
}
