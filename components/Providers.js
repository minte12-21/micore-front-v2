'use client';
import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { get } from '@/lib/i18n';

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

const setCookie = (k, v) => { document.cookie = `${k}=${v};path=/;max-age=31536000;samesite=lax`; };

export default function Providers({ initialLang, children }) {
  const [lang, setLang] = useState(initialLang);
  const [theme, setTheme] = useState('light');

  useEffect(() => { setTheme(document.documentElement.dataset.theme || 'light'); }, []);

  const changeLang = useCallback((l) => {
    setLang(l); setCookie('lang', l);
    document.documentElement.lang = l;
  }, []);

  const toggleTheme = useCallback(() => {
    const n = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = n; setTheme(n); setCookie('theme', n);
  }, []);

  const t = useCallback((path) => get(lang, path), [lang]);
  // pick a bilingual DB field: falls back to English when the Amharic text is empty
  const pick = useCallback((row, field) => (lang === 'am' && row[`${field}_am`] ? row[`${field}_am`] : row[`${field}_en`]), [lang]);

  return <Ctx.Provider value={{ lang, changeLang, theme, toggleTheme, t, pick }}>{children}</Ctx.Provider>;
}
