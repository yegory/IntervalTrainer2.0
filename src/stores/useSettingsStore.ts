import { create } from 'zustand';
import type { SoundVariant } from '../types/sound';

interface SettingsState {
  isSoundEnabled: boolean;
  soundVariant: SoundVariant;
  toggleSound: () => void;
  setSoundVariant: (v: SoundVariant) => void;
}

export const useSettingsStore = create<SettingsState>((set) => ({
  isSoundEnabled: true,
  soundVariant: 'normal',
  toggleSound: () => set((s) => ({ isSoundEnabled: !s.isSoundEnabled })),
  setSoundVariant: (v) => set({ soundVariant: v }),
}));
