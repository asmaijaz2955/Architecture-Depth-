import type { ComponentType } from 'react';
import type { Role } from './auth/types';

/**
 * The unit a team owns end to end: one role, one navigator, one display
 * name. The shell app collects one of these per feature package and hands
 * the array to RootShell, which mounts whichever module matches the signed
 * -in user's role.
 */
export type RoleModule = {
  role: Role;
  displayName: string;
  Navigator: ComponentType;
};
