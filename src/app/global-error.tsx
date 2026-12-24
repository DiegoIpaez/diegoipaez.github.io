'use client';

import { useEffect } from 'react';
import './globals.css';

export default function GlobalError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error('Error inesperado en el layout raíz.', error);
  }, [error]);

  return (
    <html lang="es-AR">
      <body>
        <main className="error-page">
          <div className="error-content">
            <p className="mono muted">Error inesperado</p>
            <h1>Algo salió mal</h1>
            <p>
              Ocurrió un problema al cargar el sitio. Puedes intentar de nuevo.
            </p>
            <div className="error-actions">
              <button
                className="button primary"
                type="button"
                onClick={() => retry()}
              >
                Intentar de nuevo
              </button>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
