import React from 'react';
import { render } from '@testing-library/react-native';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from 'core';
import { InstructorNavigator } from './InstructorNavigator';

test('renders without crashing', async () => {
  await render(
    <SafeAreaProvider>
      <AuthProvider>
        <NavigationContainer>
          <InstructorNavigator />
        </NavigationContainer>
      </AuthProvider>
    </SafeAreaProvider>,
  );
});
