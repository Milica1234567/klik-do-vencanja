import Reveal from "../motion/Reveal";
import "./Pricing.css";

type PricingPlan = {
  name: string;
  subtitle: string;
  price: string;
  features: string[];
  featured?: boolean;
  custom?: boolean;
};

const pricingPlans: PricingPlan[] = [
  {
    name: "Essential",
    subtitle: "Za jednostavnu i elegantnu digitalnu pozivnicu",
    price: "Od 50 Ôé¼",
    features: [
      "Personalizovane boje i tipografija",
      "Informacije o doga─æaju",
      "Mapa lokacije",
      "Prilago─æeno mobilnim ure─æajima",
      "Link za jednostavno deljenje",
      "Do dve izmene sadr┼¥aja",
    ],
  },
  {
    name: "Signature",
    subtitle: "Za potpuno i interaktivno iskustvo za goste",
    price: "Od 100 Ôé¼",
    featured: true,
    features: [
      "Sve iz Essential paketa",
      "Interaktivna RSVP forma",
      "Potvrda dolaska u jednom kliku",
      "Odbrojavanje do doga─æaja",
      "Galerija fotografija",
      "Suptilne animacije",
      "Odgovori gostiju sa─ìuvani u tabeli",
      "Podr┼íka do dana doga─æaja",
    ],
  },
  {
    name: "Exclusive",
    subtitle: "Za potpuno unikatan dizajn i dodatne funkcionalnosti",
    price: "Od 180 Ôé¼",
    features: [
      "Sve iz Signature paketa",
      "Dizajn kreiran potpuno od nule",
      "Program i vremenska linija doga─æaja",
      "Dress code i korisne informacije",
      "Sekcija za sme┼ítaj i preporuke",
      "Vi┼íejezi─ìna verzija",
      "Personalizovani domen",
      "Prioritetna izrada",
    ],
  },
  {
    name: "Po meri",
    subtitle: "Za specifi─ìne ideje koje ne pripadaju standardnom paketu",
    price: "Po dogovoru",
    custom: true,
    features: [
      "Vi┼íe doga─æaja ili lokacija",
      "Napredne RSVP opcije",
      "Video i posebne galerije",
      "Custom animacije",
      "Dodatne stranice",
      "Posebne funkcionalnosti po dogovoru",
    ],
  },
];

function Pricing() {
  return (
    <section className="pricing" id="cenovnik">
      <div className="pricing_container">
        <Reveal className="pricing_heading" kind="slide">
          <p className="pricing_overline">Paketi</p>

          <h2>Odaberite iskustvo koje odgovara va┼íoj pri─ìi</h2>

          <p className="pricing_intro">
            Svaka pozivnica se prilago─æava va┼íem doga─æaju, stilu i detaljima
            koji va┼í dan ─ìine posebnim.
          </p>
        </Reveal>

        <div className="pricing_grid">
          {pricingPlans.map((plan, index) => (
            <Reveal className="pricing_rise" kind="up" delay={index * 0.08} key={plan.name}>
            <article
              className={`pricing_card ${
                plan.featured ? "pricing_card--featured" : ""
              } ${plan.custom ? "pricing_card--custom" : ""}`}
            >
              {plan.featured && (
                <span className="pricing_badge">Naj─ìe┼í─çi izbor</span>
              )}

              <div className="pricing_card-header">
                <p className="pricing_plan-name">{plan.name}</p>
                <h3>{plan.price}</h3>
                <p className="pricing_subtitle">{plan.subtitle}</p>
              </div>

              <div
                className="pricing_divider"
                aria-hidden="true"
              >
                <svg
                  width="8"
                  height="68"
                  viewBox="0 0 8 68"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <line
                    x1="4"
                    y1="0"
                    x2="4"
                    y2="68"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeDasharray="2 8"
                  />
                </svg>
              </div>

              <ul className="pricing_features">
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <span aria-hidden="true">Ô£ô</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href="#kontakt"
                className={`pricing_button ${
                  plan.featured ? "pricing_button--featured" : ""
                }`}
              >
                Po┼íaljite upit
              </a>
            </article>
            </Reveal>
          ))}
        </div>

        <p className="pricing_note">
          Kona─ìna cena zavisi od obima sadr┼¥aja, izabranih funkcionalnosti i
          roka izrade.
        </p>
      </div>
    </section>
  );
}

export default Pricing;
