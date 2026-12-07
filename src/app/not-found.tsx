import Link from "next/link";

export default function NotFound() {
  return (
    <main className="error-page">
      <div className="error-content">
        <p className="error-code" aria-hidden="true">
          404
        </p>
        <h1>No encontramos esta página</h1>
        <p>La dirección puede haber cambiado o ya no estar disponible.</p>
        <div className="error-actions">
          <Link className="button primary" href="/">
            Volver al inicio
          </Link>
        </div>
      </div>
    </main>
  );
}
