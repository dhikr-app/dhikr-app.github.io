import { useEffect, useState } from 'react';
import { useLang } from '../i18n/index.jsx';

// [code, étiquette, nom complet pour les lecteurs d'écran]
const LANGS = [['fr', 'FR', 'Français'], ['en', 'EN', 'English'], ['ar', 'ع', 'العربية']];

// Sélecteur segmenté : un curseur doré glisse sous la langue choisie.
function LangSwitch({ className = '' }) {
  const { lang, setLang } = useLang();
  const index = LANGS.findIndex(([code]) => code === lang);
  return (
    <div className={`langs ${className}`} role="group" aria-label="Langue / Language / اللغة" style={{ '--i': index }}>
      <span className="thumb" aria-hidden="true" />
      {LANGS.map(([code, label, name]) => (
        <button key={code} type="button" lang={code} className={code === 'ar' ? 'ar' : undefined}
          aria-pressed={lang === code} aria-label={name} title={name} onClick={() => setLang(code)}>
          {label}
        </button>
      ))}
    </div>
  );
}

function Wordmark({ size }) {
  return (
    <a className="brand" href="./#top">
      <img src="img/logo.png" alt="" width={size} height={size} />
      <span className="wordmark" aria-label="Dhikr"><b>Dhikr</b><i /><span lang="ar">ذِكْر</span></span>
    </a>
  );
}

export function Header({ page }) {
  const { t } = useLang();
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
        <LangSwitch className="in-bar" />
        <button type="button" className="menu-btn" aria-expanded={open} aria-controls="menu" aria-label="Menu" onClick={() => setOpen((o) => !o)}>
          <i /><i /><i />
        </button>
      </div>
      <nav id="menu" className={`menu${open ? ' open' : ''}`} aria-label="Menu" hidden={!open}>
        {links}
        <LangSwitch className="in-menu" />
      </nav>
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
