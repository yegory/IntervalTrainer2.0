import React, { useEffect } from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as SystemUI from 'expo-system-ui';
import { ServiceProviders } from './src/providers/ServiceProviders';
import { RootNavigator } from './src/navigation/RootNavigator';
import { useSound } from './src/hooks/useSound';
import { colors } from './src/theme/colors';

SystemUI.setBackgroundColorAsync(colors.bg);

const navTheme = {
  ...DefaultTheme,
  dark: true,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.violet,
    background: colors.bg,
    card: colors.bg,
    text: '#FFFFFF',
    border: colors.border,
  },
};

function AppInitializer({ children }: { children: React.ReactNode }) {
  const { preloadAll } = useSound();

  useEffect(() => {
    preloadAll();
  }, [preloadAll]);

  return <>{children}</>;
}

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: colors.bg }}>
      <SafeAreaProvider>
        <ServiceProviders>
          <AppInitializer>
            <StatusBar barStyle="light-content" backgroundColor={colors.bg} />
            <NavigationContainer theme={navTheme}>
              <RootNavigator />
            </NavigationContainer>
          </AppInitializer>
        </ServiceProviders>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
