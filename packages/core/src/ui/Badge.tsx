import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, typography } from '../theme';

type Tone = 'neutral' | 'success' | 'warning';

type Props = {
  label: string;
  tone?: Tone;
};

export function Badge({ label, tone = 'neutral' }: Props) {
  return (
    <View style={[styles.badge, TONE_BACKGROUND[tone]]}>
      <Text style={[styles.text, TONE_TEXT[tone]]}>{label}</Text>
    </View>
  );
}

const TONE_BACKGROUND: Record<Tone, { backgroundColor: string }> = {
  neutral: { backgroundColor: colors.background },
  success: { backgroundColor: '#DCFCE7' },
  warning: { backgroundColor: '#FEF3C7' },
};

const TONE_TEXT: Record<Tone, { color: string }> = {
  neutral: { color: colors.textSecondary },
  success: { color: '#15803D' },
  warning: { color: '#92400E' },
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    alignSelf: 'flex-start',
  },
  text: {
    ...typography.caption,
    fontWeight: '600',
  },
});
