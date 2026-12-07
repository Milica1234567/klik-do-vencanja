import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer" id="footer">
      <div className="footer__row">
        <Link className="footer__logo" to="/">
          Klik do venčanja
        </Link>
        <nav className="footer__nav" aria-label="Podnožje">
          <Link to="/#pozivnice">Pozivnice</Link>
          <Link to="/#kako">Koraci</Link>
          <Link to="/#cenovnik">Cenovnik</Link>
          <Link to="/#kontakt">Kontakt</Link>
        </nav>
        <div className="footer__right">
          <a className="footer__mail" href="mailto:dovencanjaklik@gmail.com">
            dovencanjaklik@gmail.com
          </a>
          <div className="footer__soc" aria-label="Društvene mreže">
            <a
              href="https://www.instagram.com/klikdovencanja/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
                <circle cx="12" cy="12" r="4.2" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a
              href="https://www.tiktok.com/@klikdovencanja?_r=1&_t=ZS-9BxHOsRVjzM"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M14 3v11.5a4 4 0 1 1-3-3.87" />
                <path d="M14 6.5c1.3 1.7 3.1 2.7 5.2 2.8" />
              </svg>
            </a>
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V9H6.5v3.5H9V21h3.5v-8.5H15l.7-3.5h-3.2V6.8c0-.5.4-.8.9-.8H15V3z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
      <div className="footer__bar">
        <span>
          © {new Date().getFullYear()}{" "}
          <span className="footer__bar-brand">Klik do venčanja</span>
        </span>
        <button type="button" className="footer__top" onClick={scrollToTop}>
          Na vrh ↑
        </button>
      </div>
    </footer>
  );
}

export default Footer;
