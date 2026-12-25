import { cn } from '@/lib/utils';
import type { ComponentProps } from 'react';

/** Standalone link. Inside a paragraph it must be underlined. */
export function TextLink({
  className,
  children,
  ...props
}: ComponentProps<'a'>) {
  return (
    <a
      className={cn(
        'inline-flex min-h-11 items-center gap-1 text-sm font-medium text-primary-text underline-offset-4 hover:underline',
        className
      )}
      {...props}
    >
      {children}
    </a>
  );
}
