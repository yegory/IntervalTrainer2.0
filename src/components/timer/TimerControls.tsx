import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useTimerStore } from '../../stores/useTimerStore';
import { useTimerActions } from '../../hooks/useTimer';
import { colors } from '../../theme/colors';

interface TimerControlsProps {
  onReset?: () => void;
}

export function TimerControls({ onReset }: TimerControlsProps) {
  const phase = useTimerStore((s) => s.phase);
  const { pause, resume, reset, restart } = useTimerActions();

  const canPause = phase === 'running';
  const canResume = phase === 'paused';
  const canReset = phase === 'paused' || phase === 'finished';
  const canRestart = phase === 'finished';

  const handleReset = () => {
    reset();
    onReset?.();
  };

  return (
    <View style={styles.container}>
      {canPause && (
        <CircleButton label="" onPress={pause} color={colors.teal}>
          <Text style={styles.icon}>❚❚</Text>
        </CircleButton>
      )}
      {canResume && (
        <CircleButton label="" onPress={resume} color={colors.teal}>
          <Text style={styles.icon}>▶</Text>
        </CircleButton>
      )}
      {!canPause && !canResume && phase === 'idle' && (
        <CircleButton label="" onPress={() => {}} color={colors.teal} disabled>
          <Text style={styles.icon}>▶</Text>
        </CircleButton>
      )}
      {canRestart && (
        <CircleButton label="Restart" onPress={restart} color={colors.teal}>
          <Text style={styles.iconRestart}>↻</Text>
        </CircleButton>
      )}
      {canReset && (
        <CircleButton label="Reset" onPress={handleReset} color={colors.surfaceLight}>
          <Text style={styles.iconReset}>✕</Text>
        </CircleButton>
      )}
    </View>
  );
}

function CircleButton({
  label,
  onPress,
  color: bgColor,
  disabled = false,
  children,
}: {
  label: string;
  onPress: () => void;
  color: string;
  disabled?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.7}
      style={[
        styles.circle,
        { backgroundColor: bgColor, opacity: disabled ? 0.4 : 1 },
      ]}
    >
      {children}
      {label ? <Text style={styles.circleLabel}>{label}</Text> : null}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 24,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
  },
  circle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  circleLabel: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '600',
  },
  icon: {
    color: '#FFFFFF',
    fontSize: 24,
  },
  iconRestart: {
    color: '#FFFFFF',
    fontSize: 32,
  },
  iconReset: {
    color: '#FFFFFF',
    fontSize: 28,
  },
});
