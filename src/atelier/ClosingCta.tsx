import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import "./ClosingCta.css";

type FormStatus = "idle" | "sending" | "success" | "error";

const footerLinks = [
  { label: "Priča", to: "/#prica" },
  { label: "Pozivnice", to: "/#pozivnice" },
  { label: "Kako funkcioniše", to: "/#kako-funkcionise" },
  { label: "Katalog", to: "/katalog" },
] as const;

const socials = [
  { label: "Instagram", href: "https://www.instagram.com/klikdovencanja/" },
  { label: "TikTok", href: "https://www.tiktok.com/@klikdovencanja" },
  { label: "Email", href: "mailto:dovencanjaklik@gmail.com" },
] as const;

function ClosingCta() {
  const [status, setStatus] = useState<FormStatus>("idle");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setStatus("sending");

    try {
      const response = await fetch("https://formspree.io/f/xwvgrvvw", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (!response.ok) {
        throw new Error("Slanje poruke nije uspelo.");
      }

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
      <section className="closing-cta" id="kontakt" aria-labelledby="closing-cta-title">
        <div className="closing-cta__inner">
          <div className="closing-cta__copy">
            <p className="pearl-eyebrow">Započnite priču</p>
            <h2 id="closing-cta-title">
              Spremni za pozivnicu
              <em> koju će gosti pamtiti?</em>
            </h2>
            <p className="closing-cta__lead">
              Napišite nam datum venčanja i stil koji vam se dopada. Odgovaramo
              u roku od jednog radnog dana.
            </p>

            <div className="closing-cta__actions">
              <Link className="pearl-btn pearl-btn--primary" to="/katalog">
                Pogledaj katalog
              </Link>
              <a
                className="pearl-btn pearl-btn--outline"
                href="mailto:dovencanjaklik@gmail.com"
              >
                dovencanjaklik@gmail.com
              </a>
            </div>
          </div>

          <form className="closing-cta__form" onSubmit={handleSubmit}>
            <label className="closing-cta__field">
              <span>Ime</span>
              <input
                name="ime"
                type="text"
                autoComplete="given-name"
                required
                placeholder="Vaše ime"
              />
            </label>

            <label className="closing-cta__field">
              <span>Email</span>
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="vas@email.com"
              />
            </label>

            <label className="closing-cta__field">
              <span>Poruka</span>
              <textarea
                name="poruka"
                rows={4}
                required
                placeholder="Datum venčanja, izabrani dizajn ili pitanje..."
              />
            </label>

            <input
              type="hidden"
              name="_subject"
              value="Nova poruka sa sajta Klik do venčanja"
            />

            <div className="closing-cta__submit-row">
              <button
                type="submit"
                className="pearl-btn pearl-btn--primary"
                disabled={status === "sending"}
              >
                {status === "sending" ? "Šaljem..." : "Pošalji upit"}
              </button>
              <span className="closing-cta__promise">
                Odgovor u roku od jednog radnog dana.
              </span>
            </div>

            <div className="closing-cta__status" aria-live="polite">
              {status === "success" ? (
                <p className="is-success">Hvala — vaša poruka je uspešno poslata.</p>
              ) : null}
              {status === "error" ? (
                <p className="is-error">
                  Došlo je do greške pri slanju. Pokušajte ponovo ili nam pišite na email.
                </p>
              ) : null}
            </div>
          </form>
        </div>
      </section>

      <footer className="pearl-footer" id="footer">
        <div className="pearl-footer__inner">
          <div className="pearl-footer__brand">
            <Link className="pearl-footer__logo" to="/">
              Klik do venčanja
            </Link>
            <p>Personalizovane digitalne pozivnice za vaš dan.</p>
          </div>

          <nav className="pearl-footer__nav" aria-label="Futer navigacija">
            {footerLinks.map((link) => (
              <Link key={link.label} to={link.to}>
                {link.label}
              </Link>
            ))}
          </nav>

          <ul className="pearl-footer__socials">
            {socials.map((item) => (
              <li key={item.label}>
                <a href={item.href} target="_blank" rel="noopener noreferrer">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <p className="pearl-footer__copy">
            © {new Date().getFullYear()} Klik do venčanja. Sva prava zadržana.
          </p>
        </div>
      </footer>
    </>
  );
}

export default ClosingCta;
