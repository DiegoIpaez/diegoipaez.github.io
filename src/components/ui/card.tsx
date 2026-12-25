import { cn } from '@/lib/utils';
import type { ComponentProps } from 'react';

type Props = ComponentProps<'article'> & { featured?: boolean };

export function Card({ featured = false, className, ...props }: Props) {
  return (
    <article
      className={cn(
        'border bg-surface p-6 shadow-sm',
        featured ? 'rounded-xl' : 'rounded-lg',
        className
      )}
      {...props}
    />
  );
}
