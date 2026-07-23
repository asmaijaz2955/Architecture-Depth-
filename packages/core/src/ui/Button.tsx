import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { colors, spacing, typography } from '../theme';

type Props = {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
  accentColor?: string;
};

export function Button({
  label,
  onPress,
  variant = 'primary',
  accentColor = colors.primary,
}: Props) {
  const isPrimary = variant === 'primary';

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        isPrimary
          ? { backgroundColor: accentColor }
          : { backgroundColor: `${accentColor}1A` },
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.label, { color: isPrimary ? colors.surface : accentColor }]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: 10,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
  },
  pressed: {
    opacity: 0.8,
  },
  label: {
    ...typography.body,
    fontWeight: '600',
  },
});
