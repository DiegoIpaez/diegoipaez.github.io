import type { MascotState } from './states.constant';

export type Tip = { desktop: string; touch: string };

/** States without an entry show no tip. */
export const TIPS: Partial<Record<MascotState, Tip>> = {
  greeting: { desktop: 'Psst… probá Ctrl + K', touch: 'Psst… tocame' },
};

export const TIP_DELAY_MS = 3000;
export const TIPS_STORAGE_KEY = 'mascot-tips-seen';
