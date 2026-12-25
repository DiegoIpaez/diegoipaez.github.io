'use client';

import { useEffect, useState } from 'react';
import { useTerminalStore } from '@/stores/terminal.store';

type WindowModule = typeof import('./terminal-window');

/** Opens with Ctrl/Cmd + K or from the mascot. Nothing else loads until then. */
export default function Terminal() {
  const open = useTerminalStore((store) => store.open);
  const [loaded, setLoaded] = useState<WindowModule | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const isShortcut =
        (event.ctrlKey || event.metaKey) &&
        !event.shiftKey &&
        !event.altKey &&
        event.key.toLowerCase() === 'k';
      if (!isShortcut) return;
      event.preventDefault();
      if (event.repeat) return;
      const { open: isOpen, setOpen } = useTerminalStore.getState();
      setOpen(!isOpen);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (!open || loaded) return;
    // `next/dynamic` would send a failed download to the page's error screen.
    import('./terminal-window').then(setLoaded, () =>
      useTerminalStore.getState().setOpen(false)
    );
  }, [open, loaded]);

  return open && loaded ? <loaded.default /> : null;
}
