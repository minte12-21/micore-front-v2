'use client';
import Link from 'next/link';
import Icon from './Icons';
import Reveal from './Reveal';
import Rich from './Rich';
import TeamPhoto from './TeamPhoto';
import { useApp } from './Providers';
import { team } from '@/lib/team';
import { company, teamSocials } from '@/lib/data';
import './TeamPage.css';

export default function TeamPage() {
  const { t, lang } = useApp();
  const featured = team.filter((m) => m.featured);
  const others = team.filter((m) => !m.featured);

  const nameOf = (m) => (typeof m.name === 'object' ? m.name[lang] || m.name.en : m.name);
  const socialsOf = (m) => m.socials || teamSocials;

  return (
    <>
      <section className="tp__hero">
        <div className="container">
          <Reveal>
            <span className="eyebrow">{t('team.eyebrow')}</span>
            <h1 className="tp__title"><Rich text={t('team.title')} /></h1>
            <p>{t('team.text')}</p>
          </Reveal>
        </div>
      </section>

      <section className="section tp">
        <div className="container">
          {featured.map((m) => (
            <Reveal key={m.id} anim="zoom" className="tp-main spot">
              <TeamPhoto src={m.photo} name={nameOf(m)} className="tp-main__photo" />
              <div className="tp-main__text">
                <span className="tp-role">{t(`team.roles.${m.roleKey}`)}</span>
                <h2>{nameOf(m)}</h2>
                <p>{t(`team.bios.${m.roleKey}`)}</p>
                <div className="tp-main__row">
                  <a className="btn btn-primary" href={`https://wa.me/${company.phone}`} target="_blank" rel="noopener noreferrer">{t('team.talk')} <Icon name="arrow" size={16} /></a>
                  <div className="tp-social">
                    {socialsOf(m).map((s) => (
                      <a key={s.id} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.id}>
                        <Icon name={s.icon} size={18} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
          <div className="tp__grid">
            {others.map((m, i) => (
              <Reveal key={m.id} delay={i * 0.12} anim="up" className="tp-card spot is-card">
                <TeamPhoto src={m.photo} name={nameOf(m)} className="tp-card__photo" />
                <h3>{nameOf(m)}</h3>
                <span className="tp-role">{t(`team.roles.${m.roleKey}`)}</span>
                <p>{t(`team.bios.${m.roleKey}`)}</p>
              </Reveal>
            ))}
          </div>
          <div className="tp__back"><Link href="/" className="btn btn-outline"><Icon name="arrow" size={16} className="tp__flip" /> {t('team.back')}</Link></div>
        </div>
      </section>
    </>
  );
}