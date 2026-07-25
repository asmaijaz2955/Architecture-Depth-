/**
 * @format
 */

import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider, RootShell, SingleRoleSignInScreen } from 'core';
import type { RoleModule } from 'core';
import { counselorModule } from 'feature-counselor';

const MODULES: RoleModule[] = [counselorModule];

function CounselorSignInScreen() {
  return <SingleRoleSignInScreen role="counselor" />;
}

function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
      <AuthProvider>
        <RootShell modules={MODULES} SignInScreen={CounselorSignInScreen} />
      </AuthProvider>
    </SafeAreaProvider>
  );
}

export default App;
