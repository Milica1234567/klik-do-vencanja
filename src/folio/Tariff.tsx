import "./Tariff.css";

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

function Tariff() {
  return (
    <section className="tariff" id="cenovnik" aria-labelledby="tariff-title">
      <header className="tariff__head">
        <p className="folio-kicker">Investicija</p>
        <h2 id="tariff-title">
          Paketi po
          <em> obimu priče.</em>
        </h2>
        <p className="tariff__lede">
          Konačna cena zavisi od sadržaja, funkcionalnosti i roka izrade.
        </p>
      </header>

      <div className="tariff__list">
        {plans.map((plan) => (
          <article
            key={plan.name}
            className={`tariff__row ${plan.featured ? "tariff__row--featured" : ""}`}
          >
            <div className="tariff__identity">
              {plan.featured ? <span className="tariff__badge">Najčešći izbor</span> : null}
              <h3>{plan.name}</h3>
              <p className="tariff__price">{plan.price}</p>
              <p className="tariff__blurb">{plan.blurb}</p>
            </div>
            <ul>
              {plan.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <a className="folio-btn folio-btn--ghost" href="#kontakt">
              Pošaljite upit
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Tariff;
