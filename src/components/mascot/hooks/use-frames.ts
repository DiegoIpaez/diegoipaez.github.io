import { useEffect, useState } from 'react';
import { useMediaQuery } from '@/hooks/use-media-query';
import type { FrameName } from '../constants/frames.constant';
import {
  FRAME_MS,
  SEQUENCES,
  type MascotState,
} from '../constants/states.constant';
import { playSequence } from '../utils/play-sequence';

/** Plays the state's sequence once. With reduced motion, only its last frame. */
export function useFrames(state: MascotState): FrameName {
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const [played, setPlayed] = useState({ state, frame: SEQUENCES[state][0] });

  useEffect(() => {
    if (reducedMotion) return;
    return playSequence(SEQUENCES[state], FRAME_MS, (frame) =>
      setPlayed({ state, frame })
    );
  }, [state, reducedMotion]);

  if (reducedMotion) return SEQUENCES[state].at(-1)!;
  return played.state === state ? played.frame : SEQUENCES[state][0];
}
