import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTimerStore } from '../../stores/useTimerStore';
import { formatDisplay } from '../../utils/timeFormatting';

export function TimerDisplay() {
  const timeLeft = useTimerStore((s) => s.timeLeft);
  const phase = useTimerStore((s) => s.phase);

  return (
    <View style={styles.container}>
      <Text style={[styles.time, phase === 'paused' && styles.paused]}>
        {formatDisplay(timeLeft)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  time: {
    color: '#FFFFFF',
    fontSize: 72,
    fontWeight: '300',
    fontVariant: ['tabular-nums'],
  },
  paused: {
    opacity: 0.5,
  },
});
