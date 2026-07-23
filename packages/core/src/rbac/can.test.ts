import { can } from './can';

test('students can only view their own dashboard', () => {
  expect(can('student', 'view:own-dashboard')).toBe(true);
  expect(can('student', 'view:roster')).toBe(false);
  expect(can('student', 'view:caseload')).toBe(false);
});

test('instructors can manage session notes and view the roster, but not counselor notes', () => {
  expect(can('instructor', 'view:roster')).toBe(true);
  expect(can('instructor', 'edit:session-notes')).toBe(true);
  expect(can('instructor', 'view:counselor-notes')).toBe(false);
});

test('counselors can view student and counselor notes, but not the instructor roster', () => {
  expect(can('counselor', 'view:student-notes')).toBe(true);
  expect(can('counselor', 'view:counselor-notes')).toBe(true);
  expect(can('counselor', 'view:roster')).toBe(false);
});
