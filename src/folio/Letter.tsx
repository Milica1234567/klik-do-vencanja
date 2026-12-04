import { useState, type FormEvent, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import "./Letter.css";

type FormStatus = "idle" | "sending" | "success" | "error";

function IconInstagram() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" />
    </svg>
  );
}

function IconTikTok() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M14.5 4c.4 2.4 1.9 4 4.5 4.3v2.6c-1.6 0-3-.5-4.2-1.3v5.5c0 3.3-2.6 5.9-5.9 5.9S3 18.4 3 15.1s2.6-5.9 5.9-5.9c.3 0 .7 0 1 .1v2.8c-.3-.1-.6-.2-1-.2-1.7 0-3.1 1.4-3.1 3.1S7.2 18 8.9 18s3.1-1.4 3.1-3.1V4h2.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

function IconEmail() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M4 7.5 12 13l8-5.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

const channels: { label: string; href: string; handle: string; icon: ReactNode }[] = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/klikdovencanja/",
    handle: "@klikdovencanja",
    icon: <IconInstagram />,
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@klikdovencanja",
    handle: "@klikdovencanja",
    icon: <IconTikTok />,
  },
  {
    label: "Email",
    href: "mailto:dovencanjaklik@gmail.com",
    handle: "dovencanjaklik@gmail.com",
    icon: <IconEmail />,
  },
];

function Letter() {
  const reduceMotion = useReducedMotion();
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
      if (!response.ok) throw new Error("fail");
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="letter" id="kontakt" aria-labelledby="letter-title">
      <div className="letter__inner">
        <motion.header
          className="letter__head"
          initial={reduceMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65 }}
        >
          <p className="folio-kicker">Kontakt</p>
          <h2 id="letter-title">
            Pošaljite upit
            <em> za pozivnicu.</em>
          </h2>
          <p className="letter__lede">
            Napišite kratko o događaju i terminu. Odgovaramo u roku od jednog
            radnog dana.
          </p>
        </motion.header>

        <div className="letter__grid">
          <form className="letter__form" onSubmit={handleSubmit}>
            <label>
              <span>Ime</span>
              <input name="ime" type="text" autoComplete="given-name" required placeholder="Vaše ime" />
            </label>
            <label>
              <span>Email</span>
              <input name="email" type="email" autoComplete="email" required placeholder="vas@email.com" />
            </label>
            <label className="letter__tall">
              <span>Poruka</span>
              <textarea name="poruka" rows={5} required placeholder="Datum, stil, šta vam je važno…" />
            </label>
            <input type="hidden" name="_subject" value="Nova poruka sa sajta Klik do venčanja" />
            <div className="letter__actions">
              <button className="folio-btn folio-btn--ember" type="submit" disabled={status === "sending"}>
                {status === "sending" ? "Šaljem…" : "Pošalji poruku"}
              </button>
              <p>Odgovor u roku od jednog radnog dana.</p>
            </div>
            <div className="letter__status" aria-live="polite">
              {status === "success" ? <p className="ok">Hvala — vaša poruka je stigla.</p> : null}
              {status === "error" ? <p className="err">Došlo je do greške. Pokušajte ponovo.</p> : null}
            </div>
          </form>

          <aside className="letter__aside">
            <p className="letter__aside-label">Ili nas pronađite</p>
            <ul>
              {channels.map((c) => (
                <li key={c.label}>
                  <a href={c.href} target="_blank" rel="noopener noreferrer">
                    <span className="letter__icon">{c.icon}</span>
                    <span>
                      <strong>{c.label}</strong>
                      <em>{c.handle}</em>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <figure>
              <img src="/brand/table.jpg" alt="" width={800} height={600} loading="lazy" />
            </figure>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default Letter;
