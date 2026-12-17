'use client';
import { useState } from 'react';
import Icon from './Icons';
import Reveal from './Reveal';
import Rich from './Rich';
import { useApp } from './Providers';
import './Faq.css';

export default function Faq({ items }) {
  const { t, pick } = useApp();
  const [open, setOpen] = useState(() => new Set()); // all closed at first
  const toggle = (id) => setOpen((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });
  return (
    <div id="faq" className="faq">
      <Reveal><span className="eyebrow">{t('faq.eyebrow')}</span><h2 className="section-title"><Rich text={t('faq.title')} /></h2></Reveal>
      <div className="faq__list">
        {items.map((f, k) => {
          const isOpen = open.has(f.id);
          return (
            <Reveal key={f.id} anim="left" delay={k * 0.07} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
              <button onClick={() => toggle(f.id)} aria-expanded={isOpen}>{pick(f, 'q')}<Icon name="chevron" size={18} /></button>
              <div className="faq-item__a"><div><p>{pick(f, 'a')}</p></div></div>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
