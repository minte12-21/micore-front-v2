'use client';
import Link from 'next/link';
import Icon from './Icons';
import Logo from './Logo';
import { useApp } from './Providers';
import { company, footerSocials } from '@/lib/data';
import './Footer.css';

const links = ['home', 'services', 'portfolio', 'about', 'faq', 'contact'];

export default function Footer() {
  const { t, lang } = useApp();
  return (
    <footer className="ft">
      <div className="container ft__grid">
        <div className="ft__brand"><Logo tagline={t('footer.tag')} /><p className="ft__ai"><Icon name="bot" size={16} /> {t('footer.ai')}</p></div>
        <div><h4>{t('footer.links')}</h4><ul>{links.map((l) => <li key={l}><a href={`/#${l}`}>{t(`nav.${l}`)}</a></li>)}</ul></div>
        <div><h4>{t('footer.services')}</h4><ul>{t('footer.svc').map((l) => <li key={l}><a href="/#services">{l}</a></li>)}</ul></div>
        <div>
          <h4>{t('footer.contact')}</h4>
          <ul className="ft__contact">
            <li><Icon name="phone" size={14} />{company.phoneDisplay}</li>
            <li><Icon name="mail" size={14} />{company.email}</li>
            <li><Icon name="pin" size={14} />{company.location[lang]}</li>
          </ul>
        </div>
        <div>
          <h4>{t('footer.follow')}</h4>
          <div className="ft__social">
            {footerSocials.map((s) => <a key={s.id} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.id}><Icon name={s.icon} size={18} /></a>)}
          </div>
        </div>
      </div>
      <div className="container ft__bar">
        <span>© {new Date().getFullYear()} Micore Solutions. {t('footer.rights')}</span>
        <span><Link href="/privacy" prefetch={true}>{t('footer.privacy')}</Link><i>|</i><Link href="/terms" prefetch={true}>{t('footer.terms')}</Link></span>
      </div>
    </footer>
  );
}