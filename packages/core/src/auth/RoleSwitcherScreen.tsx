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

const ROLES: Role[] = ['student', 'instructor', 'counselor'];

/**
 * Stands in for a real login screen. There's no backend behind this demo —
 * picking a role signs you in as that role's fixed demo user, so the
 * RootShell has a session to route on.
 */
export function RoleSwitcherScreen() {
  const { signIn } = useAuth();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.content}>
        <Text style={styles.title}>Cohort</Text>
        <Text style={styles.subtitle}>Pick a demo role to sign in as</Text>

        <View style={styles.cards}>
          {ROLES.map(role => {
            const accentColor = roleAccentColors[role];
            const user = DEMO_USERS[role];
            return (
              <Pressable key={role} onPress={() => signIn(role)}>
                {({ pressed }) => (
                  <Card accentColor={accentColor} style={pressed && styles.cardPressed}>
                    <View style={styles.cardRow}>
                      <Avatar name={user.name} accentColor={accentColor} />
                      <View style={styles.cardText}>
                        <Text style={styles.userName}>{user.name}</Text>
                        <Text style={[styles.roleLabel, { color: accentColor }]}>
                          {role}
                        </Text>
                      </View>
                    </View>
                    <Text style={styles.description}>{ROLE_DESCRIPTIONS[role]}</Text>
                  </Card>
                )}
              </Pressable>
            );
          })}
        </View>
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
  cards: {
    gap: spacing.md,
    marginTop: spacing.lg,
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
