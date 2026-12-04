import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./FolioNav.css";

const links = [
  { label: "Kolekcija", to: "/#invitation-showcase" },
  { label: "Katalog", to: "/katalog" },
  { label: "Proces", to: "/#proces" },
  { label: "Cene", to: "/#cenovnik" },
  { label: "Kontakt", to: "/#kontakt" },
] as const;

function FolioNav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.classList.toggle("folio-nav-open", open);
    return () => document.body.classList.remove("folio-nav-open");
  }, [open]);

  return (
    <header className={`folio-nav ${solid || open ? "folio-nav--solid" : ""}`}>
      <div className="folio-nav__inner">
        <Link className="folio-nav__brand" to="/" onClick={() => setOpen(false)}>
          <span className="folio-nav__dot" aria-hidden="true" />
          Klik do venčanja
        </Link>

        <button
          type="button"
          className={`folio-nav__burger ${open ? "is-open" : ""}`}
          aria-expanded={open}
          aria-label={open ? "Zatvori meni" : "Otvori meni"}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>

        <nav className={`folio-nav__menu ${open ? "is-open" : ""}`} aria-label="Glavna navigacija">
          {links.map((link) => (
            <Link key={link.label} to={link.to} onClick={() => setOpen(false)}>
              {link.label}
            </Link>
          ))}
          <Link className="folio-nav__cta" to="/#kontakt" onClick={() => setOpen(false)}>
            Pošalji upit
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default FolioNav;
