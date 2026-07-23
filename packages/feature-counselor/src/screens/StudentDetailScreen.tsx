import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Avatar, Card, can, colors, roleAccentColors, spacing, typography, useAuth } from 'core';
import { MOCK_STUDENT_DETAIL } from '../data';

const ACCENT = roleAccentColors.counselor;
const STUDENT_ACCENT = roleAccentColors.student;

/**
 * A fixed demo student's detail view (no cross-tab navigation wired up —
 * this is an architecture demo, not a full app). Shows both the
 * student-notes and counselor-notes sections, each individually gated by
 * `can()`, so a counselor sees both while an instructor viewing the same
 * screen shape (if it were reused) would only see the first. The two note
 * cards use different accent colors so which permission unlocked which
 * section is visible at a glance.
 */
export function StudentDetailScreen() {
  const { user } = useAuth();
  const role = user?.role ?? 'counselor';

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Avatar name={MOCK_STUDENT_DETAIL.studentName} accentColor={STUDENT_ACCENT} />
          <Text style={styles.title}>{MOCK_STUDENT_DETAIL.studentName}</Text>
        </View>

        {can(role, 'view:student-notes') && (
          <Card accentColor={STUDENT_ACCENT} style={styles.card}>
            <Text style={styles.cardTitle}>Academic notes</Text>
            <Text style={styles.cardBody}>{MOCK_STUDENT_DETAIL.studentNotes}</Text>
          </Card>
        )}

        {can(role, 'view:counselor-notes') && (
          <Card accentColor={ACCENT} style={styles.card}>
            <Text style={styles.cardTitle}>Counselor notes</Text>
            <Text style={styles.cardBody}>{MOCK_STUDENT_DETAIL.counselorNotes}</Text>
          </Card>
        )}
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.sm,
  },
  title: {
    ...typography.h2,
    color: colors.textPrimary,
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
});
