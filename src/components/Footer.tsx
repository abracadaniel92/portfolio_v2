import { useEffect, useState } from "react";
import { photoFallback, photoSrcset } from "../photos";
import ScrollTop from "./ScrollTop";
import "./Footer.css";

const SOCIALS: { label: string; href: string; download?: boolean }[] = [
  { label: "Resume ↓", href: "/files/GoceMojsoskiCV.pdf", download: true },
  { label: "Email", href: "mailto:contact@gmojsoski.com" },
  { label: "LinkedIn", href: "https://linkedin.com/in/gmojsoski" },
  { label: "GitHub", href: "https://github.com/abracadaniel92" },
];

function Footer() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Skopje",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const update = () => setTime(fmt.format(new Date()));
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer className="footer" id="contact">
      <div className="footer__inner">
        {/* The hero shows a building from the ground; the page closes on one
            from above. Decorative, so empty alt; lazy, so it costs nothing
            until the reader scrolls near the end. Hidden on phones (see
            Footer.css), where a hidden lazy image is never fetched. */}
        <picture>
          <source type="image/avif" srcSet={photoSrcset("footer", "landscape", "avif")} sizes="60vw" />
          <img
            className="footer__photo"
            src={photoFallback("footer")}
            srcSet={photoSrcset("footer", "landscape", "webp")}
            sizes="60vw"
            loading="lazy"
            decoding="async"
            alt=""
          />
        </picture>

        <p className="footer__eyebrow">
          <span className="footer__mark" aria-hidden="true" />
          <span>
            <span className="footer__no">08</span> /{" "}
            <span className="footer__name">Contact</span>
          </span>
        </p>

        <h2 className="footer__cta">
          Let's build <em>something</em>.
        </h2>

        <div className="footer__actions">
          <a className="footer__email" href="mailto:contact@gmojsoski.com">
            contact@gmojsoski.com
          </a>
          <a
            className="footer__call"
            href="https://cal.gmojsoski.com/gmojsoski"
            target="_blank"
            rel="noopener noreferrer"
          >
            Book a call ↗
          </a>
        </div>

        <div className="footer__bottom">
          <ul className="footer__links">
            {SOCIALS.map((s) =>
              s.download ? (
                <li key={s.label}>
                  <a className="footer__link--resume" href={s.href} download>
                    {s.label}
                  </a>
                </li>
              ) : (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.label} ↗
                  </a>
                </li>
              ),
            )}
          </ul>
          <ScrollTop />
        </div>
      </div>

      <div className="footer__colophon">
        <div className="footer__colophon-row">
          <span className="footer__status">
            <span className="footer__dot" aria-hidden="true" />
            Open to select work
          </span>
          <span className="footer__colophon-item">
            Skopje {time || "—"} → wherever the work is
          </span>
        </div>
        <div className="footer__colophon-row">
          <span className="footer__colophon-item">
            Doc. GM-01 · Rev. 2026.12 · Set in Archivo &amp; IBM Plex Mono
          </span>
          <span className="footer__colophon-item footer__colophon-item--ink">
            © 2026 · built on concrete
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
