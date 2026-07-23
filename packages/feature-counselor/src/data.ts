export type CaseloadEntry = {
  id: string;
  studentName: string;
  priority: 'standard' | 'high';
};

export type Referral = {
  id: string;
  studentName: string;
  reason: string;
  status: 'pending' | 'completed';
};

export const MOCK_CASELOAD: CaseloadEntry[] = [
  { id: 'c1', studentName: 'Amara Student', priority: 'standard' },
  { id: 'c2', studentName: 'Diego M.', priority: 'high' },
  { id: 'c3', studentName: 'Fatima K.', priority: 'standard' },
];

export const MOCK_REFERRALS: Referral[] = [
  {
    id: 'ref1',
    studentName: 'Diego M.',
    reason: 'Attendance concerns',
    status: 'pending',
  },
  {
    id: 'ref2',
    studentName: 'Fatima K.',
    reason: 'Course load adjustment',
    status: 'completed',
  },
];

export const MOCK_STUDENT_DETAIL = {
  studentName: 'Amara Student',
  studentNotes: 'Consistently engaged in class; on track academically.',
  counselorNotes: 'Requested help planning a lighter course load next term.',
};
