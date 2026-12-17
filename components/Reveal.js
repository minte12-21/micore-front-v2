'use client';
import { useEffect, useRef, useState } from 'react';
import './Reveal.css';

// anim: up | left | right | zoom | fade   (staggering = pass a growing delay)
export default function Reveal({ children, delay = 0, anim = 'up', className = '', as: Tag = 'div', ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref} data-anim={anim} className={`reveal ${shown ? 'in' : ''} ${className}`} style={{ '--d': `${delay}s` }} {...rest}>{children}</Tag>;
}
