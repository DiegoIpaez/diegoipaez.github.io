'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { useTheme } from 'next-themes';
import { FloatingDock } from '@/components/ui/floating-dock';
import { track } from '@/lib/analytics';
import TRACK_EVENTS from '@/utils/constants/track.constant';

const emptySubscribe = () => () => {};

const NAV_ITEMS = [
  { href: '#inicio', label: 'Inicio', icon: HomeIcon },
  { href: '#experiencia', label: 'Experiencia', icon: BriefcaseIcon },
  { href: '#capacidades', label: 'Capacidades', icon: LayersIcon },
  { href: '#proyectos', label: 'Proyectos', icon: FolderIcon },
  { href: '#contacto', label: 'Contacto', icon: MailIcon },
];

const SECTION_IDS = [...NAV_ITEMS.map((item) => item.href.slice(1)), 'enfoque'];

export default function Dock() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          const inNav = NAV_ITEMS.some((item) => item.href === `#${id}`);
          setActiveId(inNav ? id : null);
        });
      },
      { rootMargin: '-45% 0px -45% 0px' }
    );
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const isDark = !mounted || resolvedTheme !== 'light';
  const themeLabel = isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro';
  const ThemeIcon = isDark ? MoonIcon : SunIcon;

  return (
    <FloatingDock
      ariaLabel="Navegación principal"
      items={NAV_ITEMS.map(({ href, label, icon: Icon }) => {
        const id = href.slice(1);
        return {
          title: label,
          href,
          icon: <Icon aria-hidden="true" />,
          active: activeId === id,
          onClick: () => {
            setActiveId(id);
            track(TRACK_EVENTS.NAVIGATION_CLICK, {
              section_id: id,
              cta_location: 'dock',
            });
          },
        };
      })}
      actionItems={[
        {
          title: themeLabel,
          icon: <ThemeIcon aria-hidden="true" />,
          onClick: () => {
            const theme = isDark ? 'light' : 'dark';
            setTheme(theme);
            track(TRACK_EVENTS.THEME_CHANGE, { theme });
          },
        },
      ]}
    />
  );
}

type IconProps = React.SVGProps<SVGSVGElement>;

function IconBase({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {children}
    </svg>
  );
}

function HomeIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M3.5 10.5 12 3.5l8.5 7" />
      <path d="M5.5 9.5v10.5h13V9.5" />
    </IconBase>
  );
}

function BriefcaseIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="3" y="7.5" width="18" height="12.5" rx="2" />
      <path d="M8.5 7.5V6a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v1.5" />
      <path d="M3 12.5h18" />
    </IconBase>
  );
}

function LayersIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="m12 3 8.5 4.5L12 12 3.5 7.5Z" />
      <path d="m3.5 12 8.5 4.5 8.5-4.5" />
      <path d="m3.5 16.5 8.5 4.5 8.5-4.5" />
    </IconBase>
  );
}

function FolderIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M3.5 6.5a2 2 0 0 1 2-2h3.6l2.2 2.5h7.2a2 2 0 0 1 2 2v8.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2Z" />
    </IconBase>
  );
}

function MailIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="3" y="5.5" width="18" height="13" rx="2" />
      <path d="m3.8 7 8.2 6 8.2-6" />
    </IconBase>
  );
}

function SunIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="3.5" />
      <path d="M12 2.5v2.2M12 19.3v2.2M4.2 4.2l1.6 1.6M18.2 18.2l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.2 19.8l1.6-1.6M18.2 5.8l1.6-1.6" />
    </IconBase>
  );
}

function MoonIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M14.5 3.5a7.5 7.5 0 1 0 6 10.3 6.2 6.2 0 0 1-6-10.3Z" />
    </IconBase>
  );
}
