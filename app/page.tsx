import { Header } from "@/components/Header";
import { Logo } from "@/components/Logo";
import { DiamondRail, Effects, Newsletter, Popup, ProductRail, Reviews, Steps } from "@/components/Interactive";
import { craft, dream, footer, gallery, hero, marquee, tiles } from "@/lib/data";

export default function Home() {
  return (
    <>
      <Effects />
      <Header />
      <main id="top">
        {/* Hero */}
        <section className="hero">
          <div className="hero-media">
            <img src={hero.image} alt="Hand wearing diamond rings" />
          </div>
          <div className="hero-copy">
            <h1>
              {hero.title.map((l, i) => (
                <span className="line" key={l}><span style={{ animationDelay: `${0.25 + i * 0.12}s` }}>{l}</span></span>
              ))}
            </h1>
            <p className="fade-up" style={{ animationDelay: ".6s" }}>{hero.text}</p>
            <div className="btns fade-up" style={{ animationDelay: ".75s" }}>
              <a href="#rings" className="btn light">Shop engagement rings</a>
              <a href="#custom" className="btn slate">Design a custom ring</a>
            </div>
          </div>
        </section>

        {/* Bestsellers */}
        <section className="best" id="rings">
          <div className="section-head" data-reveal>
            <h2 className="h2">Our most-loved rings</h2>
            <a href="#" className="link-u">View the collection</a>
          </div>
          <div data-reveal><ProductRail /></div>
        </section>

        {/* Tiles */}
        <section className="tiles" id="custom">
          {tiles.map((t) => (
            <a href="#" className="tile" key={t.title} data-reveal>
              <div className="tile-img"><img src={t.img} alt="" loading="lazy" data-parallax="0.08" /></div>
              <div className="tile-copy">
                <h2>{t.title}</h2>
                <span className="link-u">{t.cta}</span>
              </div>
            </a>
          ))}
        </section>

        <section className="pad"><Steps /></section>

        {/* Dream ring */}
        <section className="dream">
          <div className="dream-copy" data-reveal>
            <h2 className="h2 big">{dream.title[0]}<br />{dream.title[1]}</h2>
            <p className="lead">{dream.lead}</p>
            <p>{dream.text}</p>
            <a href="#" className="btn dark">{dream.cta}</a>
          </div>
          <div className="dream-img" data-reveal>
            <img src={dream.img} alt="Diamond ring on a hand" loading="lazy" data-parallax="0.1" />
          </div>
        </section>

        <section className="pad"><Reviews /></section>

        <section><DiamondRail /></section>

        {/* Craft */}
        <section className="craft">
          <div className="center-head" data-reveal>
            <h2 className="h2">{craft.title}</h2>
            <p>{craft.text}</p>
          </div>
          <div className="craft-grid">
            {craft.items.map((src, i) => (
              <a href="#" key={src} className="craft-item" data-reveal style={{ transitionDelay: `${i * 0.08}s` }}>
                <img src={src} alt="" loading="lazy" />
              </a>
            ))}
          </div>
        </section>

        {/* Gallery */}
        <section className="gallery">
          <div className="center-head" data-reveal>
            <h2 className="h2">{gallery.title}</h2>
            <p>{gallery.text}</p>
          </div>
          <div className="gallery-grid">
            {gallery.items.map((g, i) => (
              <a href="#" key={g.img} className={`g-item s${g.span}`} data-reveal style={{ transitionDelay: `${i * 0.08}s` }}>
                <img src={g.img} alt="" loading="lazy" />
                <span className="g-ig" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".6" fill="#fff" /></svg>
                </span>
              </a>
            ))}
          </div>
          <div className="center" data-reveal><a href="#" className="btn slate">Follow us on Instagram</a></div>
        </section>

        {/* Marquee */}
        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {Array.from({ length: 4 }).flatMap((_, k) =>
              marquee.map((m) => <span key={`${k}-${m}`}>{m}<i>✦</i></span>)
            )}
          </div>
        </div>
      </main>

      <footer className="footer">
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo />
            <p>{footer.note}</p>
            <div className="socials">
              <a href="#" aria-label="Instagram"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /></svg></a>
              <a href="#" aria-label="Pinterest"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="9" /><path d="M11 8c3-1 6 1 5 4s-4 3-5 1m1-3-3 10" /></svg></a>
              <a href="#" aria-label="TikTok"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M14 3v11a4 4 0 1 1-4-4m4-7c0 3 2 5 5 5" /></svg></a>
            </div>
          </div>
          {footer.columns.map((c) => (
            <div key={c.title} className="footer-col">
              <h4>{c.title}</h4>
              {c.links.map((l) => <a key={l} href="#">{l}</a>)}
            </div>
          ))}
          <div className="footer-col">
            <h4 className="caps">Stay inspired</h4>
            <p className="small">Early access to new designs, stories from the bench and private events.</p>
            <Newsletter />
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 All rights reserved. Veralune</span>
          <span className="legal"><a href="#">Privacy Policy</a>·<a href="#">Terms &amp; Conditions</a>·<a href="#">Accessibility</a></span>
        </div>
      </footer>

      <button className="chat" aria-label="Chat with us">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 5h16v11H9l-5 4Z" /></svg> Chat
      </button>
      <Popup />
    </>
  );
}
