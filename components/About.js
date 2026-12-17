'use client';
import Link from 'next/link';
import Icon from './Icons';
import Reveal from './Reveal';
import { useApp } from './Providers';
import './About.css';

const icons = ['bulb', 'shield', 'target'];

export default function About() {
  const { t } = useApp();
  const feats = t('about.feats');
  return (
    <section id="about" className="section about">
      <div className="container about__grid">
        <Reveal anim="left" className="about__visual">
          <span className="about__shape about__shape--1" />
          <span className="about__shape about__shape--2" />
          <div className="about__photo" style={{ backgroundImage: 'url(/images/about.webp)' }} />
        </Reveal>
        <Reveal anim="right" delay={0.1} className="about__text">
          <span className="eyebrow">{t('about.eyebrow')}</span>
          <h2 className="section-title">{t('about.title1')}<br />{t('about.title2')} <em>{t('about.title3')}</em></h2>
          <p>{t('about.text')}</p>
          <div className="about__feats">
            {feats.map((f, i) => <div key={i} className="about__feat"><span><Icon name={icons[i]} size={22} /></span><div>{f}</div></div>)}
          </div>
          <Link href="/team" prefetch={true} className="btn btn-primary">{t('about.team')} <Icon name="arrow" size={16} /></Link>
        </Reveal>
      </div>
    </section>
  );
}