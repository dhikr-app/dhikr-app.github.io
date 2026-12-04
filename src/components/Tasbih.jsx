import { useEffect, useRef, useState } from 'react';
import { useLang } from '../i18n/index.jsx';

// Tasbih après la prière : 33 × subḥāna llāh, 33 × al-ḥamdu lillāh, 33 × Allāhu akbar (Ṣaḥīḥ Muslim 597).
const PHRASES = [['سُبْحَانَ ٱللَّهِ', 'Subḥāna llāh'], ['ٱلْحَمْدُ لِلَّهِ', 'Al-ḥamdu lillāh'], ['ٱللَّهُ أَكْبَرُ', 'Allāhu akbar']];
const N = 33, R = 118, CX = 200, CY = 290;
const BEADS = Array.from({ length: N }, (_, i) => {
  const a = (i / N) * Math.PI * 2 - Math.PI / 2;
  return [+(CX + Math.cos(a) * R).toFixed(1), +(CY + Math.sin(a) * R).toFixed(1)];
});
const ARCH = 'M40 560V230C40 150 110 120 150 100C180 85 196 60 200 22C204 60 220 85 250 100C290 120 360 150 360 230V560';
const ARCH_IN = 'M58 560V236C58 165 120 138 158 118C186 103 198 82 200 52C202 82 214 103 242 118C280 138 342 165 342 236V560';

export function Tasbih() {
  const { t, lang, num, rtl } = useLang();
  const [phrase, setPhrase] = useState(0);
  const [count, setCount] = useState(12);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  const done = phrase >= PHRASES.length;

  const step = () => {
    if (done) { setPhrase(0); setCount(0); return; }
    const next = count + 1;
    if (next >= N) {
      setCount(N);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => { setPhrase((p) => p + 1); setCount(0); }, 420);
    } else {
      setCount(next);
    }
    if (navigator.vibrate) { try { navigator.vibrate(8); } catch { /* non pris en charge */ } }
  };
  const reset = () => { clearTimeout(timer.current); setPhrase(0); setCount(0); };

  const sub = done ? t.t_done : (lang === 'ar' ? '' : PHRASES[phrase][1]);

  return (
    <>
      <button className="tap" type="button" onClick={step} aria-describedby="tasbih-hint">
        <svg viewBox="0 0 400 560" role="img" aria-labelledby="tasbih-label">
          <title id="tasbih-label">{`Tasbih ${done ? 99 : phrase * N + count}/99`}</title>
          <defs>
            <linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E8D4A2" /><stop offset="1" stopColor="#C9A96E" stopOpacity=".3" /></linearGradient>
            <radialGradient id="ah" cx=".5" cy=".5" r=".55"><stop offset="0" stopColor="#2E8B65" stopOpacity=".6" /><stop offset="1" stopColor="#2E8B65" stopOpacity="0" /></radialGradient>
            <radialGradient id="bOn" cx=".35" cy=".3" r=".75"><stop offset="0" stopColor="#FFF4D6" /><stop offset=".5" stopColor="#E8C77E" /><stop offset="1" stopColor="#9C7638" /></radialGradient>
            <radialGradient id="bOff" cx=".35" cy=".3" r=".75"><stop offset="0" stopColor="#3FA57B" /><stop offset=".6" stopColor="#1E6B4C" /><stop offset="1" stopColor="#0E3A29" /></radialGradient>
          </defs>
          <path d={`${ARCH}Z`} fill="url(#ah)" />
          <path id="archLine" d={ARCH} fill="none" stroke="url(#ag)" strokeWidth="2.2" />
          <path id="archLine2" d={ARCH_IN} fill="none" stroke="url(#ag)" strokeWidth="1" opacity=".6" />
          <path id="archStar" d="M200 6l4 8 9 1-7 6 2 9-8-4-8 4 2-9-7-6 9-1z" fill="#E8D4A2" />
          <circle cx="200" cy="290" r="118" fill="none" stroke="#C9A96E" strokeOpacity=".35" strokeWidth="1.2" />
          {/* le grain suivant vient se placer en haut, comme quand on fait glisser le chapelet */}
          <g id="ring" style={{ transform: `rotate(${-(done ? N : count) * 360 / N}deg)` }}>
            {BEADS.map(([x, y], i) => (
              <circle
                key={i} cx={x} cy={y} r="9.6" stroke="#E8D4A2" strokeOpacity=".5" strokeWidth=".8"
                fill={done || i < count ? 'url(#bOn)' : 'url(#bOff)'}
                className={!done && i === count - 1 ? 'bead-on' : undefined}
              />
            ))}
          </g>
          <path d="M200 412v18" stroke="#C9A96E" strokeWidth="2" />
          <g id="tassel">
            <ellipse cx="200" cy="446" rx="14" ry="18" fill="url(#bOn)" />
            <path d="M192 462h16l8 52h-32z" fill="#C9A96E" opacity=".85" />
            <path d="M196 466v44M200 466v46M204 466v44" stroke="#8a6a35" strokeWidth=".8" />
          </g>
          <text x="200" y="268" textAnchor="middle" fontFamily="Amiri, serif" fontSize="30" fill="#E8D4A2" direction="rtl">
            {done ? 'لَا إِلَٰهَ إِلَّا ٱللَّهُ' : PHRASES[phrase][0]}
          </text>
          {/* compteur en trois morceaux placés à la main : l'algorithme bidirectionnel des navigateurs
              (Safari surtout) déplace sinon les nombres en arabe. En arabe, le compte est à droite. */}
          <g fontFamily="Cormorant Garamond, serif" fontSize="44" fontWeight="600" fill="#F3F0E6" textAnchor="middle" direction="ltr" style={{ unicodeBidi: 'isolate' }}>
            {done ? (
              <text x="200" y="318">{num(99)}</text>
            ) : (
              <>
                <text x={rtl ? 240 : 160} y="318">{num(count)}</text>
                <text x="200" y="318" fill="#C9A96E">/</text>
                <text x={rtl ? 160 : 240} y="318">{num(N)}</text>
              </>
            )}
          </g>
          <text x="200" y="344" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="12" fontWeight="700" fill="#C9A96E" letterSpacing=".5">
            {sub}
          </text>
        </svg>
      </button>
      <div className="tasbih-bar">
        <span id="tasbih-hint">{t.t_hint}</span>
        <button type="button" onClick={reset}>{t.t_reset}</button>
      </div>
    </>
  );
}
