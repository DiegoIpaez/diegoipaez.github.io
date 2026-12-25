import { create } from 'zustand';

type TerminalStore = {
  open: boolean;
  setOpen: (open: boolean) => void;
};

/** Shared by the terminal and whatever opens it or reacts to it. */
export const useTerminalStore = create<TerminalStore>()((set) => ({
  open: false,
  setOpen: (open) => set({ open }),
}));
