import Link from 'next/link';
import { ErrorScreen } from '@/components/error-screen';
import { buttonStyles } from '@/components/ui/button';

export default function NotFound() {
  return (
    <ErrorScreen
      heading={
        <p
          aria-hidden="true"
          className="font-heading text-6xl font-bold text-primary-text"
        >
          404
        </p>
      }
      title="No encontramos esta página"
      description="La dirección puede haber cambiado o ya no estar disponible."
    >
      <Link className={buttonStyles()} href="/">
        Volver al inicio
      </Link>
    </ErrorScreen>
  );
}
