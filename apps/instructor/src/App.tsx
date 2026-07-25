/**
 * @format
 */

import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider, RootShell, SingleRoleSignInScreen } from 'core';
import type { RoleModule } from 'core';
import { instructorModule } from 'feature-instructor';

const MODULES: RoleModule[] = [instructorModule];

function InstructorSignInScreen() {
  return <SingleRoleSignInScreen role="instructor" />;
}

function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
      <AuthProvider>
        <RootShell modules={MODULES} SignInScreen={InstructorSignInScreen} />
      </AuthProvider>
    </SafeAreaProvider>
  );
}

export default App;
