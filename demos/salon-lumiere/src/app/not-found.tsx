import Link from "next/link";

export default function NotFound() {
  return (
    <section className="shell about-head">
      <h1>Diese Seite gibt es nicht</h1>
      <p className="lead">Vielleicht suchen Sie die Preise oder möchten direkt einen Termin anfragen.</p>
      <nav className="actions" aria-label="Weitere Seiten">
        <Link prefetch={false} href="/leistungen" className="button">Preise ansehen</Link>
        <Link prefetch={false} href="/kontakt" className="link">Termin anfragen</Link>
        <Link prefetch={false} href="/" className="link">Zur Startseite</Link>
      </nav>
    </section>
  );
}
