import type { Role } from '../auth/types';

export type Action =
  | 'view:own-dashboard'
  | 'view:roster'
  | 'edit:session-notes'
  | 'view:caseload'
  | 'view:student-notes'
  | 'view:counselor-notes';

const PERMISSIONS: Record<Role, Action[]> = {
  student: ['view:own-dashboard'],
  instructor: ['view:own-dashboard', 'view:roster', 'edit:session-notes'],
  counselor: [
    'view:own-dashboard',
    'view:caseload',
    'view:student-notes',
    'view:counselor-notes',
  ],
};

/**
 * A plain lookup table, not a rules engine — intentionally. This is meant
 * to demonstrate permission-aware UI composition (screens conditionally
 * showing elements based on `can(role, action)`), not to be a general
 * authorization system.
 */
export function can(role: Role, action: Action): boolean {
  return PERMISSIONS[role]?.includes(action) ?? false;
}
