import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ScreenWrapper } from '../components/layout/ScreenWrapper';
import { TimePicker } from '../components/timer/TimePicker';
import { SetCounter } from '../components/timer/SetCounter';
import { TotalTimeDisplay } from '../components/timer/TotalTimeDisplay';
import { GradientButton } from '../components/ui/GradientButton';
import { ToggleRow } from '../components/ui/ToggleRow';
import { useTimerStore } from '../stores/useTimerStore';
import { useSettingsStore } from '../stores/useSettingsStore';
import { colors } from '../theme/colors';
import type { RootStackParamList } from '../types/navigation';

type Nav = NativeStackNavigationProp<RootStackParamList, 'Drawer'>;

export function TimerSetupScreen() {
  const navigation = useNavigation<Nav>();
  const numberOfSets = useTimerStore((s) => s.numberOfSets);
  const hours = useTimerStore((s) => s.hours);
  const minutes = useTimerStore((s) => s.minutes);
  const seconds = useTimerStore((s) => s.seconds);
  const phase = useTimerStore((s) => s.phase);
  const setConfig = useTimerStore((s) => s.setConfig);
  const isSoundEnabled = useSettingsStore((s) => s.isSoundEnabled);
  const toggleSound = useSettingsStore((s) => s.toggleSound);
  const soundVariant = useSettingsStore((s) => s.soundVariant);
  const setSoundVariant = useSettingsStore((s) => s.setSoundVariant);

  const totalZero = hours === 0 && minutes === 0 && seconds === 0;

  const handleStart = () => {
    // Snapshot config into the store so it's ready when countdown finishes
    navigation.navigate('TimerFullscreen');
  };

  return (
    <ScreenWrapper>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Configure Timer</Text>

        <TimePicker />

        <SetCounter
          sets={numberOfSets}
          onIncrement={() => setConfig(numberOfSets + 1, hours, minutes, seconds)}
          onDecrement={() => setConfig(numberOfSets - 1, hours, minutes, seconds)}
        />

        <TotalTimeDisplay />

        <View style={styles.toggles}>
          <ToggleRow
            label="Alert Sounds"
            value={isSoundEnabled}
            onToggle={toggleSound}
          />
          <ToggleRow
            label="Loud Sounds"
            value={soundVariant === 'loud'}
            onToggle={() =>
              setSoundVariant(soundVariant === 'loud' ? 'normal' : 'loud')
            }
          />
        </View>

        <GradientButton
          label="Start Timer"
          onPress={handleStart}
          disabled={totalZero}
          color={colors.teal}
          style={styles.startButton}
        />

        {totalZero && (
          <Text style={styles.warning}>Set a time to start the timer</Text>
        )}
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 20,
  },
  toggles: {
    gap: 8,
    marginTop: 16,
    marginBottom: 24,
  },
  startButton: {
    alignSelf: 'center',
  },
  warning: {
    color: colors.textSecondary,
    fontSize: 13,
    textAlign: 'center',
    marginTop: 12,
  },
});
