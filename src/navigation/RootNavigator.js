import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ROUTES } from '../constants';
import SplashScreen from '../screens/Splash/SplashScreen';
import AuthNavigator from './AuthNavigator';
import DrawerNavigator from './DrawerNavigator';
import { useAuth } from '../hooks';

const Stack = createNativeStackNavigator();

const linking = {
  prefixes: ['insureflow://'],
  config: {
    screens: {
      [ROUTES.SPLASH]: 'splash',
      [ROUTES.AUTH]: {
        screens: {
          Login: 'login',
          ForgotPassword: 'forgot-password',
          OtpVerification: 'verify-otp',
          ResetPassword: 'reset-password',
        },
      },
      [ROUTES.MAIN]: {
        screens: {
          Dashboard: 'dashboard',
          Settings: 'settings',
        },
      },
    },
  },
};

const RootNavigator = React.forwardRef((props, ref) => {
  const { isAuthenticated, isLoading } = useAuth();

  return (
    <NavigationContainer
      ref={ref}
      linking={linking}
      onReady={() => {}}
    >
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          animation: 'fade',
        }}
      >
        {isLoading ? (
          <Stack.Screen name={ROUTES.SPLASH} component={SplashScreen} />
        ) : isAuthenticated ? (
          <Stack.Screen
            name={ROUTES.MAIN}
            component={DrawerNavigator}
            options={{ animation: 'fade' }}
          />
        ) : (
          <Stack.Screen
            name={ROUTES.AUTH}
            component={AuthNavigator}
            options={{ animation: 'fade' }}
          />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
});

RootNavigator.displayName = 'RootNavigator';

export default RootNavigator;
