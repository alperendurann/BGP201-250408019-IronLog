import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { BORDER_RADIUS, COLORS, FONT_SIZES, SPACING } from '../constants/theme';
import { MUSCLE_GROUPS } from '../context/WorkoutContext';
import type { Workout } from '../types';

export interface MuscleBreakdownCardProps {
  workouts: Workout[];
  totalWorkouts: number;
}

export default function MuscleBreakdownCard({
  workouts,
  totalWorkouts,
}: MuscleBreakdownCardProps): React.JSX.Element {
  return (
    <View style={styles.breakdownCard}>
      <Text style={styles.sectionTitle}>
        Kas Grubu Dağılımı ({totalWorkouts} Kayıt)
      </Text>
      {MUSCLE_GROUPS.map((group) => {
        const count = workouts.filter((item) => item.muscleGroup === group).length;
        const percent =
          totalWorkouts > 0 ? Math.round((count / totalWorkouts) * 100) : 0;
        return (
          <View key={group} style={styles.breakdownItem}>
            <View style={styles.breakdownHeader}>
              <Text style={styles.groupName}>{group}</Text>
              <Text style={styles.groupCount}>
                {count} antrenman (%{percent})
              </Text>
            </View>
            <View style={styles.barTrack}>
              <View style={[styles.barFill, { width: `${percent}%` }]} />
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  breakdownCard: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    marginBottom: SPACING.md,
  },
  breakdownItem: { marginBottom: SPACING.md },
  breakdownHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.xs,
  },
  groupName: { color: COLORS.textSecondary, fontSize: FONT_SIZES.sm, fontWeight: '600' },
  groupCount: { color: COLORS.text, fontSize: FONT_SIZES.xs, fontWeight: '700' },
  barTrack: {
    height: SPACING.xs + 2,
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.xs,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.xs,
  },
});
