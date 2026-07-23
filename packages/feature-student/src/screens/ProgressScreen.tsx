import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Badge, Card, apiClient, colors, spacing, typography } from 'core';
import { MOCK_GOALS } from '../data';
import type { Goal } from '../data';

const STATUS_TONE: Record<Goal['status'], 'success' | 'warning' | 'neutral'> = {
  'on-track': 'success',
  behind: 'warning',
  done: 'neutral',
};

const STATUS_LABEL: Record<Goal['status'], string> = {
  'on-track': 'On track',
  behind: 'Behind',
  done: 'Done',
};

const STATUS_COLOR: Record<Goal['status'], string> = {
  'on-track': colors.success,
  behind: colors.warning,
  done: colors.textMuted,
};

export function ProgressScreen() {
  const [goals, setGoals] = useState<Goal[]>([]);

  useEffect(() => {
    apiClient.get('/student/goals', MOCK_GOALS).then(setGoals);
  }, []);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <Text style={styles.title}>Progress</Text>
      <FlatList
        data={goals}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <Card accentColor={STATUS_COLOR[item.status]} style={styles.card}>
            <Text style={styles.goalLabel}>{item.label}</Text>
            <Badge label={STATUS_LABEL[item.status]} tone={STATUS_TONE[item.status]} />
          </Card>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  title: {
    ...typography.h2,
    color: colors.textPrimary,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  listContent: {
    paddingHorizontal: spacing.xl,
    gap: spacing.sm,
  },
  card: {
    gap: spacing.sm,
  },
  goalLabel: {
    ...typography.body,
    color: colors.textPrimary,
  },
});
