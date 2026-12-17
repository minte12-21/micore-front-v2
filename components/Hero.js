'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import Icon from './Icons';
import { useApp } from './Providers';
import { heroImages } from '@/lib/data';
// import { heroStats } from '@/lib/data';   // <- needed again if you bring the stats block back
import './Hero.css';

const DURATION = 6500;

export default function Hero() {
  const { t } = useApp();
  const slides = t('hero.slides');
  // const labels = t('hero.stats');
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef(null);
  const total = slides.length;
  const go = useCallback((n) => setI((n + total) % total), [total]);

  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => setI((v) => (v + 1) % total), DURATION);
    return () => clearTimeout(id);
  }, [i, paused, total]);

  const tone = heroImages[i % heroImages.length].tone;

  return (
    <section
      id="home"
      className="hero"
      data-tone={tone}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1));
      }}
    >
      <div className="hero__slides">
        {slides.map((s, idx) => {
          const img = heroImages[idx % heroImages.length];
          return (
            <div key={idx} className={`hero__slide ${idx === i ? 'is-active' : ''}`} aria-hidden={idx !== i}>
              <div className="hero__bg" style={{ '--img-d': `url(${img.d})`, '--img-m': `url(${img.m})` }} />
              <div className="hero__content container">
                <div className="hero__text">
                  <span className="hero__badge">{s.badge[0]} <b>+</b> {s.badge[1]} <b>=</b> {s.badge[2]}</span>
                  <h1 className="hero__title">
                    {s.title.map((line, li) => <span className="hero__line" key={li}>{line}</span>)}
                    <span className="hero__line hero__accent">{s.accent}</span>
                    {s.after && <span className="hero__line">{s.after}</span>}
                  </h1>
                  <p className="hero__p">{s.text}</p>
                  <div className="hero__btns">
                    <a href="#contact" className="btn btn-primary">{t('hero.cta1')} <Icon name="arrow" size={16} /></a>
                    <a href="#portfolio" className="btn btn-outline"><Icon name="play" size={13} /> {t('hero.cta2')}</a>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* STATS – commented out for now. To bring them back, remove the comment markers around this block:
      <div className="hero__stats container">
        {heroStats.map((s, k) => (
          <div className="hero__stat" key={k}>
            <span className="hero__stat-ic"><Icon name={s.icon} size={20} /></span>
            <div><strong>{s.value}</strong><small>{labels[k]}</small></div>
          </div>
        ))}
      </div>
      */}

      <div className="hero__ctrl">
        <div className="container hero__ctrl-in">
          <button onClick={() => go(i - 1)} aria-label="Previous" className="hero__arrow hero__arrow--prev"><Icon name="arrow" size={16} /></button>
          <div className="hero__dots">
            {slides.map((_, d) => <button key={d} onClick={() => go(d)} className={`hero__dot ${d === i ? 'is-active' : ''}`} aria-label={`Slide ${d + 1}`} />)}
          </div>
          <button onClick={() => go(i + 1)} aria-label="Next" className="hero__arrow"><Icon name="arrow" size={16} /></button>
        </div>
      </div>
    </section>
  );
}
