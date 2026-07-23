export type RosterEntry = {
  id: string;
  studentName: string;
  attendance: 'present' | 'at-risk';
};

export type SessionNote = {
  id: string;
  studentName: string;
  note: string;
};

export const MOCK_ROSTER: RosterEntry[] = [
  { id: 'r1', studentName: 'Amara Student', attendance: 'present' },
  { id: 'r2', studentName: 'Wei L.', attendance: 'present' },
  { id: 'r3', studentName: 'Diego M.', attendance: 'at-risk' },
];

export const MOCK_SESSION_NOTES: SessionNote[] = [
  { id: 'n1', studentName: 'Amara Student', note: 'Strong grasp of quadratics.' },
  { id: 'n2', studentName: 'Wei L.', note: 'Needs more practice with word problems.' },
];
