export type Session = {
  id: string;
  title: string;
  withName: string;
  whenLabel: string;
};

export type Goal = {
  id: string;
  label: string;
  status: 'on-track' | 'behind' | 'done';
};

export type Message = {
  id: string;
  fromName: string;
  preview: string;
};

export const MOCK_SESSIONS: Session[] = [
  {
    id: 's1',
    title: 'Algebra II check-in',
    withName: 'Leo Instructor',
    whenLabel: 'Tomorrow, 3:00 PM',
  },
  {
    id: 's2',
    title: 'Study skills workshop',
    withName: 'Priya Counselor',
    whenLabel: 'Thursday, 10:00 AM',
  },
];

export const MOCK_GOALS: Goal[] = [
  { id: 'g1', label: 'Finish chapter 4 exercises', status: 'on-track' },
  { id: 'g2', label: 'Submit college essay draft', status: 'behind' },
  { id: 'g3', label: 'Weekly reading log', status: 'done' },
];

export const MOCK_MESSAGES: Message[] = [
  { id: 'm1', fromName: 'Leo Instructor', preview: 'Great job on the last quiz!' },
  {
    id: 'm2',
    fromName: 'Priya Counselor',
    preview: "Let's meet to talk about your schedule.",
  },
];
