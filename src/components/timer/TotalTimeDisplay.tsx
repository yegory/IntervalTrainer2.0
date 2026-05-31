import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTimerStore } from '../../stores/useTimerStore';
import { formatDisplay, hmsToSeconds } from '../../utils/timeFormatting';
import { colors } from '../../theme/colors';

export function TotalTimeDisplay() {
  const numberOfSets = useTimerStore((s) => s.numberOfSets);
  const secondsPerSet = useTimerStore((s) => s.secondsPerSet);

  const totalSeconds = numberOfSets * secondsPerSet;

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Total Time</Text>
      <Text style={styles.time}>{formatDisplay(totalSeconds)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  label: {
    color: colors.textSecondary,
    fontSize: 14,
    marginBottom: 4,
  },
  time: {
    color: colors.teal,
    fontSize: 22,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
});
