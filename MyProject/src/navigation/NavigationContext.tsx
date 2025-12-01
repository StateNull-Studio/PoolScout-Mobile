import { createContext } from 'react';

export type RouteName = 
  | 'Login'
  | 'Register'
  | 'Home'
  | 'OnboardingStep1'
  | 'OnboardingStep2'
  | 'OnboardingStep3';

export type NavigationContextValue = {
  route: RouteName;
  navigate: (route: RouteName) => void;
};

export const NavigationContext = createContext<NavigationContextValue>({
  route: 'Login',
  navigate: () => {},
});

