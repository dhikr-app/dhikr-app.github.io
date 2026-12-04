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
  return (
    <header>
      <div className="bar">
        <Wordmark size={36} />
        <nav aria-label="Navigation">
          <a href="./#features">{t.nav_features}</a>
          <a href="./#day">{t.nav_day}</a>
          <a href="privacy.html" aria-current={page === 'privacy' ? 'page' : undefined}>{t.nav_privacy}</a>
          <a href="./#download">{t.nav_download}</a>
        </nav>
        <div className="langs" role="group" aria-label="Langue / Language / اللغة">
          {LANGS.map(([code, label]) => (
            <button key={code} type="button" aria-pressed={lang === code} onClick={() => setLang(code)}>{label}</button>
          ))}
        </div>
      </div>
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
