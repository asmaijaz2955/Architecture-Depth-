import type { TextStyle } from 'react-native';

export const typography = {
  h1: { fontSize: 28, fontWeight: '700' } satisfies TextStyle,
  h2: { fontSize: 18, fontWeight: '700' } satisfies TextStyle,
  body: { fontSize: 14, fontWeight: '400' } satisfies TextStyle,
  caption: { fontSize: 12, fontWeight: '500' } satisfies TextStyle,
  overline: {
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  } satisfies TextStyle,
} as const;
