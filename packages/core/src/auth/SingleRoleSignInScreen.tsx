import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth, DEMO_USERS } from './AuthContext';
import type { Role } from './types';
import { Avatar } from '../ui/Avatar';
import { Card } from '../ui/Card';
import { colors, roleAccentColors, spacing, typography } from '../theme';

const ROLE_DESCRIPTIONS: Record<Role, string> = {
  student: 'Sessions, goals, and messages',
  instructor: 'Roster, session notes, and dashboards',
  counselor: 'Caseload, referrals, and student notes',
};

type Props = {
  role: Role;
};

/**
 * Single-role counterpart to RoleSwitcherScreen: stands in for a real login
 * screen in an app that only ever serves one role, so there's exactly one
 * demo user to sign in as instead of a picker across all three.
 */
export function SingleRoleSignInScreen({ role }: Props) {
  const { signIn } = useAuth();
  const accentColor = roleAccentColors[role];
  const user = DEMO_USERS[role];

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.content}>
        <Text style={styles.title}>Cohort</Text>
        <Text style={styles.subtitle}>Sign in to continue</Text>

        <Pressable onPress={() => signIn(role)}>
          {({ pressed }) => (
            <Card accentColor={accentColor} style={pressed && styles.cardPressed}>
              <View style={styles.cardRow}>
                <Avatar name={user.name} accentColor={accentColor} />
                <View style={styles.cardText}>
                  <Text style={styles.userName}>{user.name}</Text>
                  <Text style={[styles.roleLabel, { color: accentColor }]}>{role}</Text>
                </View>
              </View>
              <Text style={styles.description}>{ROLE_DESCRIPTIONS[role]}</Text>
            </Card>
          )}
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    padding: spacing.xl,
    gap: spacing.lg,
  },
  title: {
    ...typography.h1,
    color: colors.primary,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
  },
  cardPressed: {
    opacity: 0.85,
  },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.sm,
  },
  cardText: {
    flex: 1,
  },
  userName: {
    ...typography.body,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  roleLabel: {
    ...typography.overline,
  },
  description: {
    ...typography.caption,
    color: colors.textSecondary,
  },
});
