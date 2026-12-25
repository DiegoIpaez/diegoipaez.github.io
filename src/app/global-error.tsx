'use client';

import { useEffect } from 'react';
import { ErrorScreen } from '@/components/error-screen';
import ThemeProvider from '@/components/providers/theme-provider';
import { Button } from '@/components/ui/button';
import { Eyebrow } from '@/components/ui/eyebrow';
import { FONT_VARIABLES } from './fonts';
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
    <html
      lang="es-AR"
      suppressHydrationWarning
      className={`${FONT_VARIABLES} h-full antialiased`}
    >
      <body>
        <ThemeProvider>
          <ErrorScreen
            heading={<Eyebrow>Error inesperado</Eyebrow>}
            title="Algo salió mal"
            description="Ocurrió un problema al cargar el sitio. Puedes intentar de nuevo."
          >
            <Button onClick={() => retry()}>Intentar de nuevo</Button>
          </ErrorScreen>
        </ThemeProvider>
      </body>
    </html>
  );
}
