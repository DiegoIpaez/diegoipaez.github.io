import type { ReactNode } from 'react';
import { Eyebrow } from './eyebrow';

type SectionProps = { id: string; children: ReactNode };

export function Section({ id, children }: SectionProps) {
  return (
    <section id={id} className="section-space border-t border-border-subtle">
      {children}
    </section>
  );
}

type SectionHeaderProps = {
  label: string;
  title: ReactNode;
  highlight: string;
  description: string;
};

export function SectionHeader({
  label,
  title,
  highlight,
  description,
}: SectionHeaderProps) {
  return (
    <div className="mb-8 grid gap-4 md:mb-12 lg:grid-cols-[3fr_2fr] lg:items-end lg:gap-12">
      <div className="reveal">
        <Eyebrow highlighted className="mb-4 block">
          {label}
        </Eyebrow>
        <h2 className="text-3xl font-semibold">
          {title} <span className="text-primary-text">{highlight}</span>
        </h2>
      </div>
      <p className="reveal text-foreground-secondary">{description}</p>
    </div>
  );
}
