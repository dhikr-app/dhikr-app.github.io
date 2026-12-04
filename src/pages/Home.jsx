import { useLang } from '../i18n/index.jsx';
import { Header, Footer } from '../components/Layout.jsx';
import { Stores } from '../components/Stores.jsx';
import { Tasbih } from '../components/Tasbih.jsx';
import { DayCycle } from '../components/DayCycle.jsx';
import { Reveal } from '../components/Reveal.jsx';
import { Icon } from '../components/Icon.jsx';

const FEATURES = [['sparkles', 'f1'], ['tasbih', 'f2'], ['sunrise', 'f3'], ['book-open', 'f4'], ['compass', 'f5'], ['scroll-text', 'f6'], ['chart-column', 'f7'], ['languages', 'f8']];

const Ticks = ({ items }) => (
  <ul className="ticks">{items.map((x) => <li key={x}><Icon name="check" /><span>{x}</span></li>)}</ul>
);

export function Home() {
  const { t } = useLang();
  return (
    <>
      <Header page="home" />
      <main id="top">
        <section className="hero band">
          <div className="lattice" />
          <div className="wrap">
            <Reveal>
              <div className="ar-line" lang="ar" dir="rtl">أَلَا بِذِكْرِ ٱللَّهِ تَطْمَئِنُّ ٱلْقُلُوبُ</div>
              {/* hero_title contient une balise <em> rédigée par nous */}
              <h1 dangerouslySetInnerHTML={{ __html: t.hero_title }} />
              <p className="lead">{t.hero_text}</p>
              <Stores />
            </Reveal>
            <Reveal className="stage" delay={0.18}>
              <Tasbih />
            </Reveal>
          </div>
        </section>

        <section className="verse band">
          <div className="lattice" />
          <Reveal className="wrap" style={{ position: 'relative' }}>
            <p className="q" lang="ar">ٱلَّذِينَ ءَامَنُوا۟ وَتَطْمَئِنُّ قُلُوبُهُم بِذِكْرِ ٱللَّهِ ۗ أَلَا بِذِكْرِ ٱللَّهِ تَطْمَئِنُّ ٱلْقُلُوبُ</p>
            <div className="orn" aria-hidden="true"><i /><s /><i /></div>
            {t.verse_tr && <p className="t">{t.verse_tr}</p>}
            <p className="r">{t.verse_ref}</p>
          </Reveal>
        </section>

        <section className="band" id="features">
          <div className="wrap">
            <Reveal className="head"><h2>{t.feat_title}</h2><p>{t.feat_text}</p></Reveal>
            <div className="grid">
              {FEATURES.map(([icon, k], i) => (
                <Reveal as="article" className="feat" key={k} delay={0.08 * (i % 4)}>
                  <div className="medal"><Icon name={icon} /></div>
                  <h3>{t[`${k}_t`]}</h3>
                  <p>{t[`${k}_d`]}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="day band" id="day">
          <div className="wrap">
            <Reveal className="head"><h2>{t.d_title}</h2><p>{t.d_text}</p></Reveal>
            <Reveal className="daybox"><DayCycle /></Reveal>
          </div>
        </section>

        <section className="trust band" id="trust">
          <div className="wrap cols">
            <Reveal className="panel">
              <h3><Icon name="scroll-text" /><span>{t.src_title}</span></h3>
              <Ticks items={t.src} />
            </Reveal>
            <Reveal className="panel" delay={0.14}>
              <h3><Icon name="shield" /><span>{t.priv_title}</span></h3>
              <Ticks items={t.priv} />
              <a className="more" href="/privacy.html">{t.priv_link}</a>
            </Reveal>
          </div>
        </section>

        <section className="cta band" id="download">
          <div className="lattice" />
          <Reveal className="wrap" style={{ position: 'relative' }}>
            <img className="big" src="/img/logo.png" alt="Dhikr" />
            <h2>{t.cta_title}</h2>
            <p>{t.cta_text}</p>
            <Stores />
          </Reveal>
        </section>
      </main>
      <Footer page="home" />
    </>
  );
}
