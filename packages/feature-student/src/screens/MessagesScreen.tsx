import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Avatar, Card, apiClient, colors, roleAccentColors, spacing, typography } from 'core';
import { MOCK_MESSAGES } from '../data';
import type { Message } from '../data';

const ACCENT = roleAccentColors.student;

export function MessagesScreen() {
  const [messages, setMessages] = useState<Message[]>([]);

  useEffect(() => {
    apiClient.get('/student/messages', MOCK_MESSAGES).then(setMessages);
  }, []);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <Text style={styles.title}>Messages</Text>
      <FlatList
        data={messages}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <View style={styles.row}>
              <Avatar name={item.fromName} size={32} accentColor={ACCENT} />
              <View style={styles.textColumn}>
                <Text style={styles.fromName}>{item.fromName}</Text>
                <Text style={styles.preview}>{item.preview}</Text>
              </View>
            </View>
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
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  textColumn: {
    flex: 1,
    gap: 2,
  },
  fromName: {
    ...typography.body,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  preview: {
    ...typography.caption,
    color: colors.textSecondary,
  },
});
