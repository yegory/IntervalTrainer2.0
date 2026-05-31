import {
  getProgressPercent,
  getSoundTrigger,
  calculateTotalDuration,
  adjustForBackground,
} from '../src/services/TimerEngine';

describe('getProgressPercent', () => {
  it('returns 0 when secondsPerSet is 0', () => {
    expect(getProgressPercent(30, 0)).toBe(0);
  });

  it('returns 0 when timeLeft equals full set', () => {
    expect(getProgressPercent(60, 60)).toBe(0);
  });

  it('returns 50 at halfway', () => {
    expect(getProgressPercent(30, 60)).toBe(50);
  });

  it('returns 100 when timeLeft is 0', () => {
    expect(getProgressPercent(0, 60)).toBe(100);
  });
});

describe('getSoundTrigger', () => {
  it('returns null for non-milestone times', () => {
    expect(getSoundTrigger(50)).toBeNull();
    expect(getSoundTrigger(11)).toBeNull();
    expect(getSoundTrigger(4)).toBeNull();
  });

  it('detects 10-second warning', () => {
    expect(getSoundTrigger(10)).toBe('ten_second_warning');
  });

  it('detects last 3 seconds', () => {
    expect(getSoundTrigger(3)).toBe('last_3s');
    expect(getSoundTrigger(2)).toBe('last_2s');
    expect(getSoundTrigger(1)).toBe('last_1s');
  });
});

describe('calculateTotalDuration', () => {
  it('computes total seconds', () => {
    expect(calculateTotalDuration(3, 60)).toBe(180);
    expect(calculateTotalDuration(1, 90)).toBe(90);
    expect(calculateTotalDuration(5, 0)).toBe(0);
  });
});

describe('adjustForBackground', () => {
  const config = { numberOfSets: 3, secondsPerSet: 60 };

  it('adjusts timeLeft when elapsed is less than remaining', () => {
    const prev = { currentSet: 1, timeLeft: 45, phase: 'running' as const, countdownRemaining: 0 };
    const result = adjustForBackground(10000, config, prev); // 10 seconds elapsed
    expect(result).toEqual({ timeLeft: 35, currentSet: 1 });
  });

  it('advances sets when elapsed exceeds remaining', () => {
    const prev = { currentSet: 1, timeLeft: 30, phase: 'running' as const, countdownRemaining: 0 };
    const result = adjustForBackground(45000, config, prev); // 45 seconds elapsed
    expect(result).toEqual({ timeLeft: 45, currentSet: 2 });
  });

  it('completes workout when elapsed exceeds all remaining time', () => {
    const prev = { currentSet: 2, timeLeft: 10, phase: 'running' as const, countdownRemaining: 0 };
    const result = adjustForBackground(120000, config, prev); // 2 minutes elapsed
    expect(result).toEqual({ timeLeft: 0, currentSet: 3 });
  });

  it('handles zero elapsed', () => {
    const prev = { currentSet: 1, timeLeft: 60, phase: 'running' as const, countdownRemaining: 0 };
    const result = adjustForBackground(0, config, prev);
    expect(result).toEqual({ timeLeft: 60, currentSet: 1 });
  });
});
