import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { DashboardScreen } from '../screens/DashboardScreen';
import { TimerSetupScreen } from '../screens/TimerSetupScreen';
import { PerformanceScreen } from '../screens/PerformanceScreen';
import { ExercisesScreen } from '../screens/ExercisesScreen';
import { NotificationsScreen } from '../screens/NotificationsScreen';
import { DrawerContent } from '../components/layout/DrawerContent';
import { colors } from '../theme/colors';
import type { DrawerParamList } from '../types/navigation';

const Drawer = createDrawerNavigator<DrawerParamList>();

export function DrawerNavigator() {
  return (
    <Drawer.Navigator
      initialRouteName="Timer"
      drawerContent={(props) => <DrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerType: 'front',
        drawerStyle: {
          backgroundColor: colors.bg,
          width: 280,
        },
        sceneStyle: {
          backgroundColor: colors.bg,
        },
      }}
    >
      <Drawer.Screen name="Dashboard" component={DashboardScreen} />
      <Drawer.Screen name="Timer" component={TimerSetupScreen} />
      <Drawer.Screen name="Performance" component={PerformanceScreen} />
      <Drawer.Screen name="Exercises" component={ExercisesScreen} />
      <Drawer.Screen name="Notifications" component={NotificationsScreen} />
    </Drawer.Navigator>
  );
}
