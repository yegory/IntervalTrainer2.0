import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Stop } from 'react-native-svg';
import Animated, {
  useSharedValue,
  useAnimatedProps,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { useTimerStore } from '../../stores/useTimerStore';
import { formatDisplay } from '../../utils/timeFormatting';
import { colors } from '../../theme/colors';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const SIZE = 300;
const STROKE_WIDTH = 14;
const RADIUS = (SIZE - STROKE_WIDTH) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const FADE_START = 5;
const FADE_END_OPACITY = 0.15;

export function CircularProgress() {
  const timeLeft = useTimerStore((s) => s.timeLeft);
  const secondsPerSet = useTimerStore((s) => s.secondsPerSet);
  const phase = useTimerStore((s) => s.phase);
  const currentSet = useTimerStore((s) => s.currentSet);
  const numberOfSets = useTimerStore((s) => s.numberOfSets);
  const countdownRemaining = useTimerStore((s) => s.countdownRemaining);

  const animatedOffset = useSharedValue(CIRCUMFERENCE);
  const animatedOpacity = useSharedValue(1);

  // Compute target offset from timeLeft — the ring always chases this.
  const isActivePhase = phase === 'running' || phase === 'paused';
  const percent = isActivePhase
    ? ((secondsPerSet - timeLeft) / secondsPerSet) * 100
    : 0;
  const targetOffset = CIRCUMFERENCE * (1 - Math.min(percent, 100) / 100);

  // Chase the target offset each time it changes
  useEffect(() => {
    if (phase === 'countdown' || phase === 'idle') {
      animatedOffset.value = CIRCUMFERENCE;
      animatedOpacity.value = 1;
      return;
    }

    if (phase === 'finished') {
      animatedOffset.value = withTiming(0, { duration: 300, easing: Easing.linear });
      animatedOpacity.value = withTiming(FADE_END_OPACITY, { duration: 200 });
      return;
    }

    // Running or paused — chase the correct target
    animatedOffset.value = withTiming(targetOffset, {
      duration: 500,
      easing: Easing.linear,
    });
  }, [targetOffset, phase, animatedOffset, animatedOpacity]);

  // Fade during last few seconds
  useEffect(() => {
    if (phase !== 'running') return;
    if (timeLeft <= FADE_START) {
      const target = FADE_END_OPACITY + ((1 - FADE_END_OPACITY) * (timeLeft / FADE_START));
      animatedOpacity.value = withTiming(target, { duration: 1000, easing: Easing.linear });
    }
  }, [timeLeft, phase, animatedOpacity]);

  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: animatedOffset.value,
    opacity: animatedOpacity.value,
  }));

  const isActive = phase === 'running' || phase === 'countdown' || phase === 'paused';
  const isCountdown = phase === 'countdown';

  return (
    <View style={styles.container}>
      <Svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`}>
        <Defs>
          <LinearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <Stop offset="0%" stopColor={colors.violet} stopOpacity="1" />
            <Stop offset="100%" stopColor={colors.brightViolet} stopOpacity="1" />
          </LinearGradient>
        </Defs>

        <Circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          stroke={colors.surfaceLight}
          strokeWidth={STROKE_WIDTH}
          fill="none"
          opacity={0.4}
        />

        <AnimatedCircle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          stroke="url(#progressGradient)"
          strokeWidth={STROKE_WIDTH}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          animatedProps={animatedProps}
          transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
        />
      </Svg>

      <View style={styles.center}>
        {isCountdown ? (
          <>
            <Text style={styles.countdownLabel}>Starting in</Text>
            <Text style={styles.countdownNumber}>{countdownRemaining}</Text>
          </>
        ) : (
          <>
            <Text style={[styles.time, !isActive && styles.timeIdle]}>
              {formatDisplay(timeLeft)}
            </Text>
            {numberOfSets > 1 && (
              <Text style={styles.sets}>
                Set {currentSet}/{numberOfSets}
              </Text>
            )}
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  center: {
    position: 'absolute',
    alignItems: 'center',
  },
  time: {
    color: '#FFFFFF',
    fontSize: 52,
    fontWeight: '300',
    fontVariant: ['tabular-nums'],
  },
  timeIdle: {
    opacity: 0.6,
  },
  sets: {
    color: colors.textSecondary,
    fontSize: 14,
    marginTop: 4,
  },
  countdownLabel: {
    color: colors.textSecondary,
    fontSize: 14,
    marginBottom: 4,
  },
  countdownNumber: {
    color: colors.brightViolet,
    fontSize: 64,
    fontWeight: '700',
  },
});
