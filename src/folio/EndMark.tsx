import { Link } from "react-router-dom";
import "./EndMark.css";

const nav = [
  { label: "Kolekcija", to: "/#invitation-showcase" },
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

function EndMark() {
  return (
    <footer className="endmark" id="footer">
      <div className="endmark__inner">
        <p className="endmark__brand">Klik do venčanja</p>
        <p className="endmark__tag">Digitalne pozivnice za vaš događaj.</p>
        <nav aria-label="Futer navigacija">
          {nav.map((item) => (
            <Link key={item.label} to={item.to}>
              {item.label}
            </Link>
          ))}
        </nav>
        <ul>
          {socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener noreferrer">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="endmark__copy">© {new Date().getFullYear()} Klik do venčanja</p>
      </div>
    </footer>
  );
}

export default EndMark;
