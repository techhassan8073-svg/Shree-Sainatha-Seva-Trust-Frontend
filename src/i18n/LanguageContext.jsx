import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import en from './en.js';
import kn from './kn.js';

const dictionaries = { en, kn };
const LanguageContext = createContext(null);

const initialLang = () => {
  // A shared link like https://site/?lang=kn opens in that language.
  const fromUrl = new URLSearchParams(window.location.search).get('lang');
  if (fromUrl === 'en' || fromUrl === 'kn') return fromUrl;
  const saved = localStorage.getItem('lang');
  if (saved === 'en' || saved === 'kn') return saved;
  return navigator.language?.startsWith('kn') ? 'kn' : 'en';
};

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(initialLang);

  useEffect(() => {
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const toggle = useCallback(() => setLang((l) => (l === 'en' ? 'kn' : 'en')), []);
  const value = useMemo(() => ({ lang, setLang, toggle, t: dictionaries[lang] }), [lang, toggle]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLang must be used inside LanguageProvider');
  return ctx;
}
