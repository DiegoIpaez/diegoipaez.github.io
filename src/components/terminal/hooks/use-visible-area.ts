import { useEffect, type RefObject } from 'react';

/**
 * Exposes the area the on-screen keyboard leaves free as `--visible-top` and
 * `--visible-height`: `dvh` ignores the keyboard on iOS.
 */
export function useVisibleArea(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const viewport = window.visualViewport;
    if (!viewport) return;

    const update = () => {
      const { offsetTop, height } = viewport;
      ref.current?.style.setProperty('--visible-top', `${offsetTop}px`);
      ref.current?.style.setProperty('--visible-height', `${height}px`);
    };
    update();
    viewport.addEventListener('resize', update);
    viewport.addEventListener('scroll', update);

    return () => {
      viewport.removeEventListener('resize', update);
      viewport.removeEventListener('scroll', update);
    };
  }, [ref]);
}
