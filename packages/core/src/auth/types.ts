export type Role = 'student' | 'instructor' | 'counselor';

export type User = {
  id: string;
  name: string;
  role: Role;
};
