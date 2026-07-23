import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Button,
  Card,
  ProfileHeader,
  StatTile,
  apiClient,
  colors,
  roleAccentColors,
  spacing,
  typography,
  useAuth,
} from 'core';
import { MOCK_GOALS, MOCK_SESSIONS } from '../data';
import type { Session } from '../data';

const ACCENT = roleAccentColors.student;
const GOALS_BEHIND_COUNT = MOCK_GOALS.filter(goal => goal.status === 'behind').length;

export function DashboardScreen() {
  const { user, signOut } = useAuth();
  const [sessions, setSessions] = useState<Session[]>([]);

  useEffect(() => {
    apiClient.get('/student/sessions', MOCK_SESSIONS).then(setSessions);
  }, []);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <ProfileHeader
          name={user?.name ?? 'Student'}
          subtitle="Student dashboard"
          accentColor={ACCENT}
        />

        <View style={styles.statRow}>
          <StatTile
            value={`${sessions.length}`}
            label="Upcoming sessions"
            accentColor={ACCENT}
          />
          <StatTile
            value={`${GOALS_BEHIND_COUNT}`}
            label="Goals behind"
            accentColor={colors.warning}
          />
        </View>

        <Text style={styles.sectionTitle}>Upcoming sessions</Text>
        {sessions.map(session => (
          <Card key={session.id} accentColor={ACCENT} style={styles.card}>
            <Text style={styles.cardTitle}>{session.title}</Text>
            <Text style={styles.cardMeta}>
              {session.withName} · {session.whenLabel}
            </Text>
          </Card>
        ))}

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
  sectionTitle: {
    ...typography.overline,
    color: colors.textMuted,
    marginTop: spacing.sm,
  },
  card: {
    gap: spacing.xs,
  },
  cardTitle: {
    ...typography.body,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  cardMeta: {
    ...typography.caption,
    color: colors.textSecondary,
  },
});
