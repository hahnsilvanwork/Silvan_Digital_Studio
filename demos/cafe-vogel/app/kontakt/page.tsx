import ReservationForm from "../components/ReservationForm";
import Hours from "../components/Hours";

export default function Kontakt() {
  return (
    <section className="wrap contact-grid" id="anfrage">
      <ReservationForm />
      <aside aria-label="Öffnungszeiten und Adresse">
        <Hours />
        <address><strong>Café &amp; Konditorei Vogel</strong><br />Beispielgasse 7<br />8001 Zürich</address>
      </aside>
    </section>
  );
}
