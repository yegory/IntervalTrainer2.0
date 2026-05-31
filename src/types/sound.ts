export type SoundType = 'blip' | 'archive' | 'prepare' | 'round_incoming' | 'new_round';

export type SoundVariant = 'normal' | 'loud';

export interface SoundSource {
  normal: string;
  loud: string;
}

export type SoundMap = Record<SoundType, SoundSource>;
