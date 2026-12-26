import { useEffect, type RefObject } from 'react';
import startFluidCursor from './fluid-cursor-engine';

export default function useFluidCursor(
  canvasRef: RefObject<HTMLCanvasElement | null>
) {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarsePointer = window.matchMedia('(pointer: coarse)');
    const finePointer = window.matchMedia('(pointer: fine)');
    const touchFirst =
      coarsePointer.matches ||
      (navigator.maxTouchPoints > 0 && !finePointer.matches);

    if (reducedMotion.matches || touchFirst) return;

    let stopFluidCursor: (() => void) | undefined;
    try {
      stopFluidCursor = startFluidCursor(canvas);
    } catch {
      return;
    }

    const handleMotionPreferenceChange = (event: MediaQueryListEvent) => {
      if (event.matches) stopFluidCursor?.();
    };

    reducedMotion.addEventListener('change', handleMotionPreferenceChange);
    return () => {
      reducedMotion.removeEventListener('change', handleMotionPreferenceChange);
      stopFluidCursor?.();
    };
  }, [canvasRef]);
}
