'use client'

import { useState } from 'react'

export default function AIProductDescriptionClient() {
  const [productName, setProductName] = useState('')
  const [features, setFeatures] = useState('')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const generateDescription = async () => {
    if (!productName.trim()) {
      alert('Please enter a product name')
      return
    }

    setLoading(true)
    try {
      const response = await fetch('/api/groq-generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `Write a compelling and SEO-optimized product description for:
Product: ${productName}
Features: ${features || 'general features'}

Create a description that:
- Is 150-200 words
- Highlights key benefits
- Engages the reader emotionally
- Includes a call-to-action
- Uses persuasive language
- Is suitable for e-commerce (Shopify, WooCommerce, Amazon, etc.)
- Includes relevant keywords naturally`,
          maxTokens: 500,
        }),
      })

      const data = await response.json()
      if (data.content) {
        setDescription(data.content)
      }
    } catch (error) {
      alert('Error generating description. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleCopy = () => {
    if (description) {
      navigator.clipboard.writeText(description)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div style={{ maxWidth: '800px', margin: '20px auto', padding: '20px' }}>
      <h2>AI Product Description Writer</h2>

      <div style={{ marginBottom: '20px' }}>
        <label>
          <strong>Product Name:</strong>
          <input
            type="text"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            placeholder="e.g., Wireless Bluetooth Headphones Pro"
            style={{ marginTop: '8px', padding: '10px', width: '100%' }}
          />
        </label>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label>
          <strong>Key Features & Benefits:</strong>
          <textarea
            value={features}
            onChange={(e) => setFeatures(e.target.value)}
            placeholder="e.g., 40-hour battery life, active noise cancellation, premium build quality, fast charging"
            style={{ marginTop: '8px', padding: '10px', width: '100%', minHeight: '80px' }}
          />
        </label>
      </div>

      <button
        onClick={generateDescription}
        disabled={loading}
        style={{
          padding: '12px 24px',
          marginBottom: '20px',
          cursor: loading ? 'not-allowed' : 'pointer',
          backgroundColor: loading ? '#ccc' : '#0284c7',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          fontSize: '16px',
          width: '100%',
        }}
      >
        {loading ? 'Generating...' : 'Generate Product Description'}
      </button>

      {description && (
        <div style={{ backgroundColor: '#f0f8ff', padding: '20px', borderRadius: '4px', marginBottom: '20px' }}>
          <h3>Generated Description</h3>
          <div
            style={{
              backgroundColor: 'white',
              padding: '15px',
              borderRadius: '4px',
              minHeight: '150px',
              marginBottom: '12px',
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
              lineHeight: '1.6',
            }}
          >
            {description}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <button
              onClick={handleCopy}
              style={{
                padding: '10px 20px',
                cursor: 'pointer',
                backgroundColor: copied ? '#10b981' : '#0284c7',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
              }}
            >
              {copied ? 'Copied!' : 'Copy Description'}
            </button>
            <button
              onClick={() => setDescription('')}
              style={{
                padding: '10px 20px',
                cursor: 'pointer',
                backgroundColor: '#6b7280',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
              }}
            >
              Clear
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
