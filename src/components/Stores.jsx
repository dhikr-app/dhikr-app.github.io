import { useEffect, useState } from 'react';
import { STORES } from '../config.js';
import { useLang } from '../i18n/index.jsx';

// Logos des boutiques (marques de Google et d'Apple, utilisées pour renvoyer vers leurs fiches).
const PlayIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path fill="#FBBC04" d="M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594z" />
    <path fill="#4285F4" d="M1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924z" />
    <path fill="#34A853" d="M13.544 10.989l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973z" />
    <path fill="#EA4335" d="M13.544 13.056l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z" />
  </svg>
);
const AppleIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path fill="#F3F0E6" d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
  </svg>
);

export function Stores() {
  const { t } = useLang();
  const [message, setMessage] = useState('');
  useEffect(() => setMessage(''), [t]);

  const button = (key, IconComp, name) => {
    const store = STORES[key];
    const live = store.live && store.url;
    return (
      <a
        className="store"
        href={live ? store.url : '#download'}
        {...(live ? { target: '_blank', rel: 'noopener' } : { onClick: (e) => { e.preventDefault(); setMessage(t.toast); } })}
      >
        <IconComp />
        <span><small>{live ? t.get : t.soon}</small><b>{name}</b></span>
      </a>
    );
  };

  return (
    <>
      <div className="stores">
        {button('play', PlayIcon, 'Google Play')}
        {button('ios', AppleIcon, 'App Store')}
      </div>
      <p className="toast" aria-live="polite">{message}</p>
    </>
  );
}
