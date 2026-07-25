import React from 'react';
import type { ComponentType } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { useAuth } from '../auth/AuthContext';
import { RoleSwitcherScreen } from '../auth/RoleSwitcherScreen';
import type { RoleModule } from '../moduleRegistry';

type Props = {
  modules: RoleModule[];
  SignInScreen?: ComponentType;
};

/**
 * The single composition seam in this app: it never imports a feature
 * package's screens directly. It only knows the RoleModule shape and picks
 * whichever entry matches the signed-in user's role. Adding a fourth role
 * means adding one more RoleModule to the array the shell app passes in —
 * RootShell itself doesn't change.
 *
 * SignInScreen defaults to the multi-role RoleSwitcherScreen. Single-role
 * apps (one apps/* shell per role) pass their own SignInScreen instead,
 * since there's nothing to "switch" between.
 */
export function RootShell({ modules, SignInScreen = RoleSwitcherScreen }: Props) {
  const { user } = useAuth();

  if (!user) {
    return (
      <NavigationContainer>
        <SignInScreen />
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
