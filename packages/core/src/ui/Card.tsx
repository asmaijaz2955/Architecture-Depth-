import React from 'react';
import { StyleSheet, View } from 'react-native';
import type { ViewProps } from 'react-native';
import { colors, spacing } from '../theme';

type Props = ViewProps & {
  accentColor?: string;
};

/**
 * `accentColor`, when given, draws a colored left border — used to
 * status-code a list row (attendance, priority, goal status) at a glance,
 * rather than relying on a Badge's text alone.
 */
export function Card({ style, accentColor, children, ...rest }: Props) {
  return (
    <View
      style={[styles.card, accentColor && styles.accented, accentColor && { borderLeftColor: accentColor }, style]}
      {...rest}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
  },
  accented: {
    borderLeftWidth: 4,
  },
});
