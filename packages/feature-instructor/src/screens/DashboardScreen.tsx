import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Badge,
  Button,
  Card,
  ProfileHeader,
  StatTile,
  can,
  colors,
  roleAccentColors,
  spacing,
  typography,
  useAuth,
} from 'core';
import { MOCK_ROSTER } from '../data';

const ACCENT = roleAccentColors.instructor;
const AT_RISK_COUNT = MOCK_ROSTER.filter(entry => entry.attendance === 'at-risk').length;

/**
 * Same screen, two different views depending on role permissions: an
 * instructor sees the roster summary (they have `view:roster`) but not the
 * counselor-notes summary (they don't have `view:counselor-notes`) — the
 * locked card below makes that gate visible instead of just silently
 * omitting the section.
 */
export function DashboardScreen() {
  const { user, signOut } = useAuth();
  const role = user?.role ?? 'instructor';

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <ProfileHeader
          name={user?.name ?? 'Instructor'}
          subtitle="Instructor dashboard"
          accentColor={ACCENT}
        />

        {can(role, 'view:roster') && (
          <View style={styles.statRow}>
            <StatTile value={`${MOCK_ROSTER.length}`} label="Students" accentColor={ACCENT} />
            <StatTile
              value={`${AT_RISK_COUNT}`}
              label="At-risk"
              accentColor={colors.warning}
            />
          </View>
        )}

        {can(role, 'view:counselor-notes') ? (
          <Card accentColor={ACCENT} style={styles.card}>
            <Text style={styles.cardTitle}>Counselor notes</Text>
            <Text style={styles.cardBody}>No recent notes.</Text>
          </Card>
        ) : (
          <Card style={[styles.card, styles.lockedCard]}>
            <View style={styles.lockedHeader}>
              <Text style={styles.lockedTitle}>Counselor notes</Text>
              <Badge label="Restricted" tone="warning" />
            </View>
            <Text style={styles.lockedText}>
              Gated to the counselor role — `can(role, 'view:counselor-notes')`
              returns false for instructors.
            </Text>
          </Card>
        )}

        <Button label="Sign out" variant="secondary" accentColor={ACCENT} onPress={signOut} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.xl,
    gap: spacing.md,
  },
  statRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  card: {
    gap: spacing.xs,
  },
  cardTitle: {
    ...typography.body,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  cardBody: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  lockedCard: {
    backgroundColor: colors.background,
    borderStyle: 'dashed',
  },
  lockedHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  lockedTitle: {
    ...typography.body,
    fontWeight: '600',
    color: colors.textMuted,
  },
  lockedText: {
    ...typography.caption,
    color: colors.textMuted,
  },
});
