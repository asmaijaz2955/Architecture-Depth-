import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { useAuth } from '../auth/AuthContext';
import { RoleSwitcherScreen } from '../auth/RoleSwitcherScreen';
import type { RoleModule } from '../moduleRegistry';

type Props = {
  modules: RoleModule[];
};

/**
 * The single composition seam in this app: it never imports a feature
 * package's screens directly. It only knows the RoleModule shape and picks
 * whichever entry matches the signed-in user's role. Adding a fourth role
 * means adding one more RoleModule to the array the shell app passes in —
 * RootShell itself doesn't change.
 */
export function RootShell({ modules }: Props) {
  const { user } = useAuth();

  if (!user) {
    return (
      <NavigationContainer>
        <RoleSwitcherScreen />
      </NavigationContainer>
    );
  }

  const activeModule = modules.find(module => module.role === user.role);

  if (!activeModule) {
    throw new Error(`No RoleModule registered for role "${user.role}"`);
  }

  const { Navigator } = activeModule;

  return (
    <NavigationContainer>
      <Navigator />
    </NavigationContainer>
  );
}
