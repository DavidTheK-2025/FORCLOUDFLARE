import { create } from 'zustand';

import { booleanFromLocalStorage } from '../utils/localStorage';

enum LocalEventKeys {
  Mirror = 'view-mirror',
  KeepAwake = 'keep-awake',
}

type ViewOptionsStore = {
  mirror: boolean;
  keepAwake: boolean;
  toggleMirror: (newValue?: boolean) => void;
  toggleKeepAwake: (newValue?: boolean) => void;
};

export const useViewOptionsStore = create<ViewOptionsStore>()((set) => ({
  mirror: booleanFromLocalStorage(LocalEventKeys.Mirror, false),
  keepAwake: booleanFromLocalStorage(LocalEventKeys.KeepAwake, false),
  toggleKeepAwake: (newValue?: boolean) =>
    set((state) => {
      const val = typeof newValue === 'undefined' ? !state.keepAwake : newValue;
      localStorage.setItem(LocalEventKeys.KeepAwake, String(val));
      return { ...state, keepAwake: val };
    }),
  toggleMirror: (newValue?: boolean) =>
    set((state) => {
      const val = typeof newValue === 'undefined' ? !state.mirror : newValue;
      localStorage.setItem(LocalEventKeys.Mirror, String(val));
      return { ...state, mirror: val };
    }),
}));
