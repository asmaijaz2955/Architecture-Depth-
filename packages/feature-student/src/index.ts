import type { RoleModule } from 'core';
import { StudentNavigator } from './navigation/StudentNavigator';

export const studentModule: RoleModule = {
  role: 'student',
  displayName: 'Student',
  Navigator: StudentNavigator,
};
