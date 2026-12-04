import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useLang } from '../i18n/index.jsx';
import { Icon } from './Icon.jsx';

// [clé, nom arabe, icône 1, icône 2]
const DAY = [
  ['fajr', 'الفجر', 'sunrise', 'book-open'],
  ['dhuhr', 'الظهر', 'tasbih', 'bell'],
  ['asr', 'العصر', 'scroll-text', 'graduation-cap'],
  ['maghrib', 'المغرب', 'moon', 'sparkles'],
  ['isha', 'العشاء', 'bed', 'chart-column'],
];
// position du soleil sur l'arc (0 = lever, 1 = coucher ; au-delà, sous l'horizon) et de la lune (x, y en fractions, opacité)
const SUN_F = { fajr: 0.03, dhuhr: 0.5, asr: 0.71, maghrib: 0.96, isha: 1.14 };
const MOON = { fajr: [0.8, 0.3, 0.6], dhuhr: [0.86, 0.12, 0], asr: [0.16, 0.24, 0], maghrib: [0.18, 0.3, 0.4], isha: [0.28, 0.24, 1] };
const STARS = { fajr: 0.5, dhuhr: 0, asr: 0, maghrib: 0.25, isha: 1 };
const AUTO_MS = 6000;
const reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

function geometry(W, H, rtl) {
  const base = H * 0.8, top = H * 0.17;
  const X = (f) => (rtl ? 1 - f : f) * W;
  const Y = (f) => {
    const u = (f - 0.04) / 0.92;
    if (u < 0 || u > 1) return base + Math.min(u < 0 ? -u : u - 1, 0.4) * H * 1.6;
    return base - Math.sin(u * Math.PI) * (base - top);
  };
  return { W, H, base, X, Y };
}

function townPath({ W, H, base, X }) {
  const cx = X(0.72), m = Math.min(1, W / 700);
  return `M0 ${base + 10}Q${W * 0.12} ${base - 6} ${W * 0.26} ${base + 4}T${W * 0.52} ${base + 2}L${W} ${base + 6}V${H}H0Z
    M${cx - 46 * m} ${base + 4}V${base - 20 * m}H${cx + 46 * m}V${base + 4}Z
    M${cx - 30 * m} ${base - 20 * m}Q${cx - 30 * m} ${base - 58 * m} ${cx} ${base - 64 * m}Q${cx + 30 * m} ${base - 58 * m} ${cx + 30 * m} ${base - 20 * m}Z
    M${cx - 1.5 * m} ${base - 64 * m}V${base - 76 * m}H${cx + 1.5 * m}V${base - 64 * m}Z
    M${cx + 56 * m} ${base + 4}V${base - 84 * m}L${cx + 61 * m} ${base - 98 * m}L${cx + 66 * m} ${base - 84 * m}V${base + 4}Z
    M${cx + 53 * m} ${base - 70 * m}H${cx + 69 * m}V${base - 66 * m}H${cx + 53 * m}Z
    M${cx - 66 * m} ${base + 4}V${base - 10 * m}Q${cx - 58 * m} ${base - 24 * m} ${cx - 50 * m} ${base - 10 * m}V${base + 4}Z`;
}

export function DayCycle() {
  const { t, rtl } = useLang();
  const [index, setIndex] = useState(0);
  const [auto, setAuto] = useState(!reduce);
  const [visible, setVisible] = useState(false);
  const [size, setSize] = useState({ W: 0, H: 0 });
  const [swap, setSwap] = useState(0);

  const skyRef = useRef(null), svgRef = useRef(null), sunRef = useRef(null);
  const tabRefs = useRef([]);
  const sunF = useRef(SUN_F.fajr);
  const moonAnim = useRef(false);
  const focusNext = useRef(false);

  const geo = useMemo(() => geometry(size.W, size.H, rtl), [size, rtl]);
  const geoRef = useRef(geo);
  geoRef.current = geo;

  const placeSun = () => {
    const g = geoRef.current;
    if (g.W && sunRef.current) sunRef.current.setAttribute('transform', `translate(${g.X(sunF.current).toFixed(1)} ${g.Y(sunF.current).toFixed(1)})`);
  };

  // taille réelle du ciel
  useEffect(() => {
    const ro = new ResizeObserver(([entry]) => {
      moonAnim.current = false;
      setSize({ W: entry.contentRect.width, H: entry.contentRect.height });
    });
    ro.observe(svgRef.current);
    return () => ro.disconnect();
  }, []);
  useLayoutEffect(placeSun, [geo]);

  // le soleil suit l'arc jusqu'à la prière choisie
  const firstRun = useRef(true);
  useEffect(() => {
    if (firstRun.current) { firstRun.current = false; return undefined; }
    const target = SUN_F[DAY[index][0]];
    if (target < sunF.current - 0.5) sunF.current = -0.2; // nouvelle journée : le soleil revient par l'est
    if (reduce) { sunF.current = target; placeSun(); return undefined; }
    const from = sunF.current, t0 = performance.now();
    let raf = 0;
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / 1300);
      sunF.current = from + (target - from) * ease(p);
      placeSun();
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    if (focusNext.current) { focusNext.current = false; tabRefs.current[index]?.focus(); }
    return () => cancelAnimationFrame(raf);
  }, [index]);

  // défilement automatique tant que la section est visible et que le visiteur n'a pas choisi
  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.35 });
    io.observe(skyRef.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!auto || !visible) return undefined;
    const id = setTimeout(() => go(index + 1, false), AUTO_MS);
    return () => clearTimeout(id);
  }, [auto, visible, index]);

  function go(next, byUser, byKey = false) {
    if (byUser) setAuto(false);
    focusNext.current = byKey;
    moonAnim.current = true;
    setIndex((next + DAY.length) % DAY.length);
    setSwap((s) => s + 1);
  }

  const onKey = (e) => {
    const delta = { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1, Home: -index, End: DAY.length - 1 - index }[e.key];
    if (delta === undefined) return;
    e.preventDefault();
    go(index + delta, true, true);
  };

  const stars = useMemo(() => Array.from({ length: 34 }, (_, i) => ({
    x: (((i * 89) % 100) / 100) * size.W,
    y: (((i * 37) % 60) / 100) * size.H + 6,
    r: i % 5 ? 1 : 1.7,
    tw: i % 3 === 0,
    delay: (i % 7) * 0.5,
  })), [size]);

  const arcPath = useMemo(() => {
    if (!geo.W) return '';
    let d = '';
    for (let i = 0; i <= 60; i++) {
      const f = 0.04 + (i / 60) * 0.92;
      d += `${i ? 'L' : 'M'}${geo.X(f).toFixed(1)} ${geo.Y(f).toFixed(1)}`;
    }
    return d;
  }, [geo]);

  const [key, ar, icon1, icon2] = DAY[index];
  const [mx, my, mo] = MOON[key];

  return (
    <>
      <div className="sky" ref={skyRef} aria-hidden="true">
        {DAY.map(([k]) => <i key={k} data-k={k} className={k === key ? 'on' : undefined} />)}
        <svg ref={svgRef}>
          {geo.W > 0 && (
            <>
              <defs>
                <radialGradient id="sunGlow"><stop offset="0" stopColor="#fff6d8" stopOpacity=".95" /><stop offset=".35" stopColor="#ffe29a" stopOpacity=".55" /><stop offset="1" stopColor="#ffe29a" stopOpacity="0" /></radialGradient>
                <radialGradient id="moonGlow"><stop offset="0" stopColor="#f3e9cf" stopOpacity=".5" /><stop offset="1" stopColor="#f3e9cf" stopOpacity="0" /></radialGradient>
                <clipPath id="above"><rect width={geo.W} height={geo.base + 2} /></clipPath>
              </defs>
              <g id="stars" style={{ opacity: STARS[key] }}>
                {stars.map((s, i) => (
                  <circle key={i} cx={s.x.toFixed(1)} cy={s.y.toFixed(1)} r={s.r} fill="#fff"
                    className={s.tw ? 'twinkle' : undefined} style={s.tw ? { animationDelay: `${s.delay}s` } : undefined} />
                ))}
              </g>
              <path d={arcPath} fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="1.6" strokeDasharray="2 7" strokeLinecap="round" />
              <g id="moon" style={{
                transform: `translate(${geo.X(mx).toFixed(1)}px, ${(my * geo.H).toFixed(1)}px)`,
                opacity: mo,
                transition: moonAnim.current ? undefined : 'none',
              }}>
                <circle r="34" fill="url(#moonGlow)" />
                <path d="M-8 6a14 14 0 1 0 16-12a10.5 10.5 0 1 1-16 12z" fill="#F3E9CF" />
              </g>
              <g clipPath="url(#above)">
                <g id="sun" ref={sunRef}>
                  <circle r="58" fill="url(#sunGlow)" />
                  <circle r="15" fill="#FFE7A6" />
                  <circle r="15" fill="none" stroke="#fff6d8" strokeWidth="2" opacity=".7" />
                </g>
              </g>
              <path d={townPath(geo)} fill="#0B1210" />
            </>
          )}
        </svg>
      </div>

      {/* la clé relance la barre de progression quand la section devient visible */}
      <div className={`tabs${auto ? ' auto' : ''}`} role="tablist" onKeyDown={onKey} key={visible ? 'on' : 'off'}>
        {DAY.map(([k], i) => (
          <button
            key={k} ref={(el) => { tabRefs.current[i] = el; }}
            type="button" role="tab" className="tab" id={`tab-${k}`} aria-controls="detail"
            aria-selected={i === index} tabIndex={i === index ? 0 : -1}
            onClick={() => go(i, true)}
          >
            <b>{t[k]}</b><small>{t[`${k}_w`]}</small>
          </button>
        ))}
      </div>

      <div className={`detail${swap ? ' swap' : ''}`} id="detail" role="tabpanel" aria-labelledby={`tab-${key}`} key={swap}>
        <div>
          <div className="big" lang="ar">{ar}</div>
          <div className="when">{t[`${key}_w`]}</div>
        </div>
        <div>
          <p>{t[`${key}_d`]}</p>
          <div className="chips">
            {t[`${key}_c`].map((c, j) => <span className="chip" key={c}><Icon name={j ? icon2 : icon1} />{c}</span>)}
          </div>
        </div>
      </div>
    </>
  );
}
