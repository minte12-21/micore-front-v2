'use client';
import Icon from './Icons';
import Reveal from './Reveal';
import Rich from './Rich';
import { useApp } from './Providers';
import { serviceMeta } from '@/lib/data';
import './Services.css';

const socialIcons = ['tiktok', 'instagram', 'facebook', 'telegram'];

export default function Services() {
  const { t } = useApp();
  const items = t('services.items');
  return (
    <section id="services" className="section svc">
      <div className="container">
        <Reveal className="svc__head">
          <div><span className="eyebrow">{t('services.eyebrow')}</span><h2 className="section-title"><Rich text={t('services.title')} /></h2></div>
          <p>{t('services.desc')}</p>
        </Reveal>
        <div className="svc__grid">
          {items.map((s, i) => {
            const m = serviceMeta[i];
            return (
              <Reveal key={i} delay={i * 0.1} anim="zoom" className={`svc-card spot is-card svc-card--${m.theme}`}>
                <span className="svc-card__icon"><Icon name={m.icon} size={26} /></span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                {m.social && <div className="svc-card__social">{socialIcons.map((n) => <span key={n}><Icon name={n} size={18} /></span>)}</div>}
                <ul>{s.list.map((it) => <li key={it}><span><Icon name="check" size={10} strokeWidth={3.5} /></span>{it}</li>)}</ul>
                <a href="#contact" className="svc-card__more">{t('services.more')} <Icon name="arrow" size={14} /></a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
