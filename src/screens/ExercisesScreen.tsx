import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ScreenWrapper } from '../components/layout/ScreenWrapper';
import { colors } from '../theme/colors';

export function ExercisesScreen() {
  return (
    <ScreenWrapper style={styles.container}>
      <Text style={styles.icon}>E</Text>
      <Text style={styles.title}>Exercises</Text>
      <Text style={styles.subtitle}>Exercise library coming soon</Text>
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
    color: colors.teal,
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
