import type { SoundType, SoundMap } from '../types/sound';

export const SOUND_MAP: SoundMap = {
  blip: {
    normal: require('../../assets/sounds/blip_normal.mp3'),
    loud: require('../../assets/sounds/blip_loud.mp3'),
  },
  archive: {
    normal: require('../../assets/sounds/archive_normal.mp3'),
    loud: require('../../assets/sounds/archive_loud.mp3'),
  },
  prepare: {
    normal: require('../../assets/sounds/prepare_beeps_pan.mp3'),
    loud: require('../../assets/sounds/prepare_beeps_pan_trim.mp3'),
  },
  round_incoming: {
    normal: require('../../assets/sounds/round_incoming_normal.mp3'),
    loud: require('../../assets/sounds/round_incoming_loud.mp3'),
  },
  new_round: {
    normal: require('../../assets/sounds/xylophone_normal.mp3'),
    loud: require('../../assets/sounds/xylophone_loud.mp3'),
  },
};
