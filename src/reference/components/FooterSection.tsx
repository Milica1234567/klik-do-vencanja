import "./FooterSection.css";

function FooterSection() {
  return (
    <footer className="ft2">
      <div className="ft2__row">
        <span className="ft2__logo">Klik do venčanja</span>
        <nav className="ft2__nav" aria-label="Podnožje">
          <a href="#pozivnice">Pozivnice</a>
          <a href="#kako">Koraci</a>
          <a href="#cenovnik">Cenovnik</a>
          <a href="#kontakt">Kontakt</a>
        </nav>
        <div className="ft2__right">
          <a className="ft2__m" href="mailto:dovencanjaklik@gmail.com">
            dovencanjaklik@gmail.com
          </a>
          <div className="ft2__soc" aria-label="Društvene mreže">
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
      <div className="ft2__bar">
        <span>
          © 2026 <span className="ft2__bar-brand">Klik do venčanja</span>
        </span>
        <a href="#top">Na vrh ↑</a>
      </div>
    </footer>
  );
}

export default FooterSection;
