'use client';
import { useState } from 'react';
import Icon from './Icons';
import Reveal from './Reveal';
import Rich from './Rich';
import { useApp } from './Providers';
import './Portfolio.css';

const LIMIT = 4;

export default function Portfolio({ projects }) {
  const { t, pick, lang } = useApp();
  const [all, setAll] = useState(false);
  const shown = all ? projects : projects.slice(0, LIMIT);
  const label = all
    ? (lang === 'am' ? 'ያነሰ አሳይ' : 'Show less')
    : `${lang === 'am' ? 'ሁሉንም ይመልከቱ' : 'See all projects'} (${projects.length})`;

  return (
    <section id="portfolio" className="section section--alt pf">
      <div className="container">
        <Reveal className="pf__head">
          <span className="eyebrow">{t('portfolio.eyebrow')}</span>
          <h2 className="section-title"><Rich text={t('portfolio.title')} /></h2>
        </Reveal>
        <div className="pf__grid">
          {shown.map((p, i) => {
            const url = (p.link_url || '').trim();
            const ext = /^https?:\/\//i.test(url);
            const href = url || '#contact';
            const extra = ext ? { target: '_blank', rel: 'noopener noreferrer' } : {};
            return (
              <Reveal key={p.id} delay={(i % 4) * 0.08} anim="up" as="article" className="pf-card is-card is-link">
                <a className="pf-card__in" href={href} {...extra} aria-label={`${t('portfolio.visit')}: ${pick(p, 'title')}`}>
                  <span className="pf-card__thumb">
                    <span className="pf-card__img" style={{ backgroundImage: p.image_url ? `url(${p.image_url})` : undefined }} />
                    <span className="pf-card__badge"><Icon name="external" size={14} /></span>
                    <span className="pf-card__veil"><span className="pf-card__visit">{t('portfolio.visit')} <Icon name="external" size={15} /></span></span>
                  </span>
                  <span className="pf-card__body">
                    <h3>{pick(p, 'title')}</h3>
                    {pick(p, 'desc') && <span className="pf-card__desc">{pick(p, 'desc')}</span>}
                  </span>
                </a>
              </Reveal>
            );
          })}
        </div>
        {projects.length > LIMIT && (
          <div style={{ textAlign: 'center', marginTop: 32 }}>
            <button type="button" className="btn btn-outline" aria-expanded={all} onClick={() => setAll(!all)}>
              {label}{' '}
              <svg
                width="16" height="16" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d={all ? 'M12 19V5M5 12l7-7 7 7' : 'M12 5v14M5 12l7 7 7-7'} />
              </svg>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}