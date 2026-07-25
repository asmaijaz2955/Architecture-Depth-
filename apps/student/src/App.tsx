/**
 * @format
 */

import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider, RootShell, SingleRoleSignInScreen } from 'core';
import type { RoleModule } from 'core';
import { studentModule } from 'feature-student';

const MODULES: RoleModule[] = [studentModule];

function StudentSignInScreen() {
  return <SingleRoleSignInScreen role="student" />;
}

function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
      <AuthProvider>
        <RootShell modules={MODULES} SignInScreen={StudentSignInScreen} />
      </AuthProvider>
    </SafeAreaProvider>
  );
}

export default App;
