import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing } from '../theme';

type Props = {
  value: string;
  label: string;
  accentColor?: string;
};

/** A dashboard-style stat tile — replaces sentence-style stats like "3 students · 1 flagged at-risk". */
export function StatTile({ value, label, accentColor = colors.primary }: Props) {
  return (
    <View style={[styles.tile, { borderTopColor: accentColor }]}>
      <Text style={[styles.value, { color: accentColor }]}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tile: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    borderTopWidth: 3,
    padding: spacing.md,
    gap: 2,
  },
  value: {
    fontSize: 22,
    fontWeight: '700',
  },
  label: {
    fontSize: 12,
    color: colors.textSecondary,
  },
});
