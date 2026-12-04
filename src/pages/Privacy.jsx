import { useEffect } from 'react';
import { useLang } from '../i18n/index.jsx';
import { Header, Footer } from '../components/Layout.jsx';
import { Icon } from '../components/Icon.jsx';
import { CONTACT } from '../config.js';

// Les articles contiennent des balises <strong>/<code> rédigées par nous ; seule l'adresse de contact est du texte brut.
function Block({ block, contact }) {
  if (Array.isArray(block)) {
    return <ul>{block.map((li) => <li key={li} dangerouslySetInnerHTML={{ __html: li }} />)}</ul>;
  }
  if (block === '{contact}') return <p>{contact}</p>;
  return <p dangerouslySetInnerHTML={{ __html: block }} />;
}

export function Privacy() {
  const { t, num } = useLang();
  useEffect(() => { document.title = `Dhikr · ${t.p_title}`; }, [t]);
  const contact = <span className="contact">{CONTACT || t.contact_missing}</span>;

  return (
    <>
      <Header page="privacy" />
      <main id="top">
        <section className="top band">
          <div className="lattice" />
          <div className="wrap" style={{ position: 'relative' }}>
            <h1>{t.p_title}</h1>
            <p className="meta">{t.p_meta}</p>
            <div className="brief">
              {[['local', 'shield', 'b1'], ['', 'download', 'b2'], ['none', 'x', 'b3']].map(([cls, icon, k]) => (
                <div className={`box ${cls}`} key={k}>
                  <h2><Icon name={icon} /><span>{t[`${k}_t`]}</span></h2>
                  <ul>{t[k].map((x) => <li key={x}>{x}</li>)}</ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="band" style={{ paddingTop: 12 }}>
          <div className="wrap doc">
            <nav className="toc" aria-label="Sommaire">
              {t.s.map(([title], i) => <a key={title} href={`#s${i + 1}`}>{num(i + 1)}. {title}</a>)}
            </nav>
            <article>
              {t.s.map(([title, body], i) => (
                <section id={`s${i + 1}`} key={title}>
                  <h2><span>{num(i + 1)}</span>{title}</h2>
                  {body.map((block, j) => <Block key={j} block={block} contact={contact} />)}
                </section>
              ))}
            </article>
          </div>
        </section>
      </main>
      <Footer page="privacy" />
    </>
  );
}
