import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./SignalNav.css";

type SignalNavProps = {
  variant?: "home" | "page";
};

const links = [
  { label: "Izdanja", to: "/#izdanja" },
  { label: "Katalog", to: "/katalog" },
  { label: "Proces", to: "/#proces" },
  { label: "Cene", to: "/#cenovnik" },
  { label: "Kontakt", to: "/#kontakt" },
] as const;

function SignalNav({ variant = "home" }: SignalNavProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const isPage = variant === "page";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle("sig-nav-open", open);
    return () => document.body.classList.remove("sig-nav-open");
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      className={`sig-nav ${scrolled || isPage ? "sig-nav--solid" : ""} ${open ? "sig-nav--open" : ""}`}
    >
      <div className="sig-nav__bar">
        <Link className="sig-nav__brand" to="/" onClick={close}>
          <span className="sig-nav__mark" aria-hidden="true" />
          Klik do venčanja
        </Link>

        <button
          type="button"
          className={`sig-nav__burger ${open ? "is-open" : ""}`}
          aria-label={open ? "Zatvori meni" : "Otvori meni"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>

        <nav className={`sig-nav__links ${open ? "is-open" : ""}`} aria-label="Glavna navigacija">
          {links.map((link) =>
            link.to.startsWith("/") && !link.to.includes("#") ? (
              <Link key={link.label} to={link.to} onClick={close}>
                {link.label}
              </Link>
            ) : (
              <Link key={link.label} to={link.to} onClick={close}>
                {link.label}
              </Link>
            ),
          )}
          <Link className="sig-nav__cta" to="/#kontakt" onClick={close}>
            Pošalji upit
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default SignalNav;
