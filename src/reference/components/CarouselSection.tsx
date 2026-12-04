import InvitationShowcase from "../../components/InvitationShowcase/InvitationShowcase";
import "./CarouselSection.css";

function CarouselSection() {
  return (
    <section className="dz" id="pozivnice">
      <div className="dz__head">
        <h2 className="r">
          Pogledajte <em>pozivnice.</em>
        </h2>
        <p className="r">
          Svaka je napravljena po meri para. Ovo su neke od njih.
        </p>
      </div>
      <InvitationShowcase className="dz__showcase" />
    </section>
  );
}

export default CarouselSection;
