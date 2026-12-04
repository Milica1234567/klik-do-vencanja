import { Link } from "react-router-dom";
import InvitationShowcase from "../components/InvitationShowcase/InvitationShowcase";
import "./Gallery.css";

function Gallery() {
  return (
    <section className="gallery" aria-labelledby="gallery-title">
      <div className="gallery__band">
        <div className="gallery__intro">
          <p className="folio-kicker">Kolekcija</p>
          <h2 id="gallery-title">
            Izdanja koja
            <em> dišu.</em>
          </h2>
          <p className="gallery__lede">
            Pomerite traku, zaustavite se na stilu koji vam odgovara, pa otvorite
            punu pozivnicu.
          </p>
        </div>
        <Link className="gallery__catalog" to="/katalog">
          Katalog →
        </Link>
      </div>

      <InvitationShowcase />
    </section>
  );
}

export default Gallery;
