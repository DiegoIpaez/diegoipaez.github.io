import type { MascotState } from '../constants/states.constant';

/** The bottom of the page always counts as contact, even if that section is too short. */
export function pickState(
  centered: MascotState | null,
  atBottom: boolean
): MascotState {
  if (atBottom) return 'farewell';
  return centered ?? 'idle';
}
