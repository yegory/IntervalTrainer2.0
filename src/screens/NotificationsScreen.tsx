import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ScreenWrapper } from '../components/layout/ScreenWrapper';
import { ToggleRow } from '../components/ui/ToggleRow';
import { useSettingsStore } from '../stores/useSettingsStore';
import { colors } from '../theme/colors';

export function NotificationsScreen() {
  const isSoundEnabled = useSettingsStore((s) => s.isSoundEnabled);
  const soundVariant = useSettingsStore((s) => s.soundVariant);
  const toggleSound = useSettingsStore((s) => s.toggleSound);
  const setSoundVariant = useSettingsStore((s) => s.setSoundVariant);

  return (
    <ScreenWrapper style={styles.container}>
      <Text style={styles.title}>Sound Settings</Text>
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
      <Text style={styles.description}>
        Alert sounds play at 10 seconds remaining, during the last 3 seconds,
        when a new round starts, and when the workout finishes.
      </Text>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 20,
  },
  toggles: {
    gap: 8,
    marginBottom: 24,
  },
  description: {
    color: colors.textSecondary,
    fontSize: 14,
    lineHeight: 20,
  },
});
