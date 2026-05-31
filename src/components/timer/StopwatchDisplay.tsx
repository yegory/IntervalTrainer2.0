import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useTimerStore } from '../../stores/useTimerStore';
import { formatStopwatch } from '../../utils/timeFormatting';
import { colors } from '../../theme/colors';

export function StopwatchDisplay() {
  const elapsed = useTimerStore((s) => s.stopwatchElapsedMs);
  const stopwatchRunning = useTimerStore((s) => s.stopwatchRunning);
  const toggleStopwatch = useTimerStore((s) => s.toggleStopwatch);

  return (
    <TouchableOpacity onPress={toggleStopwatch} activeOpacity={0.7} style={styles.container}>
      <Text style={[styles.time, !stopwatchRunning && styles.paused]}>
        {formatStopwatch(elapsed)}
      </Text>
      <Text style={styles.label}>
        {stopwatchRunning ? 'elapsed ▸ tap to pause' : 'paused ▸ tap to resume'}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 20,
  },
  time: {
    color: colors.teal,
    fontSize: 24,
    fontWeight: '500',
    fontVariant: ['tabular-nums'],
  },
  paused: {
    opacity: 0.5,
  },
  label: {
    color: colors.textSecondary,
    fontSize: 11,
    marginTop: 2,
  },
});
