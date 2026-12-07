import { useState } from "react";
import { Link } from "react-router-dom";
import "./PhoneShowcase.css";

export type StoryChapter = 0 | 1 | 2 | 3;

type PhoneShowcaseProps = {
  chapter: StoryChapter;
};

function PhoneShowcase({ chapter }: PhoneShowcaseProps) {
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [guests, setGuests] = useState(2);
  const [rsvpSent, setRsvpSent] = useState(false);

  return (
    <div className="phone-mock" aria-label="Prikaz digitalne pozivnice na telefonu">
      <div className="phone-mock__chassis">
        <div className="phone-mock__island" aria-hidden="true" />

        <div className="phone-mock__screen">
          <div className="phone-mock__status" aria-hidden="true">
            <span>9:41</span>
            <span>klikdovencanja.rs</span>
          </div>

          {/* Screen 0: Hero Cover */}
          <div className={`phone-screen phone-screen--cover ${chapter === 0 ? "is-active" : ""}`}>
            <img
              className="phone-screen__poster"
              src="/carousel/invitation-2.jpg?v=6"
              alt="Digitalna pozivnica Teodora i Stefan"
              width={480}
              height={720}
              fetchPriority="high"
            />
            <div className="phone-screen__cover-veil" />
            <div className="phone-screen__cover-copy">
              <span className="phone-screen__tag">17. oktobar 2026</span>
              <p className="phone-screen__names">Teodora &amp; Stefan</p>
              <p className="phone-screen__place">Beograd · Pozivnica za venčanje</p>
              <Link className="phone-screen__open" to="/p/invitation-2">
                Otvori primer
              </Link>
            </div>
          </div>

          {/* Screen 1: Detalji venčanja */}
          <div className={`phone-screen phone-screen--details ${chapter === 1 ? "is-active" : ""}`}>
            <div className="phone-screen__header">
              <span className="phone-screen__eyebrow">Raspored dana</span>
              <h3>Subota, 17. oktobar</h3>
            </div>

            <div className="phone-screen__thumb">
              <img
                src="/carousel/invitation-4.jpg?v=6"
                alt="Detalji venčanja"
                width={420}
                height={260}
                loading="lazy"
              />
            </div>

            <ul className="phone-screen__timeline">
              <li>
                <span>15:00</span>
                <div>
                  <strong>Ceremonija venčanja</strong>
                  <p>Hram i građansko venčanje</p>
                </div>
              </li>
              <li>
                <span>16:30</span>
                <div>
                  <strong>Koktel dobrodošlice</strong>
                  <p>Bašta restorana uz muziku</p>
                </div>
              </li>
              <li>
                <span>18:00</span>
                <div>
                  <strong>Svečana večera</strong>
                  <p>Proslava, torta i prvi ples</p>
                </div>
              </li>
            </ul>

            <div className="phone-screen__pill-note">
              Dress code: elegantno · zemljani tonovi
            </div>
          </div>

          {/* Screen 2: Lokacija */}
          <div className={`phone-screen phone-screen--location ${chapter === 2 ? "is-active" : ""}`}>
            <div className="phone-screen__header">
              <span className="phone-screen__eyebrow">Lokacija proslave</span>
              <h3>Vila &amp; Bašta</h3>
            </div>

            <div className="phone-screen__map" aria-hidden="true">
              <svg viewBox="0 0 260 180" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="260" height="180" fill="#EFE9DF" />
                <path d="M0 44 C70 50, 120 26, 260 40" stroke="#DDD2C1" strokeWidth="7" />
                <path d="M24 180 C68 124, 148 112, 240 0" stroke="#FAF8F4" strokeWidth="9" />
                <path d="M0 132 C94 114, 175 138, 260 124" stroke="#E4DACB" strokeWidth="6" />
                <path d="M112 0 L138 180" stroke="#FAF8F4" strokeWidth="6" />
                <circle cx="132" cy="86" r="26" fill="rgba(122, 86, 62, 0.14)" />
                <circle cx="132" cy="86" r="11" fill="#2B211A" />
                <circle cx="132" cy="86" r="4" fill="#FAF8F4" />
              </svg>
              <span className="phone-screen__map-badge">Dedinje · Beograd</span>
            </div>

            <div className="phone-screen__address">
              <strong>Bulevar kneza Aleksandra 42</strong>
              <p>Obezbeđen parking za goste · 12 min od centra</p>
            </div>

            <div className="phone-screen__map-actions">
              <Link className="phone-screen__btn" to="/p/invitation-2">
                Otvori u mapama
              </Link>
              <span className="phone-screen__meta">Smeštaj i preporuke uključeni</span>
            </div>
          </div>

          {/* Screen 3: Potvrda dolaska (RSVP) */}
          <div className={`phone-screen phone-screen--rsvp ${chapter === 3 ? "is-active" : ""}`}>
            <div className="phone-screen__header">
              <span className="phone-screen__eyebrow">Potvrda dolaska</span>
              <h3>Radujemo se vama</h3>
            </div>

            <p className="phone-screen__rsvp-sub">
              Molimo potvrdite dolazak do 1. oktobra.
            </p>

            <div className="phone-screen__rsvp-toggle" role="group" aria-label="Primer izbora dolaska">
              <button
                type="button"
                className={attending === "yes" ? "is-selected" : ""}
                onClick={() => {
                  setAttending("yes");
                  setRsvpSent(false);
                }}
              >
                Dolazim
              </button>
              <button
                type="button"
                className={attending === "no" ? "is-selected" : ""}
                onClick={() => {
                  setAttending("no");
                  setRsvpSent(false);
                }}
              >
                Nažalost ne
              </button>
            </div>

            <div className="phone-screen__rsvp-guests">
              <span>Broj gostiju</span>
              <div className="phone-screen__stepper">
                <button
                  type="button"
                  aria-label="Smanji broj gostiju"
                  onClick={() => {
                    setGuests((g) => Math.max(1, g - 1));
                    setRsvpSent(false);
                  }}
                >
                  −
                </button>
                <strong>{guests}</strong>
                <button
                  type="button"
                  aria-label="Povećaj broj gostiju"
                  onClick={() => {
                    setGuests((g) => Math.min(6, g + 1));
                    setRsvpSent(false);
                  }}
                >
                  +
                </button>
              </div>
            </div>

            <button
              type="button"
              className="phone-screen__rsvp-submit"
              onClick={() => setRsvpSent(true)}
            >
              {rsvpSent ? "Potvrda zabeležena ✓" : "Potvrdi dolazak"}
            </button>

            <p className="phone-screen__rsvp-foot">
              {rsvpSent
                ? `Primer odgovora: ${attending === "yes" ? `Dolazi (${guests})` : "Ne dolazi"}`
                : "Svi odgovori stižu direktno u vašu tabelu."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PhoneShowcase;
