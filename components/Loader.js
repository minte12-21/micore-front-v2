'use client';
import { useEffect, useState } from 'react';
import { useApp } from './Providers';
import './Loader.css';

// Loader texts live here so only this file changes
const TEXT = {
  en: { words: ['We', 'Grow', 'Your', 'Business'], sub: 'Professional digital solutions for real growth', brand: 'Micore Solutions' },
  am: { words: ['ንግድዎን', 'በሙያዊ ብቃት', 'እናሳድጋለን'], sub: 'ለእውነተኛ ዕድገት ሙያዊ ዲጂታል መፍትሄዎች', brand: 'ሚኮር ሶሉሽንስ' },
};

// growing bars + rising line (x = bar centre, y = just above the bar top)
const BARS = [22, 36, 52, 70, 90];
const LINE = 'M25 77 L71 63 L117 47 L163 29 L209 9';

export default function Loader() {
  const { lang } = useApp();
  const [phase, setPhase] = useState('show'); // show -> done (slides up) -> gone
  const x = TEXT[lang] || TEXT.en;

  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem('micore_seen') === '1'; sessionStorage.setItem('micore_seen', '1'); } catch {}
    if (seen) { setPhase('gone'); return; }
    document.body.style.overflow = 'hidden';
    const a = setTimeout(() => setPhase('done'), 3200);
    const b = setTimeout(() => { setPhase('gone'); document.body.style.overflow = ''; }, 4100);
    return () => { clearTimeout(a); clearTimeout(b); document.body.style.overflow = ''; };
  }, []);

  if (phase === 'gone') return null;
  return (
    <div className={`ld ${phase === 'done' ? 'is-done' : ''}`} aria-hidden="true">
      <div className="ld__center">
        <div className="ld__mark">
          <img className="ld__v" src="/images/logo-v.webp" alt="" />
          <img className="ld__m" src="/images/logo-m.webp" alt="" />
          <span className="ld__shine" />
        </div>

        <svg className="ld__chart" viewBox="0 0 240 110" role="presentation">
          <defs>
            <linearGradient id="ldg" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0" stopColor="#2180B1" />
              <stop offset="1" stopColor="#2AA3E0" />
            </linearGradient>
          </defs>
          {BARS.map((h, i) => (
            <rect key={i} className="ld__bar" style={{ '--i': i }} x={10 + i * 46} y={108 - h} width="30" height={h} rx="6" fill="url(#ldg)" />
          ))}
          <path className="ld__line" d={LINE} />
          <g transform="translate(209 9) rotate(-24)"><path className="ld__arrow" d="M-11 -8 L0 0 L-11 8" /></g>
        </svg>

        <div className="ld__slogan">
          {x.words.map((w, i) => <span key={i} style={{ '--i': i }}>{w}</span>)}
        </div>
        <div className="ld__sub">{x.sub}</div>
        <div className="ld__brand">{x.brand}</div>
      </div>
    </div>
  );
}