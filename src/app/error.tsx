'use client';

import { useEffect } from 'react';

export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error('Error inesperado en la aplicación.', error);
  }, [error]);

  return (
    <main className="error-page">
      <div className="error-content">
        <p className="mono muted">Error inesperado</p>
        <h1>Algo salió mal</h1>
        <p>
          Ocurrió un problema al cargar esta página. Puedes intentar de nuevo.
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
  );
}
