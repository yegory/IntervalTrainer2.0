import { useEffect, useRef, useCallback } from 'react';
import { useTimerStore } from '../stores/useTimerStore';
import { useSound } from './useSound';
import { useServices } from '../providers/ServiceProviders';
import { getSoundTrigger } from '../services/TimerEngine';
import type { SoundTrigger } from '../types/timer';
import type { SoundType } from '../types/sound';
import { COUNTDOWN_SECONDS } from '../constants/config';

const TRIGGER_TO_SOUND: Record<SoundTrigger, SoundType> = {
  last_3s: 'blip',
  last_2s: 'blip',
  last_1s: 'blip',
  ten_second_warning: 'round_incoming',
  new_round: 'new_round',
  start_finish: 'archive',
};

export function useTimerActions() {
  const { play, preloadAll } = useSound();
  const { notifications } = useServices();

  const start = useCallback(() => {
    const state = useTimerStore.getState();
    state.startCountdown();
    const totalSec = state.numberOfSets * state.secondsPerSet + COUNTDOWN_SECONDS;
    notifications.scheduleFinishNotification(totalSec);
    play('archive');
  }, [play, notifications]);

  const pause = useCallback(() => useTimerStore.getState().pause(), []);
  const resume = useCallback(() => useTimerStore.getState().resume(), []);
  const reset = useCallback(() => {
    useTimerStore.getState().reset();
    notifications.cancelAll();
  }, [notifications]);
  const restart = useCallback(() => {
    useTimerStore.getState().restart();
    play('archive');
  }, [play]);

  return { start, pause, resume, reset, restart, preloadAll };
}

export function useTimer() {
  const phase = useTimerStore((s) => s.phase);
  const stopwatchRunning = useTimerStore((s) => s.stopwatchRunning);
  const { play, stop, preloadAll } = useSound();
  const { notifications } = useServices();

  const rafRef = useRef<number | null>(null);
  const loopRef = useRef<() => void>(() => {});

  // Epochs — wall-clock time when the current phase started at "time zero"
  const roundEpochRef = useRef(Date.now());
  const countdownEpochRef = useRef(Date.now());
  // Accumulated running time before current epoch (for pause compensation)
  const roundAccumRef = useRef(0);
  // Track previous phase to detect transitions
  const prevPhaseRef = useRef(phase);
  // Last countdown second (for blip triggers)
  const lastCountdownSecRef = useRef(COUNTDOWN_SECONDS);

  const playTrigger = useRef<(t: SoundTrigger) => void>(() => {});
  playTrigger.current = (t: SoundTrigger) => play(TRIGGER_TO_SOUND[t]);

  // Stopwatch
  const swEpochRef = useRef(Date.now());
  const swAccumRef = useRef(0);
  const swRunningRef = useRef(false);

  // ================================================================
  //  Single persistent rAF loop — never stops while hook is mounted
  // ================================================================
  loopRef.current = () => {
    const state = useTimerStore.getState();
    const now = Date.now();

    // ---- Countdown ----
    if (state.phase === 'countdown') {
      const elapsedMs = now - countdownEpochRef.current;
      const elapsedSec = Math.floor(elapsedMs / 1000);
      const remaining = Math.max(0, COUNTDOWN_SECONDS - elapsedSec);

      if (remaining !== lastCountdownSecRef.current && remaining > 0) {
        lastCountdownSecRef.current = remaining;
        play('blip');
      }

      useTimerStore.setState({ countdownRemaining: remaining });

      if (remaining <= 0 && prevPhaseRef.current === 'countdown') {
        play('prepare');
        setTimeout(() => stop('prepare'), 200);
        state.startRunning();
        play('new_round');
        roundEpochRef.current = now;
        roundAccumRef.current = 0;
        lastCountdownSecRef.current = COUNTDOWN_SECONDS;
      }
    }

    // ---- Running ----
    if (state.phase === 'running') {
      const elapsedMs = roundAccumRef.current + (now - roundEpochRef.current);
      const elapsedSec = Math.floor(elapsedMs / 1000);
      const correct = Math.max(0, state.secondsPerSet - elapsedSec);

      if (correct < state.timeLeft) {
        for (let t = state.timeLeft; t > correct; t--) {
          const trigger = getSoundTrigger(t);
          if (trigger) playTrigger.current(trigger);
        }
      }

      useTimerStore.setState({ timeLeft: correct });

      if (correct <= 0) {
        if (state.currentSet >= state.numberOfSets) {
          state.finish();
          play('archive');
          notifications.cancelAll();
        } else {
          state.advanceToNextSet();
          roundEpochRef.current = now;
          roundAccumRef.current = 0;
          play('new_round');
        }
      }
    }

    // ---- Stopwatch ----
    if (swRunningRef.current) {
      const total = swAccumRef.current + (now - swEpochRef.current);
      useTimerStore.setState({ stopwatchElapsedMs: total });
    }

    prevPhaseRef.current = state.phase;
    rafRef.current = requestAnimationFrame(loopRef.current);
  };

  // Start the rAF loop once on mount
  useEffect(() => {
    rafRef.current = requestAnimationFrame(loopRef.current);
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, []);

  // ================================================================
  //  Phase transition handling — adjust epochs without touching rAF
  // ================================================================
  useEffect(() => {
    const prev = prevPhaseRef.current;

    // Countdown just started
    if (phase === 'countdown' && prev !== 'countdown') {
      countdownEpochRef.current = Date.now();
      lastCountdownSecRef.current = COUNTDOWN_SECONDS;
    }

    // Paused — bank running time so far into accum
    if (phase === 'paused' && prev === 'running') {
      roundAccumRef.current += Date.now() - roundEpochRef.current;
    }

    // Resumed from pause — reset epoch so pause gap is excluded
    if (phase === 'running' && prev === 'paused') {
      roundEpochRef.current = Date.now();
    }

    // Running started fresh (from countdown or restart)
    if (phase === 'running' && prev !== 'paused' && prev !== 'running') {
      roundEpochRef.current = Date.now();
      roundAccumRef.current = 0;
    }

    // Idle / finished — nothing to do, rAF loop handles display
  }, [phase]);

  // ================================================================
  //  Stopwatch state tracking
  // ================================================================
  useEffect(() => {
    const shouldRun = stopwatchRunning &&
      (phase === 'countdown' || phase === 'running' || phase === 'paused');

    if (shouldRun && !swRunningRef.current) {
      swEpochRef.current = Date.now();
    }
    if (!shouldRun && swRunningRef.current) {
      swAccumRef.current += Date.now() - swEpochRef.current;
    }
    swRunningRef.current = shouldRun;
  }, [phase, stopwatchRunning]);

  useEffect(() => {
    if (phase === 'countdown') {
      swAccumRef.current = 0;
    }
  }, [phase]);

  return {
    start: useCallback(() => {
      const state = useTimerStore.getState();
      state.startCountdown();
      swAccumRef.current = 0;
      const totalSec = state.numberOfSets * state.secondsPerSet + COUNTDOWN_SECONDS;
      notifications.scheduleFinishNotification(totalSec);
      play('archive');
    }, [play, notifications]),
    pause: useCallback(() => useTimerStore.getState().pause(), []),
    resume: useCallback(() => useTimerStore.getState().resume(), []),
    reset: useCallback(() => {
      useTimerStore.getState().reset();
      notifications.cancelAll();
    }, [notifications]),
    restart: useCallback(() => {
      useTimerStore.getState().restart();
      play('archive');
    }, [play]),
    preloadAll,
  };
}
