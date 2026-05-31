export type TimerPhase =
  | 'idle'
  | 'countdown'
  | 'running'
  | 'paused'
  | 'finished';

export type SoundTrigger =
  | 'last_3s'
  | 'last_2s'
  | 'last_1s'
  | 'ten_second_warning'
  | 'new_round'
  | 'start_finish';

export interface TimerConfig {
  numberOfSets: number;
  secondsPerSet: number;
}

export interface TimerRuntimeState {
  currentSet: number;
  timeLeft: number;
  phase: TimerPhase;
  countdownRemaining: number;
}

export interface TimerStore extends TimerConfig, TimerRuntimeState {
  setConfig: (sets: number, hours: number, minutes: number, seconds: number) => void;
  startCountdown: () => void;
  tickCountdown: () => void;
  startRunning: () => void;
  pause: () => void;
  resume: () => void;
  finish: () => void;
  reset: () => void;
  restart: () => void;
  tick: () => void;
  advanceToNextSet: () => void;
  applyBackgroundAdjustment: (timeLeft: number, currentSet: number) => void;
  setCountdownRemaining: (n: number) => void;
}
