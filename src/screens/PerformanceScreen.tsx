import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ScreenWrapper } from '../components/layout/ScreenWrapper';
import { colors } from '../theme/colors';

export function PerformanceScreen() {
  return (
    <ScreenWrapper style={styles.container}>
      <Text style={styles.icon}>P</Text>
      <Text style={styles.title}>Performance</Text>
      <Text style={styles.subtitle}>Workout history and stats coming soon</Text>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  icon: {
    fontSize: 64,
    color: colors.violet,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '700',
  },
  subtitle: {
    color: colors.textSecondary,
    fontSize: 14,
  },
});
