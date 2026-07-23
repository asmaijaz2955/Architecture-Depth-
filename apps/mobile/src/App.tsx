/**
 * @format
 */

import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider, RootShell } from 'core';
import type { RoleModule } from 'core';
import { studentModule } from 'feature-student';
import { instructorModule } from 'feature-instructor';
import { counselorModule } from 'feature-counselor';

const MODULES: RoleModule[] = [studentModule, instructorModule, counselorModule];

function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
      <AuthProvider>
        <RootShell modules={MODULES} />
      </AuthProvider>
    </SafeAreaProvider>
  );
}

export default App;
