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

  const close = () => setOpen(false);

  return (
    <header className={`pearl-nav ${scrolled || open ? "pearl-nav--scrolled" : ""}`}>
      <div className="pearl-nav__inner">
        <Link className="pearl-nav__brand" to="/" onClick={close}>
          Klik do venčanja
        </Link>

        <button
          type="button"
          className={`pearl-nav__burger ${open ? "is-open" : ""}`}
          aria-expanded={open}
          aria-label={open ? "Zatvori meni" : "Otvori meni"}
          onClick={() => setOpen((prev) => !prev)}
        >
          <span />
          <span />
        </button>

        <nav
          className={`pearl-nav__links ${open ? "is-open" : ""}`}
          aria-label="Glavna navigacija"
        >
          {navItems
            .filter((item) => !(isCatalog && item.to === "/katalog"))
            .map((item) => (
              <Link key={item.label} to={item.to} onClick={close}>
                {item.label}
              </Link>
            ))}
          <Link className="pearl-nav__cta" to="/#kontakt" onClick={close}>
            Kontakt
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default PearlNav;
