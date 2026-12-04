import "./WhySection.css";

const REASONS = [
  {
    n: "01",
    title: "Jedan link za sve goste",
    text: "Pozivnicu šaljete porukom, na Viberu, WhatsApp-u ili preko društvenih mreža. Isti link ide svima koje pozivate.",
  },
  {
    n: "02",
    title: "Potvrda dolaska jednim klikom",
    text: "Gosti odgovore odmah, a uz RSVP formu na jednom mestu vidite ko dolazi. Lakše se planiraju stolovi i meni.",
  },
  {
    n: "03",
    title: "Dizajn po vašoj meri",
    text: "Boje, tipografija i ton prilagođeni vašem venčanju, da pozivnica liči na vas, a ne na šablon.",
  },
  {
    n: "04",
    title: "Sve informacije na jednom mestu",
    text: "Program, lokacija, mapa i korisne informacije za goste. Manje poruka sa pitanjem gde je i u koliko sati.",
  },
  {
    n: "05",
    title: "Izmene bez ponovnog slanja",
    text: "Promenio se sat ili mesto? Sadržaj se ažurira, a gosti uvek vide tačne podatke preko istog linka.",
  },
];

function WhySection() {
  return (
    <section className="zs" id="zasto">
      <div className="zs__in">
        <div className="zs__h">
          <h2 className="r">
            Zašto <em>digitalna</em> pozivnica.
          </h2>
          <p className="r">
            Manje rada oko organizacije, više vremena za ono što je važno.
          </p>
        </div>
        <div>
          {REASONS.map((item) => (
            <div className="zr r" key={item.n}>
              <span className="zr__n">{item.n}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhySection;
