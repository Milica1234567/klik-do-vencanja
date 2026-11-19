import "./Ledger.css";

type Plan = {
  name: string;
  price: string;
  blurb: string;
  features: string[];
  featured?: boolean;
};

const plans: Plan[] = [
  {
    name: "Essential",
    price: "Od 50 €",
    blurb: "Za jednostavnu i elegantnu digitalnu pozivnicu",
    features: [
      "Personalizovane boje i tipografija",
      "Informacije o događaju",
      "Mapa lokacije",
      "Prilagođeno mobilnim uređajima",
      "Link za deljenje",
      "Do dve izmene sadržaja",
    ],
  },
  {
    name: "Signature",
    price: "Od 100 €",
    blurb: "Za potpuno i interaktivno iskustvo za goste",
    featured: true,
    features: [
      "Sve iz Essential paketa",
      "Interaktivna RSVP forma",
      "Odbrojavanje do događaja",
      "Galerija fotografija",
      "Suptilne animacije",
      "Odgovori gostiju u tabeli",
      "Podrška do dana događaja",
    ],
  },
  {
    name: "Exclusive",
    price: "Od 180 €",
    blurb: "Za potpuno unikatan dizajn i dodatne funkcionalnosti",
    features: [
      "Sve iz Signature paketa",
      "Dizajn kreiran od nule",
      "Program i vremenska linija",
      "Dress code i korisne informacije",
      "Smeštaj i preporuke",
      "Višejezična verzija",
      "Personalizovani domen",
      "Prioritetna izrada",
    ],
  },
  {
    name: "Po meri",
    price: "Po dogovoru",
    blurb: "Za ideje koje ne pripadaju standardnom paketu",
    features: [
      "Više događaja ili lokacija",
      "Napredne RSVP opcije",
      "Video i posebne galerije",
      "Custom animacije",
      "Dodatne stranice",
      "Funkcionalnosti po dogovoru",
    ],
  },
];

function Ledger() {
  return (
    <section className="ledger" id="cenovnik" aria-labelledby="ledger-title">
      <div className="ledger__inner">
        <header className="ledger__head">
          <p className="sig-kicker">Investicija</p>
          <h2 id="ledger-title">
            Paketi koji prate
            <em> obim priče.</em>
          </h2>
          <p className="sig-lede">
            Konačna cena zavisi od sadržaja, funkcionalnosti i roka izrade.
            Pošaljite upit — odgovaramo u roku od jednog radnog dana.
          </p>
        </header>

        <div className="ledger__table" role="list">
          {plans.map((plan) => (
            <article
              className={`ledger__row ${plan.featured ? "ledger__row--featured" : ""}`}
              key={plan.name}
              role="listitem"
            >
              <div className="ledger__identity">
                {plan.featured ? (
                  <span className="ledger__badge">Najčešći izbor</span>
                ) : null}
                <h3>{plan.name}</h3>
                <p className="ledger__price">{plan.price}</p>
                <p className="ledger__blurb">{plan.blurb}</p>
              </div>

              <ul className="ledger__features">
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>

              <a className="sig-btn sig-btn--ghost ledger__cta" href="#kontakt">
                Pošaljite upit
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Ledger;
