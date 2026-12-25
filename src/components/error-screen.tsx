import type { ReactNode } from 'react';

type Props = {
  heading: ReactNode;
  title: string;
  description: string;
  children: ReactNode;
};

export function ErrorScreen({ heading, title, description, children }: Props) {
  return (
    <main className="container-page grid min-h-svh place-items-center py-12">
      <div className="w-full max-w-xl">
        {heading}
        <h1 className="mt-4 text-4xl font-bold">{title}</h1>
        <p className="mt-4 text-foreground-secondary">{description}</p>
        <div className="mt-8">{children}</div>
      </div>
    </main>
  );
}
