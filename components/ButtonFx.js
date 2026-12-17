'use client';
import { useEffect } from 'react';

// 1) tells every .btn where the cursor entered/left (fill grows from that point)
// 2) tells every .spot card where the cursor is (mouse-follow glow)
export default function ButtonFx() {
  useEffect(() => {
    const over = (e) => {
      const b = e.target.closest?.('.btn');
      if (!b) return;
      const r = b.getBoundingClientRect();
      b.style.setProperty('--bx', `${((e.clientX - r.left) / r.width) * 100}%`);
      b.style.setProperty('--by', `${((e.clientY - r.top) / r.height) * 100}%`);
    };
    const move = (e) => {
      const s = e.target.closest?.('.spot');
      if (!s) return;
      const r = s.getBoundingClientRect();
      s.style.setProperty('--mx', `${e.clientX - r.left}px`);
      s.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    document.addEventListener('pointerover', over);
    document.addEventListener('pointerout', over);
    document.addEventListener('pointermove', move, { passive: true });
    return () => { document.removeEventListener('pointerover', over); document.removeEventListener('pointerout', over); document.removeEventListener('pointermove', move); };
  }, []);
  return null;
}
