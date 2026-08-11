import React from 'react';

import {
  createNativeStackNavigator,
} from '@react-navigation/native-stack';

import WelcomeScreen from '../screens/auth/WelcomeScreen';
import LoginScreen from '../screens/auth/LoginScreen';

const Stack = createNativeStackNavigator();

function AuthNavigator({onLogin}: any) {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}>

      <Stack.Screen name="Welcome">
        {props => (
          <WelcomeScreen
            {...props}
            onContinue={() =>
              props.navigation.navigate('Login')
            }
          />
        )}
      </Stack.Screen>

      <Stack.Screen name="Login">
        {props => (
          <LoginScreen
            {...props}
            onLogin={onLogin}
          />
        )}
      </Stack.Screen>

    </Stack.Navigator>
  );
}

export default AuthNavigator;