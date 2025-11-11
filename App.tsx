// App.tsx
import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { Provider as PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { tokens } from './app/theme/tokens';
import { useAuthStore } from './app/store/authStore';
import { MainTabNavigator } from './app/navigation/MainTabNavigator';

// Paper theme configuration
const theme = {
  colors: {
    primary: tokens.colors.primary[500],
    accent: tokens.colors.primary[400],
    background: tokens.colors.background,
    surface: tokens.colors.surface,
    text: tokens.colors.textPrimary,
    error: tokens.colors.error,
    disabled: tokens.colors.textDisabled,
    placeholder: tokens.colors.textTertiary,
    backdrop: 'rgba(0, 0, 0, 0.5)',
  },
  roundness: tokens.borderRadius.md,
};

export default function App() {
  const { initialize, initialized, loading } = useAuthStore();

  useEffect(() => {
    initialize();
  }, []);

  if (!initialized || loading) {
    // TODO: Add proper splash screen
    return null;
  }

  return (
    <SafeAreaProvider>
      <PaperProvider theme={theme}>
        <NavigationContainer>
          <StatusBar style="dark" />
          <MainTabNavigator />
        </NavigationContainer>
      </PaperProvider>
    </SafeAreaProvider>
  );
}
