import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { MascotState } from '../constants/states.constant';
import { TIPS_STORAGE_KEY } from '../constants/tips.constant';

type TipsStore = {
  seen: MascotState[];
  markSeen: (state: MascotState) => void;
};

/** Tips already shown in this session. */
export const useTipsStore = create<TipsStore>()(
  persist(
    (set) => ({
      seen: [],
      markSeen: (state) => {
        try {
          set(({ seen }) => ({ seen: [...new Set([...seen, state])] }));
        } catch {
          // Storage full: `persist` already updated the in-memory copy.
        }
      },
    }),
    {
      name: TIPS_STORAGE_KEY,
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);
