'use client';
import { useEffect, useState } from 'react';

export default function Toast({ message, type = 'success', visible, onClose }: { message: string; type?: 'success' | 'error' | 'info'; visible: boolean; onClose: () => void; }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (!visible) return;
    // trigger entry animation
    setMounted(false);
    const enter = setTimeout(() => setMounted(true), 10);
    // auto-close after a short delay
    const t = setTimeout(() => onClose(), 4200);
    return () => { clearTimeout(enter); clearTimeout(t); };
  }, [visible, onClose]);

  if (!visible) return null;

  const bg = type === 'success' ? 'bg-green-600' : type === 'error' ? 'bg-red-600' : 'bg-blue-600';

  return (
    <div
      role="status"
      className={`fixed right-6 bottom-6 z-50 max-w-xs ${bg} text-white rounded-lg shadow-lg p-1`}
      style={{
        transition: 'transform 260ms cubic-bezier(.2,.9,.2,1), opacity 260ms ease',
        transform: mounted ? 'translateY(0)' : 'translateY(12px)',
        opacity: mounted ? 1 : 0,
      }}
    >
      <div className="flex items-start gap-3 p-4">
        <div className="flex-1 text-sm leading-tight break-words">{message}</div>
        <button aria-label="close" onClick={onClose} className="opacity-90 hover:opacity-100 text-white/90">✕</button>
      </div>
    </div>
  );
}
