import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ScreenWrapper } from '../components/layout/ScreenWrapper';
import { colors } from '../theme/colors';

export function DashboardScreen() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const newYear = new Date(now.getFullYear() + 1, 0, 1);
  const diffMs = newYear.getTime() - now.getTime();
  const daysLeft = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

  return (
    <ScreenWrapper style={styles.container}>
      <Text style={styles.greeting}>Welcome back, Yegor!</Text>

      <View style={styles.card}>
        <Text style={styles.clockLabel}>Current Time</Text>
        <Text style={styles.clock}>
          {now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
        </Text>
        <Text style={styles.date}>
          {now.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.clockLabel}>Days Until New Year</Text>
        <Text style={styles.countdown}>{daysLeft}</Text>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingTop: 20,
    gap: 16,
  },
  greeting: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 8,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 14,
    padding: 20,
    alignItems: 'center',
    gap: 8,
  },
  clockLabel: {
    color: colors.textSecondary,
    fontSize: 14,
  },
  clock: {
    color: '#FFFFFF',
    fontSize: 48,
    fontWeight: '300',
    fontVariant: ['tabular-nums'],
  },
  date: {
    color: colors.teal,
    fontSize: 16,
  },
  countdown: {
    color: colors.brightViolet,
    fontSize: 48,
    fontWeight: '700',
  },
});
