import { useEffect, useState, type RefObject } from 'react';
import { SECTION_STATES, type MascotState } from '../constants/states.constant';
import { pickState } from '../utils/pick-state';

/**
 * Returns the state for the section crossing the middle of the screen, see
 * `SECTION_STATES`. `sentinelRef` marks the end of the page.
 */
export function useActiveState(
  sentinelRef: RefObject<HTMLElement | null>
): MascotState {
  const [centered, setCentered] = useState<MascotState | null>(null);
  const [atBottom, setAtBottom] = useState(false);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;

    const visible = new Set<Element>();
    const observerOptions = { rootMargin: '-45% 0px -45% 0px' };
    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(({ target, isIntersecting }) => {
        visible.delete(target);
        if (isIntersecting) visible.add(target);
      });
      const current = [...visible].at(-1);
      setCentered(current ? SECTION_STATES[current.id] : null);
    };

    const sectionObserver = new IntersectionObserver(
      handleIntersect,
      observerOptions
    );

    Object.keys(SECTION_STATES).forEach((id) => {
      const section = document.getElementById(id);
      if (section) sectionObserver.observe(section);
    });

    const bottomObserver = new IntersectionObserver((entries) => {
      const isIntersecting = entries.at(-1)?.isIntersecting ?? false;
      setAtBottom(isIntersecting && window.scrollY > 0);
    });
    if (sentinelRef.current) bottomObserver.observe(sentinelRef.current);

    return () => {
      sectionObserver.disconnect();
      bottomObserver.disconnect();
    };
  }, [sentinelRef]);

  return pickState(centered, atBottom);
}
