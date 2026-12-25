import { MAX_HISTORY } from '../constants/terminal.constant';

export function addToHistory(
  history: readonly string[],
  source: string
): string[] {
  if (history.at(-1) === source) return [...history];
  return [...history, source].slice(-MAX_HISTORY);
}

/** Position after moving `step`. `length` is the new, still empty line. */
export function moveInHistory(
  position: number,
  step: -1 | 1,
  length: number
): number {
  return Math.min(Math.max(position + step, 0), length);
}
