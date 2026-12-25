import { cn } from '@/lib/utils';
import type { ComponentProps } from 'react';

type Props = ComponentProps<'span'> & { highlighted?: boolean };

/** Small uppercase text that accompanies a title: section numbers, categories, case IDs. */
export function Eyebrow({ highlighted = false, className, ...props }: Props) {
  return (
    <span
      className={cn(
        'font-body text-xs font-medium tracking-wider uppercase',
        highlighted ? 'text-primary-text' : 'text-foreground-muted',
        className
      )}
      {...props}
    />
  );
}
