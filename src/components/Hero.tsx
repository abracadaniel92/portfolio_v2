import { useEffect, useState } from "react";
import Scramble from "./Scramble";
import { PHONE, photoFallback, photoSrcset } from "../photos";
import "./Hero.css";

// `page: true` marks an entry that leaves this page for another route, rather
// than scrolling to a section of it. The menu shows those with an arrow cue.
const NAV: { label: string; href: string; page?: boolean }[] = [
  { label: "Selected work", href: "#work" },
  { label: "Capacity", href: "#capacity" },
  { label: "Experience", href: "#experience" },
  { label: "How I work", href: "#skills" },
  { label: "The lab", href: "#lab" },
  { label: "Blog", href: "/blog", page: true },
  { label: "Contact", href: "#contact" },
];

function Hero() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <section className="hero">
      <picture>
        <source media={PHONE} type="image/avif" srcSet={photoSrcset("hero", "portrait", "avif")} sizes="100vw" />
        <source media={PHONE} type="image/webp" srcSet={photoSrcset("hero", "portrait", "webp")} sizes="100vw" />
        <source type="image/avif" srcSet={photoSrcset("hero", "landscape", "avif")} sizes="64vw" />
        <img
          className="hero__photo"
          src={photoFallback("hero")}
          srcSet={photoSrcset("hero", "landscape", "webp")}
          sizes="64vw"
          fetchPriority="high"
          decoding="async"
          alt="The Macedonian Opera and Ballet in Skopje: angular white concrete roofs above a wide flight of plaza steps"
        />
      </picture>
      <div className="hero__scrim" aria-hidden="true" />

      <span className="crop crop--tl" aria-hidden="true" />
      <span className="crop crop--tr" aria-hidden="true" />
      <span className="crop crop--bl" aria-hidden="true" />
      <span className="crop crop--br" aria-hidden="true" />

      <header className="topbar">
        <span className="topbar__brand">Goce Mojsoski</span>
        <span className="topbar__meta">Product &amp; delivery</span>
        <span className="topbar__meta">Idx 2015–26</span>
        <a className="topbar__link" href="/blog">
          Blog
        </a>
        <a
          className="topbar__resume"
          href="/files/GoceMojsoskiCV.pdf"
          download
        >
          Resume ↓
        </a>
        <button
          type="button"
          className="topbar__menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(true)}
        >
          [ menu ]
        </button>
      </header>

      <div className="hero__body">
        <span className="spine" aria-hidden="true">
          <span className="spine__no">No. 01</span> / Intro
        </span>
        <span className="hero__cyr" lang="mk" aria-hidden="true">
          Гоце Мојсоски · Скопје
        </span>

        <span className="seal hero__seal" aria-hidden="true">
          ⰃⰏ
        </span>

        <div className="hero__content">
          <p className="eyebrow">
            <span className="eyebrow__mark" aria-hidden="true" />
            <Scramble
              text="Product & delivery leader · cloud, SaaS, commerce"
              delay={520}
            />
          </p>

          <h1 className="monument">
            <span className="monument__mask">
              <span className="monument__line">Goce</span>
            </span>
            <span className="monument__mask">
              <span className="monument__line">Mojsoski</span>
            </span>
          </h1>

          <p className="statement">
            <span className="statement__line">
              A decade shipping products, teams &amp; <em>outcomes</em>. ERP
              rollouts, cloud migrations
            </span>
            <span className="statement__line">
              and post-acquisition integrations across the US &amp; Europe.
            </span>
          </p>

          <div className="hero__actions">
            <a className="hero__btn hero__btn--primary" href="#contact">
              Contact
            </a>
            <a
              className="hero__btn hero__btn--secondary"
              href="https://cal.gmojsoski.com/gmojsoski"
              target="_blank"
              rel="noopener noreferrer"
            >
              Book a call ↗
            </a>
            <p className="hero__stat">
              <span className="hero__stat-no">20</span>
              <span className="hero__stat-label">Products at once</span>
            </p>
          </div>
        </div>
      </div>

      <footer className="baserail">
        <span>
          <span className="baserail__doc">Doc. GM-01 · Rev. 2026.12</span>
          Skopje 41.9976°N 21.4371°E
        </span>
        <span className="baserail__cue">↓ built on concrete</span>
      </footer>

      {menuOpen && (
        <div className="menu" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="menu__bar">
            <span className="menu__label">Index</span>
            <button
              type="button"
              className="menu__close"
              onClick={() => setMenuOpen(false)}
            >
              [ close ]
            </button>
          </div>
          <nav className="menu__nav">
            {NAV.map((n, i) => (
              <a
                key={n.href}
                href={n.href}
                className="menu__link"
                onClick={() => setMenuOpen(false)}
              >
                <span className="menu__no">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {n.label}
                {n.page && (
                  <span className="menu__cue" aria-hidden="true">
                    →
                  </span>
                )}
              </a>
            ))}
            <a
              className="menu__link menu__link--resume"
              href="/files/GoceMojsoskiCV.pdf"
              download
              onClick={() => setMenuOpen(false)}
            >
              <span className="menu__no" aria-hidden="true" />
              Resume ↓
            </a>
          </nav>
        </div>
      )}
    </section>
  );
}

export default Hero;
