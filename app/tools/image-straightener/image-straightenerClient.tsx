'use client';

import React, { useState, useRef } from 'react';
import ToolHeader from '@/components/ToolHeader';
import ToolAdSlots from '@/components/ToolAdSlots';

export default function ImageStraightenerClient() {
  const [rotation, setRotation] = useState(0);
  const [preview, setPreview] = useState<string>('');
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      setPreview(event.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const applyRotation = () => {
    if (!preview) return;
    const img = new Image();
    img.onload = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.rotate((rotation * Math.PI) / 180);
      ctx.translate(-canvas.width / 2, -canvas.height / 2);
      ctx.drawImage(img, 0, 0);
      setPreview(canvas.toDataURL());
    };
    img.src = preview;
  };

  const handleDownload = () => {
    if (!preview) return;
    const a = document.createElement('a');
    a.href = preview;
    a.download = 'straightened-image.png';
    a.click();
  };

  return (
    <>
      <ToolHeader
        title="Image Straightener"
        description="Straighten tilted or skewed photos automatically. Fix perspective and rotation instantly. Perfect for crooked photos."
        keyword="straighten image online"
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

          {preview && (
            <>
              <div>
                <label className="block text-sm font-medium mb-2">Rotation: {rotation}Â°</label>
                <input
                  type="range"
                  min="-45"
                  max="45"
                  step="0.5"
                  value={rotation}
                  onChange={(e) => setRotation(Number(e.target.value))}
                  className="w-full"
                />
              </div>

              <img src={preview} alt="Uploaded image preview — Image Straightener" className="max-w-full rounded-lg" style={{ transform: `rotate(${rotation}deg)` }} />

              <button
                onClick={applyRotation}
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 mb-2"
              >
                Apply Straightening
              </button>

              <button
                onClick={handleDownload}
                className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
              >
                Download Straightened Image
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
