import type { MascotState } from '../constants/states.constant';
import { TIPS } from '../constants/tips.constant';

export function getTip(state: MascotState, touch: boolean): string | null {
  return TIPS[state]?.[touch ? 'touch' : 'desktop'] ?? null;
}

export function canShowTip(
  state: MascotState,
  seen: readonly MascotState[],
  typing: boolean
): boolean {
  return !typing && !seen.includes(state);
}
