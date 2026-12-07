import { useRef } from "react";
import type { FormEvent } from "react";
import "./ContactSection.css";

function ContactSection() {
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const msgRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const n = nameRef.current?.value || "";
    const m = emailRef.current?.value || "";
    const t = msgRef.current?.value || "";
    window.location.href =
      "mailto:dovencanjaklik@gmail.com?subject=" +
      encodeURIComponent("Upit za pozivnicu - " + n) +
      "&body=" +
      encodeURIComponent("Ime: " + n + "\nEmail: " + m + "\n\n" + t);
  };

  return (
    <section className="end" id="kontakt">
      <div className="end__in">
        <div className="end__l">
          <p className="end__k r">Započnite priču</p>
          <h2 className="r">
            Spremni za pozivnicu <em>koju će gosti pamtiti?</em>
          </h2>
          <p className="end__p r">
            Napišite nam datum venčanja i stil koji vam se dopada. Odgovaramo u
            roku od jednog radnog dana.
          </p>
          <div className="end__cta r">
            <a className="btn" href="#pozivnice">
              Pogledaj pozivnice
            </a>
            <a className="btn btn--line" href="mailto:dovencanjaklik@gmail.com">
              dovencanjaklik@gmail.com
            </a>
          </div>
        </div>
        <form
          className="frm2 r"
          id="frm"
          autoComplete="off"
          onSubmit={handleSubmit}
        >
          <div>
            <label htmlFor="f1">Ime</label>
            <input
              id="f1"
              type="text"
              placeholder="Vaše ime"
              required
              ref={nameRef}
            />
          </div>
          <div>
            <label htmlFor="f2">Email</label>
            <input
              id="f2"
              type="email"
              placeholder="vas@email.com"
              required
              ref={emailRef}
            />
          </div>
          <div>
            <label htmlFor="f3">Poruka</label>
            <textarea
              id="f3"
              rows={1}
              placeholder="Datum venčanja, izabrani dizajn ili pitanje..."
              ref={msgRef}
              onInput={(e) => {
                const el = e.currentTarget;
                el.style.height = "auto";
                el.style.height = `${el.scrollHeight}px`;
              }}
            ></textarea>
          </div>
          <div className="frm2__b">
            <button className="btn" type="submit">
              Pošalji upit
            </button>
            <span>Odgovor u roku od jednog radnog dana.</span>
          </div>
        </form>
      </div>
    </section>
  );
}

export default ContactSection;
