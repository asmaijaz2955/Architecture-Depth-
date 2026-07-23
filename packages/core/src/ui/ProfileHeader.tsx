import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '../theme';
import { Avatar } from './Avatar';

type Props = {
  name: string;
  subtitle: string;
  accentColor?: string;
};

/** Avatar + greeting + role subtitle, tinted by accentColor. Shared across every role's first screen. */
export function ProfileHeader({ name, subtitle, accentColor = colors.primary }: Props) {
  const firstName = name.split(' ')[0];

  return (
    <View style={styles.row}>
      <Avatar name={name} accentColor={accentColor} />
      <View style={styles.text}>
        <Text style={styles.greeting}>Hi, {firstName}</Text>
        <Text style={[styles.subtitle, { color: accentColor }]}>{subtitle}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  text: {
    flex: 1,
  },
  greeting: {
    ...typography.h2,
    color: colors.textPrimary,
  },
  subtitle: {
    ...typography.caption,
    fontWeight: '600',
  },
});
