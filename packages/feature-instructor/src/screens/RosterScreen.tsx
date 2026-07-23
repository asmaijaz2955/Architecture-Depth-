import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Avatar, Badge, Card, apiClient, colors, roleAccentColors, spacing, typography } from 'core';
import { MOCK_ROSTER } from '../data';
import type { RosterEntry } from '../data';

const ACCENT = roleAccentColors.instructor;
const ATTENDANCE_COLOR: Record<RosterEntry['attendance'], string> = {
  present: colors.success,
  'at-risk': colors.warning,
};

export function RosterScreen() {
  const [roster, setRoster] = useState<RosterEntry[]>([]);

  useEffect(() => {
    apiClient.get('/instructor/roster', MOCK_ROSTER).then(setRoster);
  }, []);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <Text style={styles.title}>Roster</Text>
      <FlatList
        data={roster}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <Card accentColor={ATTENDANCE_COLOR[item.attendance]} style={styles.card}>
            <View style={styles.row}>
              <Avatar name={item.studentName} size={32} accentColor={ACCENT} />
              <Text style={styles.name}>{item.studentName}</Text>
            </View>
            <Badge
              label={item.attendance === 'present' ? 'Present' : 'At risk'}
              tone={item.attendance === 'present' ? 'success' : 'warning'}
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  name: {
    ...typography.body,
    color: colors.textPrimary,
  },
});
