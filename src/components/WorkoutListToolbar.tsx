import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BORDER_RADIUS, COLORS, FONT_SIZES, SPACING } from '../constants/theme';

export type ListMode = 'flat' | 'section';
export type SortMode = 'newest' | 'weight' | 'volume';

export interface WorkoutListToolbarProps {
  listMode: ListMode;
  sortMode: SortMode;
  onChangeListMode: (mode: ListMode) => void;
  onCycleSortMode: () => void;
}

const MODE_BTN_HEIGHT = 32;

export default function WorkoutListToolbar({
  listMode,
  sortMode,
  onChangeListMode,
  onCycleSortMode,
}: WorkoutListToolbarProps): React.JSX.Element {
  const sortLabel =
    sortMode === 'newest'
      ? 'Sırala: Tarih'
      : sortMode === 'weight'
        ? 'Sırala: Ağırlık'
        : 'Sırala: Hacim';

  return (
    <View style={styles.toolbarRow}>
      <View style={styles.modeToggleGroup}>
        <Pressable
          onPress={() => onChangeListMode('flat')}
          style={[styles.modeBtn, listMode === 'flat' && styles.modeBtnActive]}
        >
          <Text style={[styles.modeBtnText, listMode === 'flat' && styles.modeBtnTextActive]}>
            Düz Liste
          </Text>
        </Pressable>
        <Pressable
          onPress={() => onChangeListMode('section')}
          style={[styles.modeBtn, listMode === 'section' && styles.modeBtnActive]}
        >
          <Text style={[styles.modeBtnText, listMode === 'section' && styles.modeBtnTextActive]}>
            Kas Grubu
          </Text>
        </Pressable>
      </View>

      <Pressable onPress={onCycleSortMode} style={styles.sortButton}>
        <Ionicons name="swap-vertical-outline" size={FONT_SIZES.sm} color={COLORS.secondary} />
        <Text style={styles.sortButtonText}>{sortLabel}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  toolbarRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  modeToggleGroup: { flexDirection: 'row', gap: SPACING.xs },
  modeBtn: {
    height: MODE_BTN_HEIGHT,
    paddingHorizontal: SPACING.sm + SPACING.xs,
    borderRadius: BORDER_RADIUS.sm,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modeBtnActive: { backgroundColor: COLORS.primarySoft, borderColor: COLORS.primary },
  modeBtnText: { color: COLORS.textSecondary, fontSize: FONT_SIZES.xs, fontWeight: '600' },
  modeBtnTextActive: { color: COLORS.primary, fontWeight: '700' },
  sortButton: {
    height: MODE_BTN_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    paddingHorizontal: SPACING.sm + SPACING.xs,
    borderRadius: BORDER_RADIUS.sm,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  sortButtonText: { color: COLORS.secondary, fontSize: FONT_SIZES.xs, fontWeight: '700' },
});
