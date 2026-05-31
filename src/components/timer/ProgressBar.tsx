import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';
import { useTimerStore } from '../../stores/useTimerStore';
import { getProgressPercent } from '../../services/TimerEngine';
import { colors } from '../../theme/colors';

export function ProgressBar() {
  const timeLeft = useTimerStore((s) => s.timeLeft);
  const secondsPerSet = useTimerStore((s) => s.secondsPerSet);
  const phase = useTimerStore((s) => s.phase);

  const percent =
    phase === 'idle' ? 0 : getProgressPercent(timeLeft, secondsPerSet);
  const width = useSharedValue(0);

  useEffect(() => {
    width.value = withTiming(Math.min(percent, 100), { duration: 300 });
  }, [percent, width]);

  const barStyle = useAnimatedStyle(() => ({
    width: `${width.value}%`,
  }));

  return (
    <View style={styles.track}>
      <Animated.View style={[styles.fill, barStyle]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.surfaceLight,
    overflow: 'hidden',
    marginVertical: 8,
  },
  fill: {
    height: '100%',
    borderRadius: 6,
    backgroundColor: colors.violet,
  },
});
