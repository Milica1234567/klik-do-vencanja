import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "../styles/base.css";
import "./Nav.css";

const SECTION_LINKS = [
  { to: "/#zasto", label: "Prednosti" },
  { to: "/#kako", label: "Koraci" },
  { to: "/#cenovnik", label: "Cenovnik" },
] as const;

function Nav() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    document.body.classList.toggle("nav-open", open);
    return () => document.body.classList.remove("nav-open");
  }, [open]);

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
    <nav className={`nav${open ? " nav--open" : ""}`}>
      <Link
        className="nav__logo"
        to="/"
        aria-label="Početna — Klik do venčanja"
        onClick={(e) => {
          close();
          if (location.pathname === "/") {
            e.preventDefault();
            window.scrollTo({ top: 0, left: 0, behavior: "auto" });
          }
        }}
      >
        Klik do venčanja
      </Link>

      <div className="nav__links">
        <Link to="/katalog">Katalog</Link>
        {SECTION_LINKS.map((item) => (
          <Link key={item.to} to={item.to}>
            {item.label}
          </Link>
        ))}
        <Link className="nav__cta" to="/#kontakt">
          Kontakt
        </Link>
      </div>

      <button
        type="button"
        className={`nav__burger${open ? " is-open" : ""}`}
        aria-expanded={open}
        aria-label={open ? "Zatvori meni" : "Otvori meni"}
        onClick={() => setOpen((v) => !v)}
      >
        <span />
        <span />
      </button>

      {open ? (
        <button
          type="button"
          className="nav__scrim"
          aria-label="Zatvori meni"
          onClick={close}
        />
      ) : null}

      <div className={`nav__panel${open ? " is-open" : ""}`} aria-hidden={!open}>
        <Link to="/katalog" onClick={close}>
          Katalog
        </Link>
        {SECTION_LINKS.map((item) => (
          <Link key={item.to} to={item.to} onClick={close}>
            {item.label}
          </Link>
        ))}
        <Link className="nav__cta" to="/#kontakt" onClick={close}>
          Kontakt
        </Link>
      </div>
    </nav>
  );
}

export default Nav;
