import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { activateKeepAwakeAsync, deactivateKeepAwake } from 'expo-keep-awake';
import { useTimerStore } from '../stores/useTimerStore';
import { useTimer } from '../hooks/useTimer';
import { useBackgroundTimer } from '../hooks/useBackgroundTimer';
import { ScreenWrapper } from '../components/layout/ScreenWrapper';
import { StopwatchDisplay } from '../components/timer/StopwatchDisplay';
import { CircularProgress } from '../components/timer/CircularProgress';
import { TimerControls } from '../components/timer/TimerControls';
import { colors } from '../theme/colors';

export function TimerFullscreenScreen() {
  const navigation = useNavigation();
  const phase = useTimerStore((s) => s.phase);
  const { start, reset } = useTimer();

  useBackgroundTimer();

  useEffect(() => {
    if (phase === 'running' || phase === 'countdown') {
      activateKeepAwakeAsync('timer').catch(() => {});
    } else {
      deactivateKeepAwake('timer').catch(() => {});
    }
  }, [phase]);

  useEffect(() => {
    start();
  }, []);

  const showBackButton = phase === 'idle' || phase === 'paused' || phase === 'finished';

  return (
    <ScreenWrapper style={styles.container}>
      <View style={styles.header}>
        {showBackButton && (
          <TouchableOpacity
            onPress={() => {
              reset();
              navigation.goBack();
            }}
          >
            <Text style={styles.backButton}>Close</Text>
          </TouchableOpacity>
        )}
        <View style={styles.spacer} />
      </View>

      <View style={styles.content}>
        <StopwatchDisplay />
        <CircularProgress />
        <TimerControls
          onReset={() => {
            navigation.goBack();
          }}
        />
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: 8,
  },
  backButton: {
    color: colors.teal,
    fontSize: 16,
  },
  spacer: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
});
