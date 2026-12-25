'use client';

import { useEffect } from 'react';
import { ErrorScreen } from '@/components/error-screen';
import { Button } from '@/components/ui/button';
import { Eyebrow } from '@/components/ui/eyebrow';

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
    <ErrorScreen
      heading={<Eyebrow>Error inesperado</Eyebrow>}
      title="Algo salió mal"
      description="Ocurrió un problema al cargar esta página. Puedes intentar de nuevo."
    >
      <Button onClick={() => retry()}>Intentar de nuevo</Button>
    </ErrorScreen>
  );
}
