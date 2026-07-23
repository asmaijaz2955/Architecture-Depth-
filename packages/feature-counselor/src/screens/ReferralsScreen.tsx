import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Badge, Card, apiClient, colors, spacing, typography } from 'core';
import { MOCK_REFERRALS } from '../data';
import type { Referral } from '../data';

const STATUS_COLOR: Record<Referral['status'], string> = {
  pending: colors.warning,
  completed: colors.success,
};

export function ReferralsScreen() {
  const [referrals, setReferrals] = useState<Referral[]>([]);

  useEffect(() => {
    apiClient.get('/counselor/referrals', MOCK_REFERRALS).then(setReferrals);
  }, []);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <Text style={styles.title}>Referrals</Text>
      <FlatList
        data={referrals}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <Card accentColor={STATUS_COLOR[item.status]} style={styles.card}>
            <Text style={styles.name}>{item.studentName}</Text>
            <Text style={styles.reason}>{item.reason}</Text>
            <Badge
              label={item.status === 'pending' ? 'Pending' : 'Completed'}
              tone={item.status === 'pending' ? 'warning' : 'success'}
            />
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
    gap: spacing.xs,
  },
  name: {
    ...typography.body,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  reason: {
    ...typography.caption,
    color: colors.textSecondary,
  },
});
