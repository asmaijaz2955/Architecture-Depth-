import type { RoleModule } from 'core';
import { CounselorNavigator } from './navigation/CounselorNavigator';

export const counselorModule: RoleModule = {
  role: 'counselor',
  displayName: 'Counselor',
  Navigator: CounselorNavigator,
};
