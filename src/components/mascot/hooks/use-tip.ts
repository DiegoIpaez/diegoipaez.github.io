import { useCallback, useEffect, useState } from 'react';
import type { MascotState } from '../constants/states.constant';
import { TIP_DELAY_MS } from '../constants/tips.constant';
import { useTipsStore } from '../stores/tips.store';
import { canShowTip, getTip } from '../utils/tips';

const TOUCH_QUERY = '(hover: none), (pointer: coarse)';

function isTyping(): boolean {
  const focused = document.activeElement;
  if (!(focused instanceof HTMLElement)) return false;
  return focused.matches('input, textarea') || focused.isContentEditable;
}

/**
 * Shows the state's tip after a delay, at most once per session. While
 * `paused`, the delay does not start.
 */
export function useTip(
  state: MascotState,
  paused: boolean
): {
  tip: string | null;
  close: () => void;
} {
  const [shown, setShown] = useState<{
    state: MascotState;
    tip: string;
  } | null>(null);
  const close = useCallback(() => setShown(null), []);

  useEffect(() => {
    if (paused) return;
    const showTip = () => {
      const tip = getTip(state, window.matchMedia(TOUCH_QUERY).matches);
      const { seen, markSeen } = useTipsStore.getState();
      if (!tip || !canShowTip(state, seen, isTyping())) return;
      markSeen(state);
      setShown({ state, tip });
    };
    const timer = setTimeout(showTip, TIP_DELAY_MS);

    return () => {
      clearTimeout(timer);
      setShown(null);
    };
  }, [state, paused]);

  return { tip: shown?.state === state ? shown.tip : null, close };
}
