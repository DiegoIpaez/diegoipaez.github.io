import type { FrameName } from '../constants/frames.constant';

/** Plays the frames once, the first one right away. Returns a cancel function. */
export function playSequence(
  frames: readonly FrameName[],
  ms: number,
  onFrame: (frame: FrameName) => void
): () => void {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const play = (index: number) => {
    onFrame(frames[index]);
    if (index + 1 < frames.length) timer = setTimeout(play, ms, index + 1);
  };
  if (frames.length > 0) play(0);
  return () => clearTimeout(timer);
}
