import { useEffect, useState } from 'react';

/**
 * Whether the element marked `data-mascot-avoid` is in the lower part of the
 * screen, where the mascot would cover it on mobile. Starts `true` so the
 * mascot never flashes over it while the page loads.
 */
export function useOverActions(): boolean {
  const [over, setOver] = useState(true);

  useEffect(() => {
    const target = document.querySelector('[data-mascot-avoid]');
    if (!target || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => setOver(entries.at(-1)?.isIntersecting ?? false),
      { rootMargin: '-60% 0px 0px 0px' }
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return over;
}
