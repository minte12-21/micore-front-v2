'use client';
import Icon from './Icons';
import { useApp } from './Providers';
import './ThemeToggle.css';

export default function ThemeToggle() {
  const { theme, toggleTheme, t } = useApp();
  return (
    <button className="tt" onClick={toggleTheme} aria-label={t('nav.theme')} title={t('nav.theme')}>
      <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={18} />
    </button>
  );
}
