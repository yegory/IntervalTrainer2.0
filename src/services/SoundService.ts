import { Audio } from 'expo-av';
import type { SoundType, SoundMap, SoundVariant } from '../types/sound';

export class SoundService {
  private loaded: Map<SoundType, Audio.Sound> = new Map();
  private variant: SoundVariant = 'normal';

  constructor(private soundMap: SoundMap) {}

  setVariant(v: SoundVariant): void {
    this.variant = v;
  }

  getVariant(): SoundVariant {
    return this.variant;
  }

  async preloadAll(): Promise<void> {
    await Audio.setAudioModeAsync({
      allowsRecordingIOS: false,
      playsInSilentModeIOS: true,
      staysActiveInBackground: true,
    });

    const types: SoundType[] = ['blip', 'archive', 'prepare', 'round_incoming', 'new_round'];
    for (const type of types) {
      await this.loadSound(type);
    }

    // Pre-warm the prepare sound by loading and immediately stopping it
    await this.play('prepare');
    const s = this.loaded.get('prepare');
    if (s) {
      await s.stopAsync();
      await s.setPositionAsync(0);
    }
  }

  async play(type: SoundType): Promise<void> {
    const sound = this.loaded.get(type);
    if (!sound) return;
    try {
      await sound.replayAsync();
    } catch {
      // if sound fails, the app should not crash
    }
  }

  async stop(type: SoundType): Promise<void> {
    const sound = this.loaded.get(type);
    if (!sound) return;
    try {
      await sound.stopAsync();
      await sound.setPositionAsync(0);
    } catch {
      // silently ignore
    }
  }

  async unloadAll(): Promise<void> {
    for (const sound of this.loaded.values()) {
      await sound.unloadAsync();
    }
    this.loaded.clear();
  }

  private async loadSound(type: SoundType): Promise<void> {
    const source = this.soundMap[type][this.variant];
    const { sound } = await Audio.Sound.createAsync(source, {
      shouldPlay: false,
      volume: 1.0,
    });
    this.loaded.set(type, sound);
  }
}
