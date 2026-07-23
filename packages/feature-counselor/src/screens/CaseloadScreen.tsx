import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Avatar,
  Badge,
  Button,
  Card,
  ProfileHeader,
  apiClient,
  colors,
  roleAccentColors,
  spacing,
  useAuth,
} from 'core';
import { MOCK_CASELOAD } from '../data';
import type { CaseloadEntry } from '../data';

const ACCENT = roleAccentColors.counselor;

export function CaseloadScreen() {
  const { user, signOut } = useAuth();
  const [caseload, setCaseload] = useState<CaseloadEntry[]>([]);

  useEffect(() => {
    apiClient.get('/counselor/caseload', MOCK_CASELOAD).then(setCaseload);
  }, []);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <ProfileHeader
          name={user?.name ?? 'Counselor'}
          subtitle="Counselor caseload"
          accentColor={ACCENT}
        />
      </View>

      <FlatList
        data={caseload}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <Card
            accentColor={item.priority === 'high' ? colors.warning : undefined}
            style={styles.card}
          >
            <View style={styles.row}>
              <Avatar name={item.studentName} size={32} accentColor={ACCENT} />
              <Text style={styles.name}>{item.studentName}</Text>
            </View>
            {item.priority === 'high' && <Badge label="High priority" tone="warning" />}
          </Card>
        )}
        ListFooterComponent={
          <Button label="Sign out" variant="secondary" accentColor={ACCENT} onPress={signOut} />
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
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
    fontSize: 14,
    color: colors.textPrimary,
  },
});
