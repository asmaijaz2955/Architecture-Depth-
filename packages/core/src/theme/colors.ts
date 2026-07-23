import type { Role } from '../auth/types';

export const colors = {
  primary: '#4F46E5',
  background: '#F3F4F6',
  surface: '#FFFFFF',
  surfaceDark: '#111827',
  border: '#E5E7EB',
  textPrimary: '#1A1A1A',
  textSecondary: '#6B7280',
  textMuted: '#9CA3AF',
  textOnDark: '#D1D5DB',
  success: '#16A34A',
  warning: '#D97706',
  danger: '#DC2626',
} as const;

/**
 * Each role gets its own accent, used consistently within that role's
 * screens (header, stat tiles, card accents, active tab tint) — a visual
 * echo of the architecture: independent modules, shared core primitives.
 */
export const roleAccentColors: Record<Role, string> = {
  student: '#4F46E5',
  instructor: '#0D9488',
  counselor: '#DB2777',
};
