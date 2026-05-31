import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';

interface SetCounterProps {
  sets: number;
  onIncrement?: () => void;
  onDecrement?: () => void;
  readOnly?: boolean;
  min?: number;
  max?: number;
}

export function SetCounter({
  sets,
  onIncrement,
  onDecrement,
  readOnly = false,
  min = 1,
  max = 99,
}: SetCounterProps) {
  return (
    <View style={styles.container}>
      {!readOnly && (
        <TouchableOpacity
          onPress={onDecrement}
          disabled={sets <= min}
          style={[styles.button, sets <= min && styles.buttonDisabled]}
        >
          <Text style={[styles.buttonText, sets <= min && styles.textDisabled]}>
            -
          </Text>
        </TouchableOpacity>
      )}
      <View style={styles.labelContainer}>
        <Text style={styles.setsLabel}>Sets</Text>
        <Text style={styles.setsValue}>{sets}</Text>
      </View>
      {!readOnly && (
        <TouchableOpacity
          onPress={onIncrement}
          disabled={sets >= max}
          style={[styles.button, sets >= max && styles.buttonDisabled]}
        >
          <Text style={[styles.buttonText, sets >= max && styles.textDisabled]}>
            +
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
    paddingVertical: 12,
  },
  button: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.surfaceLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonDisabled: {
    opacity: 0.4,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '600',
  },
  textDisabled: {
    color: '#666',
  },
  labelContainer: {
    alignItems: 'center',
    gap: 4,
  },
  setsLabel: {
    color: colors.textSecondary,
    fontSize: 14,
  },
  setsValue: {
    color: '#FFFFFF',
    fontSize: 36,
    fontWeight: '700',
  },
});
