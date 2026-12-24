'use client';

import { cn } from '@/lib/utils';
import {
  AnimatePresence,
  MotionValue,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'motion/react';
import { useRef, useState } from 'react';

export type FloatingDockItem = {
  title: string;
  icon: React.ReactNode;
  href?: string;
  active?: boolean;
  onClick?: () => void;
};

export function FloatingDock({
  items,
  desktopClassName,
  mobileClassName,
  actionItems = [],
  ariaLabel = 'Navigation',
}: {
  items: FloatingDockItem[];
  desktopClassName?: string;
  mobileClassName?: string;
  actionItems?: FloatingDockItem[];
  ariaLabel?: string;
}) {
  return (
    <>
      <FloatingDockDesktop
        items={items}
        actionItems={actionItems}
        className={desktopClassName}
        ariaLabel={ariaLabel}
      />
      <FloatingDockMobile
        items={items}
        actionItems={actionItems}
        className={mobileClassName}
        ariaLabel={ariaLabel}
      />
    </>
  );
}

function FloatingDockMobile({
  items,
  actionItems,
  className,
  ariaLabel,
}: {
  items: FloatingDockItem[];
  actionItems: FloatingDockItem[];
  className?: string;
  ariaLabel: string;
}) {
  return (
    <nav
      aria-label={ariaLabel}
      className={cn(
        'fixed inset-x-0 bottom-[calc(10px+env(safe-area-inset-bottom,0px))] z-[60] mx-auto flex w-[calc(100%-20px)] max-w-[430px] items-center gap-1 rounded-2xl border border-[var(--line)] bg-[var(--dock-bg)] px-2 py-2 shadow-[inset_0_1px_0_var(--dock-highlight),var(--dock-shadow)] backdrop-blur-[18px] backdrop-saturate-[1.4] md:hidden',
        className
      )}
    >
      {items.map((item) => (
        <DockItemMobile key={item.href ?? item.title} item={item} />
      ))}
      {actionItems.length > 0 ? (
        <>
          <span
            aria-hidden="true"
            className="mx-0.5 h-7 w-px shrink-0 bg-[var(--line)]"
          />
          {actionItems.map((item) => (
            <DockItemMobile key={item.href ?? item.title} item={item} />
          ))}
        </>
      ) : null}
    </nav>
  );
}

function DockItemMobile({ item }: { item: FloatingDockItem }) {
  const className = cn(
    'flex min-h-11 min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-xl px-1 py-1.5 text-[var(--muted)] transition-colors',
    'hover:bg-[var(--hover-bg)] hover:text-[var(--ink)]',
    item.active && 'bg-[var(--accent-soft)] text-[var(--accent)]'
  );
  const content = (
    <>
      <span
        className="flex h-5 w-5 items-center justify-center [&>svg]:h-5 [&>svg]:w-5"
        aria-hidden="true"
      >
        {item.icon}
      </span>
      <span className="sr-only">{item.title}</span>
    </>
  );

  if (item.href) {
    return (
      <a
        href={item.href}
        aria-label={item.title}
        title={item.title}
        aria-current={item.active ? 'location' : undefined}
        onClick={item.onClick}
        className={className}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      aria-label={item.title}
      title={item.title}
      aria-pressed={item.active}
      onClick={item.onClick}
      className={className}
    >
      {content}
    </button>
  );
}

function FloatingDockDesktop({
  items,
  actionItems,
  className,
  ariaLabel,
}: {
  items: FloatingDockItem[];
  actionItems: FloatingDockItem[];
  className?: string;
  ariaLabel: string;
}) {
  const mouseX = useMotionValue(Infinity);

  return (
    <motion.nav
      aria-label={ariaLabel}
      onMouseMove={(event) => mouseX.set(event.pageX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className={cn(
        'fixed bottom-[calc(14px+env(safe-area-inset-bottom,0px))] left-1/2 z-[60] hidden h-16 -translate-x-1/2 items-end gap-3 rounded-2xl border border-[var(--line)] bg-[var(--dock-bg)] px-3 pb-2.5 shadow-[inset_0_1px_0_var(--dock-highlight),var(--dock-shadow)] backdrop-blur-[18px] backdrop-saturate-[1.4] md:flex',
        className
      )}
    >
      {items.map((item) => (
        <IconContainer
          mouseX={mouseX}
          key={item.href ?? item.title}
          {...item}
        />
      ))}
      {actionItems.length > 0 ? (
        <>
          <span
            aria-hidden="true"
            className="mb-2 h-7 w-px shrink-0 self-center bg-[var(--line)]"
          />
          {actionItems.map((item) => (
            <IconContainer
              mouseX={mouseX}
              key={item.href ?? item.title}
              {...item}
            />
          ))}
        </>
      ) : null}
    </motion.nav>
  );
}

function IconContainer({
  mouseX,
  title,
  icon,
  href,
  active,
  onClick,
}: {
  mouseX: MotionValue<number>;
  title: string;
  icon: React.ReactNode;
  href?: string;
  active?: boolean;
  onClick?: () => void;
}) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const [hovered, setHovered] = useState(false);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthTransform = useTransform(distance, [-150, 0, 150], [44, 72, 44]);
  const heightTransform = useTransform(distance, [-150, 0, 150], [44, 72, 44]);
  const widthTransformIcon = useTransform(
    distance,
    [-150, 0, 150],
    [20, 34, 20]
  );
  const heightTransformIcon = useTransform(
    distance,
    [-150, 0, 150],
    [20, 34, 20]
  );

  const width = useSpring(widthTransform, {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  });
  const height = useSpring(heightTransform, {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  });
  const widthIcon = useSpring(widthTransformIcon, {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  });
  const heightIcon = useSpring(heightTransformIcon, {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  });

  const sharedProps = {
    ref,
    'aria-label': title,
    title,
    onClick,
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
    onFocus: () => setHovered(true),
    onBlur: () => setHovered(false),
    className: 'focus-visible:outline-offset-4',
  } as const;

  const inner = (
    <motion.div
      style={{ width, height }}
      className={cn(
        'relative flex aspect-square items-center justify-center rounded-full border border-transparent transition-colors',
        active
          ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[rgba(var(--accent-rgb),0.18)]'
          : 'bg-[var(--surface-soft)] text-[var(--muted)] hover:bg-[var(--hover-bg)] hover:text-[var(--ink)] hover:border-[var(--line)]'
      )}
    >
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 10, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 2, x: '-50%' }}
            className="absolute -top-9 left-1/2 w-fit whitespace-pre rounded-md border border-[var(--line)] bg-[var(--surface)] px-2 py-0.5 text-[10px] font-medium tracking-[0.02em] text-[var(--ink)] shadow-sm"
          >
            {title}
          </motion.div>
        )}
      </AnimatePresence>
      <motion.div
        style={{ width: widthIcon, height: heightIcon }}
        className="flex items-center justify-center [&>svg]:h-full [&>svg]:w-full"
        aria-hidden="true"
      >
        {icon}
      </motion.div>
    </motion.div>
  );

  if (href) {
    return (
      <a
        href={href}
        aria-current={active ? 'location' : undefined}
        {...sharedProps}
      >
        {inner}
      </a>
    );
  }

  return (
    <button type="button" aria-pressed={active} {...sharedProps}>
      {inner}
    </button>
  );
}
