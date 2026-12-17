'use client';
import Icon from './Icons';
import Reveal from './Reveal';
import Rich from './Rich';
import { useApp } from './Providers';
import './Testimonials.css';

const initials = (name) => name.trim().split(/\s+/).slice(0, 2).map((w) => [...w][0]).join('').toUpperCase();

export default function Testimonials({ items }) {
  const { t, pick } = useApp();
  return (
    <div className="ts">
      <Reveal><span className="eyebrow">{t('testimonials.eyebrow')}</span><h2 className="section-title"><Rich text={t('testimonials.title')} /></h2></Reveal>
      <div className="ts__grid">
        {items.map((it, i) => (
          <Reveal key={it.id} delay={(i % 3) * 0.1} anim="zoom" className="ts-card is-card">
            <span className="ts-card__q" aria-hidden="true">“</span>
            <p>{pick(it, 'quote')}</p>
            <div className="ts-card__foot">
              <span className="ts-card__av">{it.image_url ? <img src={it.image_url} alt={it.name} loading="lazy" /> : initials(it.name)}</span>
              <div><strong>{it.name}</strong><small>{pick(it, 'role')}</small></div>
              <div className="ts-card__stars" aria-label={`${it.rating}/5`}>{Array.from({ length: it.rating }).map((_, k) => <Icon key={k} name="star" size={13} />)}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
