import { createContext, useContext, useLayoutEffect, useMemo, useState } from 'react';
import STRINGS from './strings.json';

const KEY = 'dhikr-site-lang';
const LangContext = createContext(null);

function initialLang() {
  try {
    const saved = localStorage.getItem(KEY);
    if (STRINGS[saved]) return saved;
  } catch { /* stockage indisponible */ }
  const nav = (navigator.language || 'fr').slice(0, 2);
  return STRINGS[nav] ? nav : 'fr';
}

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(initialLang);

  useLayoutEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const value = useMemo(() => ({
    lang,
    t: STRINGS[lang],
    rtl: lang === 'ar',
    setLang(next) {
      setLangState(next);
      try { localStorage.setItem(KEY, next); } catch { /* stockage indisponible */ }
    },
    // chiffres arabes orientaux en arabe
    num: (n) => (lang === 'ar' ? String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]) : String(n)),
  }), [lang]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
