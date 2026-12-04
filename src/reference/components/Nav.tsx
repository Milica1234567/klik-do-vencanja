import { Link } from "react-router-dom";
import "./Nav.css";

function Nav() {
  return (
    <nav className="nav">
      <a className="nav__logo" href="#top">
        Klik do venčanja
      </a>
      <div className="nav__links">
        <Link to="/katalog">Katalog</Link>
        <a href="#zasto">Prednosti</a>
        <a href="#kako">Koraci</a>
        <a href="#cenovnik">Cenovnik</a>
        <a className="nav__cta" href="#kontakt">
          Kontakt
        </a>
      </div>
    </nav>
  );
}

export default Nav;
