'use client';
import { useEffect, useState } from 'react';
import Icon from './Icons';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';
import LangToggle from './LangToggle';
import { useApp } from './Providers';
import './Navbar.css';

const ids = ['home', 'services', 'portfolio', 'about', 'faq', 'contact'];

export default function Navbar() {
  const { t } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? window.scrollY / h : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' });
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="nav__progress" style={{ transform: `scaleX(${progress})` }} />
      <div className="nav__inner">
        <a href="/" className="nav__logo" aria-label="Micore Solutions"><Logo /></a>
        <nav className={`nav__links ${open ? 'is-open' : ''}`} aria-label="Main">
          {ids.map((id) => (
            <a key={id} href={`/#${id}`} className={active === id ? 'is-active' : ''} onClick={() => setOpen(false)}>{t(`nav.${id}`)}</a>
          ))}
          <a href="/#contact" className="btn btn-primary nav__cta-m" onClick={() => setOpen(false)}>{t('nav.quote')} <Icon name="arrow" size={16} /></a>
        </nav>
        <div className="nav__tools">
          <LangToggle />
          <ThemeToggle />
          <a href="/#contact" className="btn btn-primary nav__cta">{t('nav.quote')} <Icon name="arrow" size={16} /></a>
          <button className="nav__burger" onClick={() => setOpen(!open)} aria-label={t('nav.menu')} aria-expanded={open}><Icon name={open ? 'close' : 'menu'} size={22} /></button>
        </div>
      </div>
    </header>
  );
}
