import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./PearlNav.css";

const navItems = [
  { label: "Početna", to: "/" },
  { label: "Pozivnice", to: "/#pozivnice" },
  { label: "Katalog", to: "/katalog" },
  { label: "Prednosti", to: "/#zasto" },
  { label: "Koraci", to: "/#kako" },
  { label: "Cenovnik", to: "/#cenovnik" },
] as const;

function PearlNav() {
  const { pathname } = useLocation();
  const isCatalog = pathname.startsWith("/katalog");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const items = navItems.filter((item) => !(isCatalog && item.to === "/katalog"));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("pearl-nav-open", open);
    return () => document.body.classList.remove("pearl-nav-open");
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 860) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const close = () => setOpen(false);

  return (
    <header
      className={`pearl-nav${scrolled || open ? " pearl-nav--scrolled" : ""}${open ? " pearl-nav--open" : ""}`}
    >
      <div className="pearl-nav__inner">
        <Link
          className="pearl-nav__brand"
          to="/"
          aria-label="Početna — Klik do venčanja"
          onClick={(e) => {
            close();
            if (pathname === "/") {
              e.preventDefault();
              window.scrollTo({ top: 0, left: 0, behavior: "auto" });
            }
          }}
        >
          Klik do venčanja
        </Link>

        <button
          type="button"
          className={`pearl-nav__burger${open ? " is-open" : ""}`}
          aria-expanded={open}
          aria-label={open ? "Zatvori meni" : "Otvori meni"}
          onClick={() => setOpen((prev) => !prev)}
        >
          <span />
          <span />
        </button>

        <nav className="pearl-nav__links" aria-label="Glavna navigacija">
          {items.map((item) => (
            <Link key={item.label} to={item.to} onClick={close}>
              {item.label}
            </Link>
          ))}
          <Link className="pearl-nav__cta" to="/#kontakt" onClick={close}>
            Kontakt
          </Link>
        </nav>
      </div>

      {open ? (
        <button
          type="button"
          className="pearl-nav__scrim"
          aria-label="Zatvori meni"
          onClick={close}
        />
      ) : null}

      <nav
        className={`pearl-nav__panel${open ? " is-open" : ""}`}
        aria-hidden={!open}
        aria-label="Mobilni meni"
      >
        {items.map((item) => (
          <Link key={item.label} to={item.to} onClick={close}>
            {item.label}
          </Link>
        ))}
        <Link className="pearl-nav__cta" to="/#kontakt" onClick={close}>
          Kontakt
        </Link>
      </nav>
    </header>
  );
}

export default PearlNav;
