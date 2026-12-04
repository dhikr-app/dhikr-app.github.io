import { useEffect, useState } from 'react';
import { STORES } from '../config.js';
import { useLang } from '../i18n/index.jsx';

const PlayIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 2.8v18.4c0 .5.5.8.9.6l16-9.2c.4-.2.4-.9 0-1.1L4.9 2.2C4.5 2 4 2.3 4 2.8z" fill="#E8D4A2" />
    <path d="M4 2.8 14.6 12 4 21.2" fill="none" stroke="#2E8B65" strokeWidth="1.6" />
  </svg>
);
const AppleIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <rect x="6" y="1.8" width="12" height="20.4" rx="3" fill="none" stroke="#E8D4A2" strokeWidth="1.7" />
    <path d="M10.5 4.4h3" stroke="#E8D4A2" strokeWidth="1.7" strokeLinecap="round" />
    <circle cx="12" cy="18.6" r="1.1" fill="#2E8B65" />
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
