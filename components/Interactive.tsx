"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { diamonds, popup, products, reviews, steps } from "@/lib/data";

/** Adds `.in` to [data-reveal] elements as they scroll into view, and drives [data-parallax] images. */
export function Effects() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 }
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const items = [...document.querySelectorAll<HTMLElement>("[data-parallax]")];
    let raf = 0;
    const tick = () => {
      const vh = window.innerHeight;
      for (const el of items) {
        const r = el.parentElement!.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) continue;
        const k = parseFloat(el.dataset.parallax || "0.1");
        const off = (r.top + r.height / 2 - vh / 2) * -k;
        el.style.transform = `translate3d(0, ${off}px, 0) scale(1.12)`;
      }
      raf = 0;
    };
    const onScroll = () => {
      if (!raf && !reduce) raf = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  return null;
}

/** Horizontal scroller with arrows, progress bar and mouse drag. */
function useRail() {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [size, setSize] = useState(0.3);

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setSize(Math.min(1, el.clientWidth / el.scrollWidth));
    setProgress(max > 0 ? el.scrollLeft / max : 0);
  }, []);

  useEffect(() => {
    const el = ref.current!;
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    let down = false, startX = 0, startLeft = 0, moved = false;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      down = true; moved = false; startX = e.clientX; startLeft = el.scrollLeft;
      el.classList.add("dragging");
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 4) moved = true;
      el.scrollLeft = startLeft - dx;
    };
    const onUp = () => { down = false; el.classList.remove("dragging"); };
    const onClick = (e: MouseEvent) => { if (moved) { e.preventDefault(); e.stopPropagation(); } };
    el.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    el.addEventListener("click", onClick, true);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      el.removeEventListener("click", onClick, true);
    };
  }, [update]);

  const go = (dir: number) => {
    const el = ref.current!;
    const card = el.firstElementChild as HTMLElement | null;
    el.scrollBy({ left: dir * ((card?.offsetWidth || 300) + 8) * 2, behavior: "smooth" });
  };
  return { ref, progress, size, go };
}

const Arrow = ({ dir }: { dir: "l" | "r" }) => (
  <svg width="22" height="12" viewBox="0 0 22 12" fill="none" stroke="currentColor" strokeWidth="1.2">
    {dir === "r" ? <path d="M0 6h20M15 1l5 5-5 5" /> : <path d="M22 6H2M7 1 2 6l5 5" />}
  </svg>
);

function RailControls({ progress, size, go }: { progress: number; size: number; go: (d: number) => void }) {
  return (
    <div className="rail-controls">
      <div className="rail-bar">
        <span style={{ width: `${size * 100}%`, left: `${progress * (1 - size) * 100}%` }} />
      </div>
      <button aria-label="Previous" onClick={() => go(-1)} disabled={progress <= 0.01}><Arrow dir="l" /></button>
      <button aria-label="Next" onClick={() => go(1)} disabled={progress >= 0.99}><Arrow dir="r" /></button>
    </div>
  );
}

export function ProductRail() {
  const { ref, progress, size, go } = useRail();
  const [liked, setLiked] = useState<Set<number>>(new Set());
  return (
    <>
      <div className="rail" ref={ref}>
        {products.map((p, i) => (
          <a href="#" className="product" key={p.name} draggable={false}>
            <div className="product-img">
              <img src={p.img} alt={p.name} draggable={false} loading="lazy" />
              <button
                className={`heart ${liked.has(i) ? "on" : ""}`}
                aria-label="Save to wishlist"
                onClick={(e) => {
                  e.preventDefault();
                  setLiked((s) => { const n = new Set(s); n.has(i) ? n.delete(i) : n.add(i); return n; });
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.4"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" /></svg>
              </button>
              <div className="swatches">
                <i style={{ background: "#e6c77c" }} /><i style={{ background: "#e3e3e3" }} /><i style={{ background: "#e9b7a4" }} />
              </div>
            </div>
            <small>{p.metal}</small>
            <h3>{p.name}</h3>
            <p>${p.price.toLocaleString()}</p>
          </a>
        ))}
      </div>
      <RailControls progress={progress} size={size} go={go} />
    </>
  );
}

export function Steps() {
  const [active, setActive] = useState(0);
  return (
    <div className="steps" data-reveal>
      <div className="steps-copy">
        <h2 className="h2">{steps.title}</h2>
        <p className="steps-intro">{steps.intro}</p>
        <div className="steps-list">
          {steps.items.map((s, i) => (
            <div key={s.title} className={`step ${active === i ? "on" : ""}`}>
              <button onClick={() => setActive(i)} onMouseEnter={() => setActive(i)}>{s.title}</button>
              <div className="step-body">
                <div>
                  <p>{s.text}</p>
                  <a href="#" className="link-u">{s.cta}</a>
                </div>
              </div>
              <span className="step-line" />
            </div>
          ))}
        </div>
      </div>
      <div className="steps-media">
        {steps.items.map((s, i) => (
          <img key={s.title} src={s.img} alt="" className={active === i ? "on" : ""} loading="lazy" />
        ))}
      </div>
    </div>
  );
}

const Stars = () => (
  <span className="stars" aria-label="5 stars">
    {Array.from({ length: 5 }).map((_, i) => (
      <svg key={i} width="15" height="15" viewBox="0 0 24 24"><path fill="#f5b301" d="m12 2 3 6.9 7.5.6-5.7 4.9 1.8 7.3L12 17.8 5.4 21.7l1.8-7.3L1.5 9.5 9 8.9 12 2Z" /></svg>
    ))}
  </span>
);

export function Reviews() {
  const [tab, setTab] = useState<"google" | "trustpilot">("google");
  const { ref, go } = useRail();
  const [expanded, setExpanded] = useState<number | null>(null);
  const list = reviews[tab];
  const colors = ["#7b5c4a", "#556b8d", "#7a6aa8", "#4c7a6c", "#a0674f"];
  return (
    <div className="reviews" data-reveal>
      <h2 className="h2 center">Client reviews</h2>
      <div className="tabs">
        {(["google", "trustpilot"] as const).map((t) => (
          <button key={t} className={tab === t ? "on" : ""} onClick={() => { setTab(t); setExpanded(null); ref.current?.scrollTo({ left: 0 }); }}>
            {t === "google" ? "Google" : "Trustpilot"}
          </button>
        ))}
      </div>
      <div className="review-panel">
        <div className="review-summary">
          <div>
            <strong>Veralune</strong>
            <div className="rating"><b>5.0</b><Stars /></div>
            <small>Sample rating · connect your {tab === "google" ? "Google" : "Trustpilot"} reviews</small>
          </div>
          <a href="#" className="pill">Leave a review</a>
        </div>
        <div className="review-wrap">
          <button className="round l" aria-label="Previous reviews" onClick={() => go(-1)}>‹</button>
          <div className="review-rail" ref={ref} key={tab}>
            {list.map((r, i) => (
              <article key={r.name} className="review">
                <header>
                  <span className="avatar" style={{ background: colors[i % colors.length] }}>{r.initial}</span>
                  <div><b>{r.name}</b><small>{r.when}</small></div>
                  <span className="src">{tab === "google" ? "G" : "★"}</span>
                </header>
                <Stars />
                <p className={expanded === i ? "full" : ""}>{r.text}</p>
                <button className="more" onClick={() => setExpanded(expanded === i ? null : i)}>
                  {expanded === i ? "Show less" : "Show more"}
                </button>
              </article>
            ))}
          </div>
          <button className="round r" aria-label="Next reviews" onClick={() => go(1)}>›</button>
        </div>
      </div>
    </div>
  );
}

/** Line drawings of each diamond cut, so the shape section needs no product photography. */
function Cut({ shape }: { shape: string }) {
  const common = { fill: "url(#gem)", stroke: "#8a8f99", strokeWidth: 1.2, strokeLinejoin: "round" as const };
  const facet = { stroke: "#b8bcc4", strokeWidth: 0.8, fill: "none" };
  switch (shape) {
    case "Oval":
      return <g><ellipse cx="60" cy="60" rx="34" ry="48" {...common} /><ellipse cx="60" cy="60" rx="18" ry="26" {...facet} /><path d="M60 12v22M60 86v22M26 60h16M78 60h16M36 26l12 12M84 26 72 38M36 94l12-12M84 94 72 82" {...facet} /></g>;
    case "Marquise":
      return <g><path d="M60 8c26 20 26 84 0 104C34 92 34 28 60 8Z" {...common} /><path d="M60 30c10 10 10 50 0 60-10-10-10-50 0-60ZM60 8v22M60 90v22M42 60h36" {...facet} /></g>;
    case "Emerald":
      return <g><path d="M42 12h36l14 14v68L78 108H42L28 94V26Z" {...common} /><path d="M47 24h26l8 8v56l-8 8H47l-8-8V32Z" {...facet} /><path d="M52 36h16v48H52Z" {...facet} /></g>;
    case "Radiant":
      return <g><path d="M40 12h40l12 12v72l-12 12H40L28 96V24Z" {...common} /><path d="M40 12 60 60 80 12M40 108l20-48 20 48M28 24l32 36 32-36M28 96l32-36 32 36" {...facet} /></g>;
    case "Pear":
      return <g><path d="M60 8C78 34 94 56 94 78a34 34 0 0 1-68 0C26 56 42 34 60 8Z" {...common} /><path d="M60 8v44M60 52c-12 6-18 18-18 28M60 52c12 6 18 18 18 28M42 80h36" {...facet} /><ellipse cx="60" cy="80" rx="16" ry="14" {...facet} /></g>;
    case "Cushion":
      return <g><rect x="22" y="22" width="76" height="76" rx="22" {...common} /><rect x="40" y="40" width="40" height="40" rx="8" {...facet} /><path d="M22 60h18M80 60h18M60 22v18M60 80v18M30 30l14 14M90 30 76 44M30 90l14-14M90 90 76 76" {...facet} /></g>;
    case "Princess":
      return <g><rect x="22" y="22" width="76" height="76" {...common} /><path d="M22 22l76 76M98 22 22 98M60 22v76M22 60h76" {...facet} /><rect x="42" y="42" width="36" height="36" transform="rotate(45 60 60)" {...facet} /></g>;
    case "Heart":
      return <g><path d="M60 104C30 82 14 64 14 44a22 22 0 0 1 46-10 22 22 0 0 1 46 10c0 20-16 38-46 60Z" {...common} /><path d="M60 34v70M36 30l24 30 24-30M24 62h72" {...facet} /></g>;
    case "Asscher":
      return <g><path d="M42 14h36l28 28v36l-28 28H42L14 78V42Z" {...common} /><path d="M46 26h28l20 20v28L74 94H46L26 74V46Z" {...facet} /><path d="M50 38h20l12 12v20L70 82H50L38 70V50Z" {...facet} /></g>;
    default:
      return <g><circle cx="60" cy="60" r="46" {...common} /><path d="M60 14 74 46l32 14-32 14-14 32-14-32-32-14 32-14Z" {...facet} /><circle cx="60" cy="60" r="20" {...facet} /></g>;
  }
}

export function DiamondRail() {
  const { ref, go, progress } = useRail();
  return (
    <div className="diamonds" data-reveal>
      <div className="diamonds-img">
        <img src={diamonds.img} alt="Hands wearing several diamond rings" loading="lazy" />
      </div>
      <div className="diamonds-body">
        <div className="diamonds-head">
          <div>
            <h2 className="h2">{diamonds.title}</h2>
            <p>{diamonds.text}</p>
          </div>
          <div className="arrows">
            <button aria-label="Previous" onClick={() => go(-1)} disabled={progress <= 0.01}><Arrow dir="l" /></button>
            <button aria-label="Next" onClick={() => go(1)} disabled={progress >= 0.99}><Arrow dir="r" /></button>
          </div>
        </div>
        <svg width="0" height="0" style={{ position: "absolute" }}>
          <defs>
            <linearGradient id="gem" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset=".45" stopColor="#e9ecf1" />
              <stop offset=".55" stopColor="#ffffff" />
              <stop offset="1" stopColor="#d5d9e0" />
            </linearGradient>
          </defs>
        </svg>
        <div className="rail shapes" ref={ref}>
          {diamonds.shapes.map((s) => (
            <a href="#" key={s} className="shape" draggable={false}>
              <div className="shape-card">
                <svg viewBox="0 0 120 120"><Cut shape={s} /></svg>
              </div>
              <span>{s}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Popup() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (sessionStorage.getItem("vl-popup")) return;
    const t = setTimeout(() => setShow(true), 6000);
    return () => clearTimeout(t);
  }, []);
  const close = () => { setShow(false); sessionStorage.setItem("vl-popup", "1"); };
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);
  return (
    <div className={`popup ${show ? "show" : ""}`} onClick={close} aria-hidden={!show}>
      <div className="popup-card" role="dialog" aria-label="Holiday offer" onClick={(e) => e.stopPropagation()}>
        <button className="popup-x" aria-label="Close" onClick={close}>×</button>
        <div className="popup-img"><img src={popup.img} alt="" /><small>14K gold · 0.80 ctw</small></div>
        <div className="popup-body">
          <small className="eyebrow">{popup.eyebrow}</small>
          <h3>{popup.title[0]}<br />{popup.title[1]}</h3>
          <p>{popup.text}</p>
          <a href="#" className="btn dark" onClick={close}>Shop engagement rings</a>
          <button className="link-u" onClick={close}>Continue browsing</button>
        </div>
      </div>
    </div>
  );
}

export function Newsletter() {
  const [done, setDone] = useState(false);
  return done ? (
    <p className="news-done">Thank you — you are on the list.</p>
  ) : (
    <form className="news" onSubmit={(e) => { e.preventDefault(); setDone(true); }}>
      <input type="email" required placeholder="Email address" aria-label="Email address" />
      <button aria-label="Subscribe">
        <svg width="14" height="14" viewBox="0 0 14 14" stroke="currentColor" fill="none" strokeWidth="1.3"><path d="M2 12 12 2M4 2h8v8" /></svg>
      </button>
    </form>
  );
}
