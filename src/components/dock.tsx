'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import {
  Briefcase,
  Folder,
  House,
  Layers,
  Mail,
  Moon,
  Sun,
} from 'lucide-react';
import { useTheme } from 'next-themes';
import { FloatingDock } from '@/components/ui/floating-dock';
import { track } from '@/lib/analytics';
import TRACK_EVENTS from '@/utils/constants/track.constant';

const emptySubscribe = () => () => {};

const NAV_ITEMS = [
  { href: '#inicio', label: 'Inicio', icon: House },
  { href: '#experiencia', label: 'Experiencia', icon: Briefcase },
  { href: '#capacidades', label: 'Capacidades', icon: Layers },
  { href: '#proyectos', label: 'Proyectos', icon: Folder },
  { href: '#contacto', label: 'Contacto', icon: Mail },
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
  const ThemeIcon = isDark ? Moon : Sun;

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
