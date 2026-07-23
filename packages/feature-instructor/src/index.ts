import type { RoleModule } from 'core';
import { InstructorNavigator } from './navigation/InstructorNavigator';

export const instructorModule: RoleModule = {
  role: 'instructor',
  displayName: 'Instructor',
  Navigator: InstructorNavigator,
};
