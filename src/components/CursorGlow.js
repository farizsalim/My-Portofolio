'use client';

import { useEffect } from 'react';

export default function CursorGlow() {
  useEffect(() => {
    const cursor = document.getElementById('cursorGlow');
    const onMove = (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
    };
    document.addEventListener('mousemove', onMove);
    return () => document.removeEventListener('mousemove', onMove);
  }, []);

  return <div className="cursor-glow" id="cursorGlow" />;
}
