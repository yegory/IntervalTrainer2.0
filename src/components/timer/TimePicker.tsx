import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTimerStore } from '../../stores/useTimerStore';
import { WheelPicker } from './WheelPicker';
import { colors } from '../../theme/colors';
import { HOUR_MAX, MINUTE_MAX, SECOND_MAX } from '../../constants/config';

export function TimePicker() {
  const hours = useTimerStore((s) => s.hours);
  const minutes = useTimerStore((s) => s.minutes);
  const seconds = useTimerStore((s) => s.seconds);
  const phase = useTimerStore((s) => s.phase);

  const disabled = phase !== 'idle';

  const hourItems = Array.from({ length: HOUR_MAX + 1 }, (_, i) => i);
  const minSecItems = Array.from({ length: MINUTE_MAX + 1 }, (_, i) => i);

  return (
    <View style={[styles.container, disabled && styles.disabled]}>
      <View style={styles.column}>
        <WheelPicker
          items={hourItems}
          selectedValue={hours}
          onValueChange={(v) => {
            const s = useTimerStore.getState();
            s.setConfig(s.numberOfSets, v, s.minutes, s.seconds);
          }}
          suffix="hr"
          disabled={disabled}
        />
      </View>
      <Text style={styles.separator}>:</Text>
      <View style={styles.column}>
        <WheelPicker
          items={minSecItems}
          selectedValue={minutes}
          onValueChange={(v) => {
            const s = useTimerStore.getState();
            s.setConfig(s.numberOfSets, s.hours, v, s.seconds);
          }}
          suffix="min"
          disabled={disabled}
        />
      </View>
      <Text style={styles.separator}>:</Text>
      <View style={styles.column}>
        <WheelPicker
          items={minSecItems}
          selectedValue={seconds}
          onValueChange={(v) => {
            const s = useTimerStore.getState();
            s.setConfig(s.numberOfSets, s.hours, s.minutes, v);
          }}
          suffix="sec"
          disabled={disabled}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 16,
  },
  disabled: {
    opacity: 0.4,
  },
  column: {
    alignItems: 'center',
  },
  separator: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '300',
    marginHorizontal: 4,
    marginTop: -20,
  },
});
