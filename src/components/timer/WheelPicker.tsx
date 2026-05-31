import React, { useRef, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  type NativeSyntheticEvent,
  type NativeScrollEvent,
} from 'react-native';
import { colors } from '../../theme/colors';

const ITEM_HEIGHT = 44;
const VISIBLE_ITEMS = 5;

interface WheelPickerProps {
  items: number[];
  selectedValue: number;
  onValueChange: (value: number) => void;
  suffix?: string;
  disabled?: boolean;
}

export function WheelPicker({
  items,
  selectedValue,
  onValueChange,
  suffix,
  disabled = false,
}: WheelPickerProps) {
  const flatListRef = useRef<FlatList<number>>(null);

  const scrollToIndex = useCallback(
    (index: number) => {
      flatListRef.current?.scrollToIndex({
        index,
        animated: true,
        viewPosition: 0,
      });
    },
    [],
  );

  const handleScrollEnd = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const index = Math.round(event.nativeEvent.contentOffset.y / ITEM_HEIGHT);
      if (index >= 0 && index < items.length && items[index] !== selectedValue) {
        onValueChange(items[index]);
      }
    },
    [items, selectedValue, onValueChange],
  );

  const getItemLayout = useCallback(
    (_: ArrayLike<number> | null | undefined, index: number) => ({
      length: ITEM_HEIGHT,
      offset: ITEM_HEIGHT * index,
      index,
    }),
    [],
  );

  const renderItem = useCallback(
    ({ item, index }: { item: number; index: number }) => {
      const isSelected = item === selectedValue;
      return (
        <TouchableOpacity
          activeOpacity={0.6}
          onPress={() => {
            if (!disabled) {
              onValueChange(item);
              scrollToIndex(index);
            }
          }}
          style={styles.item}
        >
          <Text style={[styles.itemText, isSelected && styles.itemTextSelected]}>
            {item.toString().padStart(2, '0')}
          </Text>
        </TouchableOpacity>
      );
    },
    [selectedValue, disabled, onValueChange, scrollToIndex],
  );

  const selectedIndex = items.indexOf(selectedValue);

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={items}
        renderItem={renderItem}
        keyExtractor={(item) => item.toString()}
        showsVerticalScrollIndicator={false}
        snapToInterval={ITEM_HEIGHT}
        decelerationRate="fast"
        scrollEnabled={!disabled}
        initialScrollIndex={selectedIndex >= 0 ? selectedIndex : 0}
        getItemLayout={getItemLayout}
        onMomentumScrollEnd={handleScrollEnd}
        onScrollEndDrag={handleScrollEnd}
        contentContainerStyle={{
          paddingVertical: (VISIBLE_ITEMS - 1) * (ITEM_HEIGHT / 2),
        }}
        style={styles.list}
      />
      {/* Selection highlight */}
      <View style={styles.highlight} pointerEvents="none" />
      {/* Gradient overlays */}
      <View style={styles.fadeTop} pointerEvents="none" />
      <View style={styles.fadeBottom} pointerEvents="none" />
      {suffix && <Text style={styles.suffix}>{suffix}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: ITEM_HEIGHT * VISIBLE_ITEMS,
    width: 70,
    overflow: 'hidden',
    borderRadius: 10,
    backgroundColor: colors.surface,
  },
  list: {
    flex: 1,
  },
  item: {
    height: ITEM_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemText: {
    color: colors.textSecondary,
    fontSize: 20,
    fontWeight: '400',
    fontVariant: ['tabular-nums'],
  },
  itemTextSelected: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '600',
  },
  highlight: {
    position: 'absolute',
    top: (VISIBLE_ITEMS - 1) * (ITEM_HEIGHT / 2),
    left: 4,
    right: 4,
    height: ITEM_HEIGHT,
    borderRadius: 8,
    backgroundColor: 'rgba(142, 10, 186, 0.15)',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: 'rgba(142, 10, 186, 0.3)',
  },
  fadeTop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: ITEM_HEIGHT * 2,
    backgroundColor: colors.surface,
    opacity: 0.85,
  },
  fadeBottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: ITEM_HEIGHT * 2,
    backgroundColor: colors.surface,
    opacity: 0.85,
  },
  suffix: {
    position: 'absolute',
    right: -30,
    top: (ITEM_HEIGHT * VISIBLE_ITEMS) / 2 - 10,
    color: colors.textSecondary,
    fontSize: 12,
  },
});
