import React, { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
  withSpring,
} from 'react-native-reanimated';
import { useTimerStore } from '../../stores/useTimerStore';
import { colors } from '../../theme/colors';

export function CountdownOverlay() {
  const phase = useTimerStore((s) => s.phase);
  const countdownRemaining = useTimerStore((s) => s.countdownRemaining);
  const scale = useSharedValue(1);

  useEffect(() => {
    if (phase !== 'countdown') return;
    scale.value = withSequence(
      withSpring(1.3, { duration: 200 }),
      withTiming(1, { duration: 300 }),
    );
  }, [countdownRemaining, phase, scale]);

  const textStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  if (phase !== 'countdown') return null;

  return (
    <Animated.View style={styles.container}>
      <Animated.Text style={[styles.number, textStyle]}>
        {countdownRemaining > 0 ? countdownRemaining : 'Go!'}
      </Animated.Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingTop: 40,
    paddingBottom: 8,
  },
  number: {
    color: colors.brightViolet,
    fontSize: 64,
    fontWeight: '700',
  },
});
