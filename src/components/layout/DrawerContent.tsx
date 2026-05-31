import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { DrawerContentComponentProps } from '@react-navigation/drawer';
import { colors } from '../../theme/colors';

const MENU_ITEMS = [
  { name: 'Dashboard' as const, label: 'Dashboard', icon: 'house' },
  { name: 'Timer' as const, label: 'Timer', icon: 'timer' },
  { name: 'Performance' as const, label: 'Performance', icon: 'chart' },
  { name: 'Exercises' as const, label: 'Exercises', icon: 'fitness' },
  { name: 'Notifications' as const, label: 'Notifications', icon: 'bell' },
];

const ICON_MAP: Record<string, string> = {
  house: 'H',
  timer: 'T',
  chart: 'P',
  fitness: 'E',
  bell: 'N',
};

export function DrawerContent({ state, navigation }: DrawerContentComponentProps) {
  const insets = useSafeAreaInsets();
  const currentRoute = state.routes[state.index]?.name ?? 'Timer';

  return (
    <View style={[styles.container, { paddingTop: insets.top + 20 }]}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>Y</Text>
        </View>
        <Text style={styles.name}>Yegor Y.</Text>
        <Text style={styles.email}>yegor@example.com</Text>
      </View>

      <View style={styles.menu}>
        {MENU_ITEMS.map((item) => {
          const isActive = currentRoute === item.name;
          return (
            <TouchableOpacity
              key={item.name}
              style={[styles.menuItem, isActive && styles.menuItemActive]}
              onPress={() => navigation.navigate(item.name)}
            >
              <View
                style={[styles.iconBox, isActive && styles.iconBoxActive]}
              >
                <Text style={[styles.iconText, isActive && styles.iconTextActive]}>
                  {ICON_MAP[item.icon]}
                </Text>
              </View>
              <Text style={[styles.menuLabel, isActive && styles.menuLabelActive]}>
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    paddingHorizontal: 16,
  },
  header: {
    alignItems: 'center',
    paddingVertical: 24,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    marginBottom: 16,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.violet,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '700',
  },
  name: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  email: {
    color: colors.textSecondary,
    fontSize: 14,
    marginTop: 4,
  },
  menu: {
    gap: 4,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 10,
    gap: 14,
  },
  menuItemActive: {
    backgroundColor: colors.surfaceLight,
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBoxActive: {
    backgroundColor: colors.violet,
  },
  iconText: {
    color: colors.textSecondary,
    fontSize: 16,
    fontWeight: '600',
  },
  iconTextActive: {
    color: '#FFFFFF',
  },
  menuLabel: {
    color: colors.textSecondary,
    fontSize: 16,
  },
  menuLabelActive: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});
