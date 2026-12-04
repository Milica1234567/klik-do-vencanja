import { useState } from "react";
import type { CSSProperties, FormEvent } from "react";
import type { InviteTheme } from "../data/themes";

export function InvitationCover({ theme: t }: { theme: InviteTheme }) {
  return (
    <section className={`c v-${t.v}`}>
      {t.v === "a" && (
        <>
          <span className="k">Pozivamo vas na venčanje</span>
          <div className="names">
            {t.a}
            <em>&amp;</em>
            {t.b}
          </div>
          <div className="date">{t.dt}</div>
        </>
      )}
      {t.v === "b" && (
        <>
          <span className="k">Venčanje</span>
          <div className="names">
            {t.a}
            <em>&amp;</em>
            {t.b}
          </div>
          <div className="big2">{t.dt.slice(0, 2)}</div>
          <div className="date">{t.dt}</div>
        </>
      )}
      {t.v === "c" && (
        <>
          <span className="k">
            {t.a} i {t.b}
          </span>
          <div className="amp">&amp;</div>
          <div className="date">{t.dt}</div>
          <div className="hair"></div>
          <p>pozivaju vas na venčanje</p>
        </>
      )}
      {t.v === "d" && (
        <>
          <div className="band">
            <span>{t.dt}</span>
          </div>
          <span className="k">Pozivamo vas</span>
          <div className="names" style={{ fontSize: "50px" }}>
            {t.a}
            <em>&amp;</em>
            {t.b}
          </div>
          <p>na naše venčanje</p>
        </>
      )}
      {t.v === "e" && (
        <>
          <div className="date">{t.dt}</div>
          <div className="hair"></div>
          <div className="names" style={{ fontSize: "62px", lineHeight: 0.98 }}>
            {t.a}
            <br />
            {t.b}
          </div>
          <div className="hair"></div>
          <span className="k">Pozivnica za venčanje</span>
        </>
      )}
    </section>
  );
}

export function InvitationFull({
  theme: t,
  style,
}: {
  theme: InviteTheme;
  style?: CSSProperties;
}) {
  const [name, setName] = useState("");
  const [attending, setAttending] = useState<"da" | "ne">("da");
  const [guests, setGuests] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const handleStep = (delta: number) => {
    setGuests((prev) => Math.min(6, Math.max(1, prev + delta)));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const firstName = name.trim().split(" ")[0].replace(/[<>&"]/g, "");

  return (
    <div
      className="inv"
      style={
        {
          "--bg": t.bg,
          "--ac": t.ac,
          "--tint": t.tint,
          ...style,
        } as CSSProperties
      }
    >
      <InvitationCover theme={t} />
      <section>
        <span className="k">Sa radošću</span>
        <h3>
          Pozivamo vas da <em>zajedno proslavimo</em> naš dan.
        </h3>
        <p>Biće nam čast da budete uz nas.</p>
        <p style={{ marginTop: "18px" }}>{t.dl}</p>
      </section>
      <section>
        <span className="k">Program dana</span>
        <h3>
          Od ceremonije <em>do igranke.</em>
        </h3>
        <div className="tl">
          <div>
            <b>16:00</b>
            <span>Ceremonija</span>
          </div>
          <div>
            <b>18:00</b>
            <span>Svečana večera</span>
          </div>
          <div>
            <b>21:00</b>
            <span>Zabava do jutra</span>
          </div>
        </div>
      </section>
      <section>
        <span className="k">Lokacija</span>
        <h3>{t.venue}</h3>
        <p>{t.city}</p>
        <div className="map">
          <svg viewBox="0 0 330 190" preserveAspectRatio="none" aria-hidden="true">
            <path
              d="M-10 150 C 70 120, 90 60, 170 80 S 290 50, 350 20"
              fill="none"
              stroke={t.ac}
              strokeWidth="3"
              strokeDasharray="2 9"
              strokeLinecap="round"
            />
            <circle cx="170" cy="80" r="11" fill={t.ac} />
          </svg>
        </div>
        <span className="small">Kako stići</span>
      </section>
      <section>
        <span className="k">Potvrda dolaska</span>
        <h3>
          Da li <em>dolazite?</em>
        </h3>
        {submitted ? (
          <div className="ok">
            <span className="k">{attending === "da" ? "Hvala!" : "Žao nam je"}</span>
            <h3>
              {attending === "da"
                ? `Radujemo se vama${firstName ? `, ${firstName}` : ""}.`
                : "Hvala što ste nam javili."}
            </h3>
            <p>Ovo je primer: odgovor se nigde ne šalje.</p>
          </div>
        ) : (
          <form className="rs" noValidate onSubmit={handleSubmit}>
            <label>
              Ime i prezime
              <input
                type="text"
                name="ime"
                placeholder="Vaše ime"
                autoComplete="off"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>
            <div className="ch">
              <label>
                <input
                  type="radio"
                  name="o"
                  value="da"
                  checked={attending === "da"}
                  onChange={() => setAttending("da")}
                />
                <span>Dolazim</span>
              </label>
              <label>
                <input
                  type="radio"
                  name="o"
                  value="ne"
                  checked={attending === "ne"}
                  onChange={() => setAttending("ne")}
                />
                <span>Ne dolazim</span>
              </label>
            </div>
            <div className="step">
              <label style={{ flex: 1 }}>Broj gostiju</label>
              <button
                type="button"
                data-d="-1"
                aria-label="Manje"
                onClick={() => handleStep(-1)}
              >
                −
              </button>
              <output>{guests}</output>
              <button
                type="button"
                data-d="1"
                aria-label="Više"
                onClick={() => handleStep(1)}
              >
                +
              </button>
            </div>
            <button className="send" type="submit">
              Pošalji odgovor
            </button>
          </form>
        )}
      </section>
    </div>
  );
}
