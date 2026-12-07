import { Link } from "react-router-dom";
import "./Colophon.css";

const nav = [
  { label: "Izdanja", to: "/#izdanja" },
  { label: "Katalog", to: "/katalog" },
  { label: "Proces", to: "/#proces" },
  { label: "Cene", to: "/#cenovnik" },
  { label: "Kontakt", to: "/#kontakt" },
] as const;

const socials = [
  { label: "Instagram", href: "https://www.instagram.com/klikdovencanja/" },
  { label: "TikTok", href: "https://www.tiktok.com/@klikdovencanja" },
  { label: "Email", href: "mailto:dovencanjaklik@gmail.com" },
] as const;

function Colophon() {
  return (
    <footer className="colophon" id="footer">
      <div className="colophon__inner">
        <div className="colophon__brand">
          <p className="colophon__name">Klik do venčanja</p>
          <p className="colophon__tag">
            Digitalne pozivnice koje se otvaraju kao događaj.
          </p>
        </div>

        <nav className="colophon__nav" aria-label="Futer navigacija">
          {nav.map((item) => (
            <Link key={item.label} to={item.to}>
              {item.label}
            </Link>
          ))}
        </nav>

        <ul className="colophon__socials">
          {socials.map((item) => (
            <li key={item.label}>
              <a href={item.href} target="_blank" rel="noopener noreferrer">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <p className="colophon__copy">
          © {new Date().getFullYear()} Klik do venčanja
        </p>
      </div>
    </footer>
  );
}

export default Colophon;
