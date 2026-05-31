import { useEffect } from 'react';
import { useServices } from '../providers/ServiceProviders';
import { useTimerStore } from '../stores/useTimerStore';
import { adjustForBackground } from '../services/TimerEngine';

export function useBackgroundTimer() {
  const { background } = useServices();
  const phase = useTimerStore((s) => s.phase);

  useEffect(() => {
    if (phase !== 'running' && phase !== 'paused') return;

    const unsubFg = background.onForeground((elapsedMs) => {
      const state = useTimerStore.getState();
      const adjusted = adjustForBackground(
        elapsedMs,
        { numberOfSets: state.numberOfSets, secondsPerSet: state.secondsPerSet },
        { currentSet: state.currentSet, timeLeft: state.timeLeft, phase: state.phase, countdownRemaining: state.countdownRemaining },
      );

      if (adjusted.currentSet > state.numberOfSets || adjusted.timeLeft <= 0) {
        const finalElapsed = state.stopwatchElapsedMs + elapsedMs;
        useTimerStore.setState({
          timeLeft: 0,
          currentSet: state.numberOfSets,
          phase: 'finished',
          stopwatchRunning: false,
          stopwatchElapsedMs: finalElapsed,
        });
      } else {
        useTimerStore.setState({
          timeLeft: adjusted.timeLeft,
          currentSet: adjusted.currentSet,
          stopwatchElapsedMs: state.stopwatchElapsedMs + elapsedMs,
          phase: 'running',
        });
      }
    });

    return () => unsubFg();
  }, [phase, background]);
}
