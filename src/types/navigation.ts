import type { NavigatorScreenParams } from '@react-navigation/native';

export type DrawerParamList = {
  Dashboard: undefined;
  Timer: undefined;
  Performance: undefined;
  Exercises: undefined;
  Notifications: undefined;
};

export type RootStackParamList = {
  Drawer: NavigatorScreenParams<DrawerParamList>;
  TimerFullscreen: undefined;
};
