import Link from "next/link";
import Bird from "./components/Bird";

export default function NotFound() {
  return (
    <section className="wrap page-head not-found">
      <Bird />
      <h1>Diese Seite ist ausgeflogen</h1>
      <p>Die Speisekarte und die Öffnungszeiten sind noch da.</p>
      <nav className="actions" aria-label="Weitere Seiten">
        <Link prefetch={false} href="/speisekarte" className="cafe-button">Speisekarte ansehen</Link>
        <Link prefetch={false} href="/" className="cafe-link">Zur Startseite</Link>
      </nav>
    </section>
  );
}
