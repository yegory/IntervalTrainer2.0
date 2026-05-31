import { useTimerStore } from '../src/stores/useTimerStore';

describe('useTimerStore', () => {
  beforeEach(() => {
    // Reset to initial state before each test
    useTimerStore.setState({
      numberOfSets: 2,
      secondsPerSet: 60,
      hours: 0,
      minutes: 1,
      seconds: 0,
      currentSet: 1,
      timeLeft: 60,
      phase: 'idle',
      countdownRemaining: 5,
      stopwatchElapsedMs: 0,
      stopwatchRunning: false,
    });
  });

  describe('setConfig', () => {
    it('sets config and resets runtime state', () => {
      useTimerStore.getState().setConfig(3, 0, 2, 30);
      const s = useTimerStore.getState();
      expect(s.numberOfSets).toBe(3);
      expect(s.minutes).toBe(2);
      expect(s.seconds).toBe(30);
      expect(s.secondsPerSet).toBe(150);
      expect(s.currentSet).toBe(1);
      expect(s.timeLeft).toBe(150);
      expect(s.phase).toBe('idle');
    });
  });

  describe('phase transitions', () => {
    it('idle -> countdown -> running -> finished', () => {
      const store = useTimerStore.getState();

      store.startCountdown();
      expect(useTimerStore.getState().phase).toBe('countdown');
      expect(useTimerStore.getState().countdownRemaining).toBe(10);

      // Simulate countdown ticks
      for (let i = 0; i < 9; i++) {
        useTimerStore.getState().tickCountdown();
      }
      expect(useTimerStore.getState().countdownRemaining).toBe(1);

      useTimerStore.getState().tickCountdown(); // final tick
      useTimerStore.getState().startRunning();
      expect(useTimerStore.getState().phase).toBe('running');
      expect(useTimerStore.getState().currentSet).toBe(1);
      expect(useTimerStore.getState().timeLeft).toBe(60);
    });

    it('pause and resume', () => {
      useTimerStore.getState().startCountdown();
      useTimerStore.getState().startRunning();
      useTimerStore.getState().pause();
      expect(useTimerStore.getState().phase).toBe('paused');

      useTimerStore.getState().resume();
      expect(useTimerStore.getState().phase).toBe('running');
    });

    it('reset returns to idle', () => {
      useTimerStore.getState().startCountdown();
      useTimerStore.getState().startRunning();
      useTimerStore.getState().reset();
      expect(useTimerStore.getState().phase).toBe('idle');
      expect(useTimerStore.getState().currentSet).toBe(1);
      expect(useTimerStore.getState().stopwatchElapsedMs).toBe(0);
    });
  });

  describe('tick', () => {
    it('decrements timeLeft when running', () => {
      useTimerStore.setState({ phase: 'running', timeLeft: 60 });
      useTimerStore.getState().tick();
      expect(useTimerStore.getState().timeLeft).toBe(59);
    });

    it('advances to next set when timeLeft reaches 0', () => {
      useTimerStore.setState({
        phase: 'running',
        timeLeft: 1,
        currentSet: 1,
        numberOfSets: 3,
        secondsPerSet: 60,
      });
      useTimerStore.getState().tick();
      expect(useTimerStore.getState().currentSet).toBe(2);
      expect(useTimerStore.getState().timeLeft).toBe(60);
    });

    it('finishes when last set completes', () => {
      useTimerStore.setState({
        phase: 'running',
        timeLeft: 1,
        currentSet: 2,
        numberOfSets: 2,
        secondsPerSet: 60,
      });
      useTimerStore.getState().tick();
      expect(useTimerStore.getState().phase).toBe('finished');
      expect(useTimerStore.getState().stopwatchRunning).toBe(false);
    });

    it('does nothing when not running', () => {
      useTimerStore.setState({ phase: 'paused', timeLeft: 60 });
      useTimerStore.getState().tick();
      expect(useTimerStore.getState().timeLeft).toBe(60);
    });
  });

  describe('stopwatch', () => {
    it('tickStopwatch increments by 1000ms', () => {
      useTimerStore.setState({ stopwatchRunning: true, stopwatchElapsedMs: 0 });
      useTimerStore.getState().tickStopwatch();
      expect(useTimerStore.getState().stopwatchElapsedMs).toBe(1000);
    });

    it('tickStopwatch does nothing when not running', () => {
      useTimerStore.setState({ stopwatchRunning: false, stopwatchElapsedMs: 5000 });
      useTimerStore.getState().tickStopwatch();
      expect(useTimerStore.getState().stopwatchElapsedMs).toBe(5000);
    });

    it('toggleStopwatch toggles the running state', () => {
      expect(useTimerStore.getState().stopwatchRunning).toBe(false);
      useTimerStore.getState().toggleStopwatch();
      expect(useTimerStore.getState().stopwatchRunning).toBe(true);
      useTimerStore.getState().toggleStopwatch();
      expect(useTimerStore.getState().stopwatchRunning).toBe(false);
    });
  });

  describe('applyBackgroundAdjustment', () => {
    it('applies adjusted values', () => {
      useTimerStore.getState().applyBackgroundAdjustment(30, 2);
      expect(useTimerStore.getState().timeLeft).toBe(30);
      expect(useTimerStore.getState().currentSet).toBe(2);
    });
  });
});
