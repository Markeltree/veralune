"use client";

import { useEffect, useState } from "react";
import { announcements, nav } from "@/lib/data";
import { Logo } from "./Logo";

const Icon = {
  search: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
  ),
  user: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></svg>
  ),
  bag: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 8h14l-1 13H6L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>
  ),
  menu: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 7h18M3 12h18M3 17h18" /></svg>
  ),
  close: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 5l14 14M19 5 5 19" /></svg>
  ),
};

function Announcement() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % announcements.length), 4000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="announce">
      <div className="announce-track">
        {announcements.map((a, k) => (
          <span key={a} className={k === i ? "on" : ""}>{a}</span>
        ))}
      </div>
      <div className="announce-wide">
        {announcements.slice(0, 2).map((a, k) => (
          <span key={a}>{k > 0 && <i>·</i>}{a}</span>
        ))}
      </div>
    </div>
  );
}

export function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const [drawer, setDrawer] = useState(false);
  const [search, setSearch] = useState(false);
  const [sub, setSub] = useState<number | null>(null);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawer || search ? "hidden" : "";
  }, [drawer, search]);

  const isLight = solid || open !== null;

  return (
    <>
      <Announcement />
      <header
        className={`header ${isLight ? "light" : ""}`}
        onMouseLeave={() => setOpen(null)}
      >
        <div className="header-top">
          <div className="header-left">
            <button className="icon-btn only-mobile" aria-label="Open menu" onClick={() => setDrawer(true)}>{Icon.menu}</button>
            <button className="currency only-desktop">
              <span className="flag" aria-hidden="true" /> USD $
              <svg width="9" height="9" viewBox="0 0 10 10"><path d="m2 3.5 3 3 3-3" stroke="currentColor" fill="none" /></svg>
            </button>
          </div>
          <a href="#top" className="header-logo"><Logo /></a>
          <div className="header-right">
            <button className="icon-btn" aria-label="Search" onClick={() => setSearch(true)}>{Icon.search}</button>
            <button className="icon-btn only-desktop" aria-label="Account">{Icon.user}</button>
            <button className="icon-btn bag" aria-label="Cart">{Icon.bag}<span className="bubble">0</span></button>
          </div>
        </div>
        <nav className="header-nav only-desktop">
          {nav.map((n, i) => (
            <button
              key={n.label}
              className={`nav-link ${open === i ? "active" : ""}`}
              onMouseEnter={() => setOpen(i)}
              onFocus={() => setOpen(i)}
            >
              {n.label}
            </button>
          ))}
        </nav>
        <div className={`mega ${open !== null ? "show" : ""}`}>
          {nav.map((n, i) => (
            <div key={n.label} className={`mega-inner ${open === i ? "on" : ""}`}>
              <div className="mega-cols">
                {n.groups.map((g) => (
                  <div key={g.title}>
                    <h4>{g.title}</h4>
                    {g.links.map((l) => <a key={l} href="#">{l}</a>)}
                  </div>
                ))}
              </div>
              <a href="#" className="mega-img">
                <img src={n.image} alt="" />
                <span>Shop {n.label}</span>
              </a>
            </div>
          ))}
        </div>
      </header>

      <div className={`drawer ${drawer ? "show" : ""}`} onClick={() => setDrawer(false)}>
        <aside onClick={(e) => e.stopPropagation()}>
          <div className="drawer-head">
            <Logo />
            <button className="icon-btn" aria-label="Close menu" onClick={() => setDrawer(false)}>{Icon.close}</button>
          </div>
          {nav.map((n, i) => (
            <div key={n.label} className={`drawer-item ${sub === i ? "open" : ""}`}>
              <button onClick={() => setSub(sub === i ? null : i)}>
                {n.label}<span>{sub === i ? "−" : "+"}</span>
              </button>
              <div className="drawer-sub">
                <div>
                  {n.groups.flatMap((g) => g.links).map((l) => <a key={l} href="#">{l}</a>)}
                </div>
              </div>
            </div>
          ))}
          <div className="drawer-foot">
            <a href="#">Account</a>
            <a href="#">USD $</a>
          </div>
        </aside>
      </div>

      <div className={`search ${search ? "show" : ""}`}>
        <div className="search-box">
          <input placeholder="Search rings, diamonds, jewelry…" autoFocus={search} />
          <button className="icon-btn" aria-label="Close search" onClick={() => setSearch(false)}>{Icon.close}</button>
        </div>
        <div className="search-tags">
          {["Oval solitaire", "Hidden halo", "Emerald cut", "Wedding bands", "Earrings"].map((t) => (
            <a key={t} href="#">{t}</a>
          ))}
        </div>
      </div>
    </>
  );
}
