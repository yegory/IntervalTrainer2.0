import { useEffect, useCallback } from 'react';
import { useServices } from '../providers/ServiceProviders';
import { useSettingsStore } from '../stores/useSettingsStore';
import type { SoundType } from '../types/sound';

export function useSound() {
  const { sound } = useServices();
  const isEnabled = useSettingsStore((s) => s.isSoundEnabled);
  const variant = useSettingsStore((s) => s.soundVariant);

  useEffect(() => {
    sound.setVariant(variant);
  }, [sound, variant]);

  const play = useCallback((type: SoundType) => {
    if (isEnabled) {
      sound.play(type);
    }
  }, [sound, isEnabled]);

  const preloadAllFn = useCallback(() => sound.preloadAll(), [sound]);

  const stop = useCallback((type: SoundType) => {
    sound.stop(type);
  }, [sound]);

  return { play, stop, preloadAll: preloadAllFn, sound };
}
