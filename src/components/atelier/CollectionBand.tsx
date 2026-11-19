import InvitationShowcase from "../InvitationShowcase/InvitationShowcase";
import "./CollectionBand.css";

function CollectionBand() {
  return (
    <section className="collection-band" aria-labelledby="collection-title">
      <div className="collection-band__intro">
        <div className="collection-band__intro-inner">
          <p className="af-eyebrow">Kolekcija</p>
          <h2 id="collection-title">
            Izaberite stil
            <em> pozivnice.</em>
          </h2>
          <p className="af-lead">
            Pomerite traku ili otvorite primer. Svaki dizajn možete pogledati u
            punoj verziji i prilagoditi svom događaju.
          </p>
        </div>
      </div>
      <InvitationShowcase />
    </section>
  );
}

export default CollectionBand;
