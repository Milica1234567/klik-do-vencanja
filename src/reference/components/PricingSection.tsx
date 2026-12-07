import type { CSSProperties } from "react";
import "./PricingSection.css";

const PACKAGES = [
  {
    name: "ESSENTIAL",
    price: "Od 50 €",
    desc: "Za jednostavnu i elegantnu digitalnu pozivnicu",
    bg: "#FFFAF2",
    featured: false,
    href: "mailto:dovencanjaklik@gmail.com?subject=Upit%20-%20paket%20Essential",
    items: [
      "Personalizovane boje i tipografija",
      "Informacije o događaju",
      "Mapa lokacije",
      "Prilagođeno mobilnim uređajima",
      "Link za jednostavno deljenje",
      "Do dve izmene sadržaja",
    ],
  },
  {
    name: "SIGNATURE",
    price: "Od 100 €",
    desc: "Za potpuno i interaktivno iskustvo za goste",
    bg: "#818263",
    featured: true,
    badge: "Najčešći izbor",
    href: "mailto:dovencanjaklik@gmail.com?subject=Upit%20-%20paket%20Signature",
    items: [
      "Sve iz Essential paketa",
      "Interaktivna RSVP forma",
      "Potvrda dolaska u jednom kliku",
      "Odbrojavanje do događaja",
      "Galerija fotografija",
      "Suptilne animacije",
      "Odgovori gostiju sačuvani u tabeli",
      "Podrška do dana događaja",
    ],
  },
  {
    name: "EXCLUSIVE",
    price: "Od 180 €",
    desc: "Za potpuno unikatan dizajn i dodatne funkcionalnosti",
    bg: "#EFD7CF",
    featured: false,
    href: "mailto:dovencanjaklik@gmail.com?subject=Upit%20-%20paket%20Exclusive",
    items: [
      "Sve iz Signature paketa",
      "Dizajn kreiran potpuno od nule",
      "Program i vremenska linija događaja",
      "Dress code i korisne informacije",
      "Sekcija za smeštaj i preporuke",
      "Višejezična verzija",
      "Personalizovani domen",
      "Prioritetna izrada",
    ],
  },
  {
    name: "PO MERI",
    price: "Po dogovoru",
    desc: "Za specifične ideje koje ne pripadaju standardnom paketu",
    bg: "#DCD4C1",
    featured: false,
    href: "mailto:dovencanjaklik@gmail.com?subject=Upit%20-%20paket%20po%20meri",
    items: [
      "Više događaja ili lokacija",
      "Napredne RSVP opcije",
      "Video i posebne galerije",
      "Custom animacije",
      "Dodatne stranice",
      "Posebne funkcionalnosti po dogovoru",
    ],
  },
];

function PricingSection() {
  return (
    <section className="cn" id="cenovnik">
      <div className="cn__in">
        <div className="cn__h">
          <h2 className="r">
            Izaberite <em>paket.</em>
          </h2>
          <p className="r">
            Četiri paketa, od jednostavne do potpuno unikatne pozivnice.
          </p>
        </div>
        <div className="cn__g">
          {PACKAGES.map((pkg) => (
            <article
              key={pkg.name}
              className={`pk r${pkg.featured ? " pk--hi" : ""}`}
              style={{ "--pb": pkg.bg } as CSSProperties}
            >
              {pkg.badge ? <span className="pk__b">{pkg.badge}</span> : null}
              <small>{pkg.name}</small>
              <h3>{pkg.price}</h3>
              <p>{pkg.desc}</p>
              <ul>
                {pkg.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <a className="pk__btn" href={pkg.href}>
                Pošaljite upit
              </a>
            </article>
          ))}
        </div>
        <p className="cn__note">
          Konačna cena zavisi od obima sadržaja, izabranih funkcionalnosti i roka
          izrade.
        </p>
      </div>
    </section>
  );
}

export default PricingSection;
