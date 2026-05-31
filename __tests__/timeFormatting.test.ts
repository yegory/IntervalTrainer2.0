import {
  padZero,
  formatDisplay,
  formatStopwatch,
  secondsToHMS,
  hmsToSeconds,
} from '../src/utils/timeFormatting';

describe('padZero', () => {
  it('pads single digits', () => {
    expect(padZero(0)).toBe('00');
    expect(padZero(5)).toBe('05');
    expect(padZero(9)).toBe('09');
  });

  it('does not pad double digits', () => {
    expect(padZero(10)).toBe('10');
    expect(padZero(59)).toBe('59');
  });
});

describe('formatDisplay', () => {
  it('formats minutes and seconds only when under 1 hour', () => {
    expect(formatDisplay(0)).toBe('00:00');
    expect(formatDisplay(65)).toBe('01:05');
    expect(formatDisplay(599)).toBe('09:59');
    expect(formatDisplay(3599)).toBe('59:59');
  });

  it('includes hours when >= 1 hour', () => {
    expect(formatDisplay(3600)).toBe('01:00:00');
    expect(formatDisplay(3665)).toBe('01:01:05');
    expect(formatDisplay(86399)).toBe('23:59:59');
  });
});

describe('formatStopwatch', () => {
  it('always shows hours', () => {
    expect(formatStopwatch(0)).toBe('00:00:00');
    expect(formatStopwatch(65000)).toBe('00:01:05');
    expect(formatStopwatch(3600000)).toBe('01:00:00');
    expect(formatStopwatch(3665000)).toBe('01:01:05');
  });
});

describe('secondsToHMS', () => {
  it('breaks down seconds correctly', () => {
    expect(secondsToHMS(0)).toEqual({ hours: 0, minutes: 0, seconds: 0 });
    expect(secondsToHMS(65)).toEqual({ hours: 0, minutes: 1, seconds: 5 });
    expect(secondsToHMS(3665)).toEqual({ hours: 1, minutes: 1, seconds: 5 });
  });
});

describe('hmsToSeconds', () => {
  it('converts to total seconds', () => {
    expect(hmsToSeconds(0, 0, 0)).toBe(0);
    expect(hmsToSeconds(0, 1, 5)).toBe(65);
    expect(hmsToSeconds(1, 0, 0)).toBe(3600);
    expect(hmsToSeconds(1, 1, 5)).toBe(3665);
  });

  it('is the inverse of secondsToHMS', () => {
    for (const total of [0, 65, 3665, 86399]) {
      const hms = secondsToHMS(total);
      expect(hmsToSeconds(hms.hours, hms.minutes, hms.seconds)).toBe(total);
    }
  });
});
