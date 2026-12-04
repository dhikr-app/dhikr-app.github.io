import { useEffect, useState } from 'react';
import { useLang } from '../i18n/index.jsx';

const LANGS = [['fr', 'FR'], ['en', 'EN'], ['ar', 'ع']];

function Wordmark({ size }) {
  return (
    <a className="brand" href="./#top">
      <img src="img/logo.png" alt="" width={size} height={size} />
      <span className="wordmark" aria-label="Dhikr"><b>Dhikr</b><i /><span lang="ar">ذِكْر</span></span>
    </a>
  );
}

export function Header({ page }) {
  const { t, lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return undefined;
    const close = (e) => { if (e.key === undefined || e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', close);
    window.addEventListener('scroll', close, { passive: true });
    return () => { window.removeEventListener('keydown', close); window.removeEventListener('scroll', close); };
  }, [open]);
  const links = (
    <>
      <a href="./#features" onClick={() => setOpen(false)}>{t.nav_features}</a>
      <a href="./#day" onClick={() => setOpen(false)}>{t.nav_day}</a>
      <a href="privacy.html" aria-current={page === 'privacy' ? 'page' : undefined}>{t.nav_privacy}</a>
      <a href="./#download" onClick={() => setOpen(false)}>{t.nav_download}</a>
    </>
  );
  return (
    <header>
      <div className="bar">
        <Wordmark size={36} />
        <nav aria-label="Navigation">{links}</nav>
        <div className="langs" role="group" aria-label="Langue / Language / اللغة">
          {LANGS.map(([code, label]) => (
            <button key={code} type="button" aria-pressed={lang === code} onClick={() => setLang(code)}>{label}</button>
          ))}
        </div>
        <button type="button" className="menu-btn" aria-expanded={open} aria-controls="menu" aria-label="Menu" onClick={() => setOpen((o) => !o)}>
          <i /><i /><i />
        </button>
      </div>
      <nav id="menu" className={`menu${open ? ' open' : ''}`} aria-label="Menu" hidden={!open}>{links}</nav>
    </header>
  );
}

export function Footer({ page }) {
  const { t } = useLang();
  return (
    <footer>
      <div className="wrap">
        <Wordmark size={30} />
        <nav aria-label="Liens">
          <a href="privacy.html" aria-current={page === 'privacy' ? 'page' : undefined}>{t.nav_privacy}</a>
          <a href="./#download">{t.nav_download}</a>
        </nav>
        <span>{t.foot_1}</span>
      </div>
    </footer>
  );
}
