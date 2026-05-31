import { create } from 'zustand';
import type { TimerPhase } from '../types/timer';
import { hmsToSeconds } from '../utils/timeFormatting';
import { COUNTDOWN_SECONDS, DEFAULT_SETS, DEFAULT_HOURS, DEFAULT_MINUTES, DEFAULT_SECONDS } from '../constants/config';

interface TimerState {
  // Config
  numberOfSets: number;
  secondsPerSet: number;
  hours: number;
  minutes: number;
  seconds: number;

  // Runtime
  currentSet: number;
  timeLeft: number;
  phase: TimerPhase;
  countdownRemaining: number;
  stopwatchElapsedMs: number;
  stopwatchRunning: boolean;

  // Actions — config
  setConfig: (sets: number, hours: number, minutes: number, seconds: number) => void;

  // Actions — phase transitions
  startCountdown: () => void;
  tickCountdown: () => void;
  startRunning: () => void;
  pause: () => void;
  resume: () => void;
  finish: () => void;
  reset: () => void;
  restart: () => void;

  // Actions — per-tick
  tick: () => void;
  tickStopwatch: () => void;
  advanceToNextSet: () => void;

  // Actions — background recovery
  applyBackgroundAdjustment: (timeLeft: number, currentSet: number) => void;

  // Actions — stopwatch
  toggleStopwatch: () => void;
}

export const useTimerStore = create<TimerState>((set) => ({
  numberOfSets: DEFAULT_SETS,
  secondsPerSet: hmsToSeconds(DEFAULT_HOURS, DEFAULT_MINUTES, DEFAULT_SECONDS),
  hours: DEFAULT_HOURS,
  minutes: DEFAULT_MINUTES,
  seconds: DEFAULT_SECONDS,
  currentSet: 1,
  timeLeft: 0,
  phase: 'idle',
  countdownRemaining: COUNTDOWN_SECONDS,
  stopwatchElapsedMs: 0,
  stopwatchRunning: false,

  setConfig: (sets, hours, minutes, seconds) =>
    set({
      numberOfSets: sets,
      hours,
      minutes,
      seconds,
      secondsPerSet: hmsToSeconds(hours, minutes, seconds),
      currentSet: 1,
      timeLeft: hmsToSeconds(hours, minutes, seconds),
      phase: 'idle',
      stopwatchElapsedMs: 0,
      stopwatchRunning: false,
    }),

  startCountdown: () =>
    set((s) => ({
      countdownRemaining: COUNTDOWN_SECONDS,
      phase: 'countdown',
      currentSet: 1,
      timeLeft: s.secondsPerSet,
      stopwatchElapsedMs: 0,
      stopwatchRunning: false,
    })),

  tickCountdown: () =>
    set((s) => ({
      countdownRemaining: Math.max(0, s.countdownRemaining - 1),
    })),

  startRunning: () =>
    set((s) => ({
      phase: 'running',
      timeLeft: s.secondsPerSet,
      currentSet: 1,
      stopwatchRunning: true,
    })),

  pause: () => set({ phase: 'paused' }),

  resume: () => set({ phase: 'running' }),

  finish: () => set({ phase: 'finished', stopwatchRunning: false }),

  reset: () =>
    set((s) => ({
      phase: 'idle',
      currentSet: 1,
      timeLeft: s.secondsPerSet,
      stopwatchElapsedMs: 0,
      stopwatchRunning: false,
    })),

  restart: () =>
    set((s) => ({
      phase: 'countdown',
      countdownRemaining: COUNTDOWN_SECONDS,
      currentSet: 1,
      timeLeft: 0,
      stopwatchElapsedMs: 0,
      stopwatchRunning: false,
    })),

  tick: () =>
    set((s) => {
      if (s.phase !== 'running') return {};
      const newTimeLeft = s.timeLeft - 1;
      if (newTimeLeft <= 0) {
        if (s.currentSet >= s.numberOfSets) {
          return { timeLeft: 0, phase: 'finished' as TimerPhase, stopwatchRunning: false };
        }
        return {
          currentSet: s.currentSet + 1,
          timeLeft: s.secondsPerSet,
        };
      }
      return { timeLeft: newTimeLeft };
    }),

  tickStopwatch: () =>
    set((s) => {
      if (!s.stopwatchRunning) return {};
      return { stopwatchElapsedMs: s.stopwatchElapsedMs + 1000 };
    }),

  advanceToNextSet: () =>
    set((s) => ({
      currentSet: s.currentSet + 1,
      timeLeft: s.secondsPerSet,
    })),

  applyBackgroundAdjustment: (timeLeft, currentSet) =>
    set({ timeLeft, currentSet }),

  toggleStopwatch: () =>
    set((s) => ({ stopwatchRunning: !s.stopwatchRunning })),
}));
