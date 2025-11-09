import { create } from 'zustand';

export interface BearState {
  clinlic: any;
  login: boolean;
  setLogin: (v: boolean) => void;
  setClinlic: (v: BearState['clinlic']) => void;
}

export const useStore = create<BearState>((set) => ({
  login: true,
  clinlic: null,
  setLogin: (login) => set({ login }),
  setClinlic: (clinlic) => set({ clinlic }),
}));
