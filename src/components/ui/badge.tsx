import { cn } from '@/lib/utils';

export function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full bg-surface-hover px-2.5 py-1.25 text-xs font-medium text-foreground-secondary">
      {children}
    </span>
  );
}

type BadgeListProps = { items: readonly string[]; className?: string };

export function BadgeList({ items, className }: BadgeListProps) {
  return (
    <div className={cn('flex flex-wrap gap-2', className)}>
      {items.map((item) => (
        <Badge key={item}>{item}</Badge>
      ))}
    </div>
  );
}
