'use client';
import { useState } from 'react';
import Icon from './Icons';
import Reveal from './Reveal';
import Rich from './Rich';
import { useApp } from './Providers';
import { company, contactTelegram } from '@/lib/data';
import { API } from '@/lib/api';
import './Contact.css';

export default function Contact() {
  const { t, lang } = useApp();
  const [status, setStatus] = useState({ type: '', msg: '' });
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setBusy(true); setStatus({ type: '', msg: '' });
    try {
      const r = await fetch(`${API}/api/contact`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      const j = await r.json();
      if (j.ok) { form.reset(); setStatus({ type: 'ok', msg: t('contact.ok') }); }
      else setStatus({ type: 'err', msg: r.status === 429 ? t('contact.limit') : t('contact.err') });
    } catch { setStatus({ type: 'err', msg: t('contact.net') }); }
    setBusy(false);
  }

  const ph = t('contact.ph');
  return (
    <section id="contact" className="section ct">
      <div className="container ct__grid">
        <Reveal anim="left" className="ct__info">
          <h2 className="section-title"><Rich text={t('contact.title')} /></h2>
          <p>{t('contact.text')}</p>
          <ul>
            <li><span><Icon name="phone" size={17} /></span><a href={`tel:+${company.phone}`}>{company.phoneDisplay}</a></li>
            <li><span><Icon name="mail" size={17} /></span><a href={`mailto:${company.email}`}>{company.email}</a></li>
            <li><span><Icon name="telegram" size={17} /></span><a href={contactTelegram.url} target="_blank" rel="noopener noreferrer">{contactTelegram.label}</a></li>
            <li><span><Icon name="pin" size={17} /></span>{company.location[lang]}</li>
          </ul>
        </Reveal>
        <Reveal anim="right" delay={0.1} className="ct__card">
          <h3>{t('contact.card')}</h3>
          <form onSubmit={submit}>
            <label>{t('contact.name')} *<input name="name" placeholder={ph.name} required maxLength={120} autoComplete="name" /></label>
            <label>{t('contact.phone')} *<input name="phone" type="tel" placeholder={ph.phone} required maxLength={40} autoComplete="tel" /></label>
            <label>{t('contact.email')} *<input name="email" type="email" placeholder={ph.email} required maxLength={160} autoComplete="email" /></label>
            <label>{t('contact.subject')} *<input name="subject" placeholder={ph.subject} required maxLength={160} /></label>
            <label className="full"><textarea name="message" rows={4} placeholder={ph.message} maxLength={4000} aria-label={ph.message} /></label>
            <button className="btn btn-primary full" disabled={busy}><Icon name="send" size={15} />{busy ? t('contact.sending') : t('contact.send')}</button>
            {status.msg && <p className={`ct__status ${status.type}`} role="status">{status.msg}</p>}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
