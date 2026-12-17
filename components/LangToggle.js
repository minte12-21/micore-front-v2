'use client';
import { useApp } from './Providers';
import './LangToggle.css';

export default function LangToggle() {
  const { lang, changeLang } = useApp();
  return (
    <div className="lt" role="group" aria-label="Language">
      <button className={lang === 'en' ? 'is-on' : ''} onClick={() => changeLang('en')} lang="en">EN</button>
      <button className={lang === 'am' ? 'is-on' : ''} onClick={() => changeLang('am')} lang="am">አማ</button>
    </div>
  );
}
