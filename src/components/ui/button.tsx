import { cn } from '@/lib/utils';
import type { ComponentProps } from 'react';

const VARIANTS = {
  primary:
    'bg-primary text-primary-foreground not-disabled:hover:bg-primary-hover not-disabled:active:bg-primary-active',
  secondary:
    'border bg-surface text-foreground not-disabled:hover:bg-surface-hover',
  ghost: 'text-foreground not-disabled:hover:bg-surface-hover',
} as const;

const SIZES = {
  default: 'min-h-11 px-5',
  icon: 'size-11 shrink-0',
} as const;

type ButtonStyle = {
  variant?: keyof typeof VARIANTS;
  size?: keyof typeof SIZES;
  className?: string;
};

/** For elements that must look like a button, such as `next/link`. */
export function buttonStyles({
  variant = 'primary',
  size = 'default',
  className,
}: ButtonStyle = {}) {
  return cn(
    'inline-flex cursor-pointer items-center justify-center gap-2 rounded-md font-heading text-base font-semibold',
    'transition-[background-color,scale] duration-(--duration-base) ease-standard',
    'not-disabled:active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50',
    VARIANTS[variant],
    SIZES[size],
    className
  );
}

/** Runs an action. To navigate, use `ButtonLink`. */
export function Button({
  variant,
  size,
  className,
  type = 'button',
  ...props
}: ButtonStyle & ComponentProps<'button'>) {
  return (
    <button
      type={type}
      className={buttonStyles({ variant, size, className })}
      {...props}
    />
  );
}

export function ButtonLink({
  variant,
  size,
  className,
  children,
  ...props
}: ButtonStyle & ComponentProps<'a'>) {
  return (
    <a className={buttonStyles({ variant, size, className })} {...props}>
      {children}
    </a>
  );
}
