'use client';

import { cn } from '@/lib/utils';
import {
  AnimatePresence,
  MotionConfig,
  MotionValue,
  motion,
  useMotionValue,
  useReducedMotion,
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
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: 0.15, ease: [0.2, 0, 0, 1] }}
    >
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
    </MotionConfig>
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
        'fixed inset-x-0 bottom-[calc(10px+env(safe-area-inset-bottom,0px))] z-(--z-header) mx-auto flex w-[calc(100%-20px)] max-w-[430px] items-center gap-1 rounded-xl border bg-surface-elevated p-2 shadow-lg md:hidden',
        className
      )}
    >
      {items.map((item) => (
        <DockItemMobile key={item.href ?? item.title} item={item} />
      ))}
      {actionItems.length > 0 ? (
        <>
          <span aria-hidden="true" className="h-6 w-px shrink-0 bg-border" />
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
    'flex min-h-11 min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-md px-1 text-foreground-secondary transition-colors duration-(--duration-base)',
    'hover:bg-surface-hover hover:text-foreground',
    item.active && 'bg-surface-hover text-primary-text hover:text-primary-text'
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
  const reducedMotion = useReducedMotion();

  return (
    <motion.nav
      aria-label={ariaLabel}
      onMouseMove={(event) => {
        if (!reducedMotion) mouseX.set(event.pageX);
      }}
      onMouseLeave={() => mouseX.set(Infinity)}
      className={cn(
        'fixed bottom-[calc(14px+env(safe-area-inset-bottom,0px))] left-1/2 z-(--z-header) hidden h-16 -translate-x-1/2 items-end gap-3 rounded-xl border bg-surface-elevated px-3 pb-2 shadow-lg md:flex',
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
            className="mb-3 h-5 w-px shrink-0 bg-border"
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

  const widthTransform = useTransform(distance, [-150, 0, 150], [44, 56, 44]);
  const heightTransform = useTransform(distance, [-150, 0, 150], [44, 56, 44]);
  const widthTransformIcon = useTransform(
    distance,
    [-150, 0, 150],
    [20, 24, 20]
  );
  const heightTransformIcon = useTransform(
    distance,
    [-150, 0, 150],
    [20, 24, 20]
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
    className: 'cursor-pointer rounded-full',
  } as const;

  const inner = (
    <motion.div
      style={{ width, height }}
      className={cn(
        'relative flex aspect-square items-center justify-center rounded-full transition-colors duration-(--duration-base)',
        active
          ? 'bg-surface-hover text-primary-text'
          : 'text-foreground-secondary hover:bg-surface-hover hover:text-foreground'
      )}
    >
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 10, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 2, x: '-50%' }}
            className="absolute -top-9 left-1/2 w-fit whitespace-pre rounded-sm border bg-surface-elevated px-2 py-1 text-xs font-medium text-foreground shadow-sm"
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
