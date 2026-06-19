'use client';

import React, { useState, useRef } from 'react';
import ToolHeader from '@/components/ToolHeader';
import ToolAdSlots from '@/components/ToolAdSlots';

export default function BlurImageClient() {
  const [blurIntensity, setBlurIntensity] = useState(5);
  const [preview, setPreview] = useState<string>('');
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        
        canvas.width = img.width;
        canvas.height = img.height;
        
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.filter = `blur(${blurIntensity}px)`;
        ctx.drawImage(img, 0, 0);
        
        setPreview(canvas.toDataURL());
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleDownload = () => {
    if (!preview) return;
    const a = document.createElement('a');
    a.href = preview;
    a.download = 'blurred-image.png';
    a.click();
  };

  return (
    <>
      <ToolHeader
        title="Blur Image"
        description="Blur or pixelate images online for free. Adjust blur intensity to hide sensitive information. Perfect for privacy and security."
        keyword="blur image online free"
      />

      <div className="max-w-2xl mx-auto p-4 space-y-4">
        <div className="bg-white rounded-lg shadow p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Upload Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="w-full p-2 border rounded-lg"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Blur Intensity: {blurIntensity}px
            </label>
            <input
              type="range"
              min="0"
              max="50"
              value={blurIntensity}
              onChange={(e) => setBlurIntensity(Number(e.target.value))}
              className="w-full"
            />
          </div>

          {preview && (
            <>
              <div className="mt-4">
                <label className="block text-sm font-medium mb-2">Preview</label>
                <img src={preview} alt="Blurred preview" className="max-w-full rounded-lg" />
              </div>
              <button
                onClick={handleDownload}
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
              >
                Download Blurred Image
              </button>
            </>
          )}
        </div>
      </div>

      <canvas ref={canvasRef} style={{ display: 'none' }} />
      <ToolAdSlots type="300x250" />
    </>
  );
}
