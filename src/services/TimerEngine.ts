import type { SoundTrigger, TimerConfig, TimerRuntimeState } from '../types/timer';

export function getProgressPercent(timeLeft: number, secondsPerSet: number): number {
  if (secondsPerSet <= 0) return 0;
  return ((secondsPerSet - timeLeft) / secondsPerSet) * 100;
}

export function getSoundTrigger(timeLeft: number): SoundTrigger | null {
  if (timeLeft === 10) return 'ten_second_warning';
  if (timeLeft === 3) return 'last_3s';
  if (timeLeft === 2) return 'last_2s';
  if (timeLeft === 1) return 'last_1s';
  return null;
}

export function calculateTotalDuration(sets: number, secondsPerSet: number): number {
  return sets * secondsPerSet;
}

export function adjustForBackground(
  elapsedMs: number,
  config: TimerConfig,
  prevState: TimerRuntimeState,
): { timeLeft: number; currentSet: number } {
  let remainingSec = Math.floor(elapsedMs / 1000);
  let set = prevState.currentSet;
  let timeLeft = prevState.timeLeft;

  while (remainingSec > 0 && set <= config.numberOfSets) {
    if (remainingSec >= timeLeft) {
      remainingSec -= timeLeft;
      set += 1;
      timeLeft = config.secondsPerSet;
    } else {
      timeLeft -= remainingSec;
      remainingSec = 0;
    }
  }

  if (set > config.numberOfSets) {
    return { timeLeft: 0, currentSet: config.numberOfSets };
  }

  return { timeLeft, currentSet: set };
}
