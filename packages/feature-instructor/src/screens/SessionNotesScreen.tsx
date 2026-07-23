import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Button,
  Card,
  TextField,
  apiClient,
  can,
  colors,
  roleAccentColors,
  spacing,
  typography,
  useAuth,
} from 'core';
import { MOCK_SESSION_NOTES } from '../data';
import type { SessionNote } from '../data';

const ACCENT = roleAccentColors.instructor;

export function SessionNotesScreen() {
  const { user } = useAuth();
  const role = user?.role ?? 'instructor';
  const [notes, setNotes] = useState<SessionNote[]>([]);
  const [draft, setDraft] = useState('');

  useEffect(() => {
    apiClient.get('/instructor/session-notes', MOCK_SESSION_NOTES).then(setNotes);
  }, []);

  const canEdit = can(role, 'edit:session-notes');

  const handleSave = () => {
    if (!draft.trim()) {
      return;
    }
    setNotes(previous => [
      { id: `note-${previous.length}-${draft.length}`, studentName: 'New note', note: draft.trim() },
      ...previous,
    ]);
    setDraft('');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <Text style={styles.title}>Session notes</Text>

      {canEdit && (
        <>
          <TextField
            style={styles.input}
            placeholder="Add a note for your next session…"
            value={draft}
            onChangeText={setDraft}
          />
          <View style={styles.saveButtonWrapper}>
            <Button label="Save note" accentColor={ACCENT} onPress={handleSave} />
          </View>
        </>
      )}

      <FlatList
        data={notes}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <Card accentColor={ACCENT} style={styles.card}>
            <Text style={styles.studentName}>{item.studentName}</Text>
            <Text style={styles.note}>{item.note}</Text>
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
  input: {
    marginHorizontal: spacing.xl,
    marginBottom: spacing.sm,
  },
  saveButtonWrapper: {
    marginHorizontal: spacing.xl,
    marginBottom: spacing.md,
  },
  listContent: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
    gap: spacing.sm,
  },
  card: {
    gap: spacing.xs,
  },
  studentName: {
    ...typography.body,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  note: {
    ...typography.caption,
    color: colors.textSecondary,
  },
});
