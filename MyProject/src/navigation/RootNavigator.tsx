import { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getStoredToken } from '../services/authService';
import { LoginScreen } from '../screens/LoginScreen';
import { RegisterScreen } from '../screens/RegisterScreen';
import { HomeScreen } from '../screens/HomeScreen';
import OnboardingStep1 from '../screens/OnboardingStep1';
import OnboardingStep2 from '../screens/OnboardingStep2';
import OnboardingStep3 from '../screens/OnboardingStep3';

import {
  NavigationContext,
  NavigationContextValue,
  RouteName,
} from './NavigationContext';

export function RootNavigator() {
  const [route, setRoute] = useState<RouteName>('Login');
  const [isBootstrapping, setIsBootstrapping] = useState(true);

  useEffect(() => {
    (async () => {
      const token = await getStoredToken();
      if (token) {
        setRoute('Home');
      }
      setIsBootstrapping(false);
    })();
  }, []);

  const navigationValue = useMemo<NavigationContextValue>(
    () => ({
      route,
      navigate: setRoute,
    }),
    [route],
  );

  if (isBootstrapping) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator />
      </SafeAreaView>
    );
  }

  return (
    <NavigationContext.Provider value={navigationValue}>
      <View style={styles.container}>
        {route === 'Login' && <LoginScreen />}
        {route === 'Register' && <RegisterScreen />}
        {route === 'Home' && <HomeScreen />}

        {/* 
          For the Onboarding steps, you need to extend the RouteName type in NavigationContext.tsx
          to include 'OnboardingStep1', 'OnboardingStep2', and 'OnboardingStep3'. 
          Otherwise, TypeScript will complain, and the routing won't work properly.
        */}

        {route === 'OnboardingStep1' && <OnboardingStep1 />}
        {route === 'OnboardingStep2' && <OnboardingStep2 />}
        {route === 'OnboardingStep3' && <OnboardingStep3 />}
      </View>
    </NavigationContext.Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
