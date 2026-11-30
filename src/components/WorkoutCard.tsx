import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BORDER_RADIUS, COLORS, FONT_SIZES, SPACING } from '../constants/theme';
import type { Workout } from '../types';

export interface WorkoutCardProps {
  workout: Workout;
  onPress: (workoutId: string) => void;
}

export default function WorkoutCard({
  workout,
  onPress,
}: WorkoutCardProps): React.JSX.Element {
  const totalVolume = workout.sets * workout.reps * workout.weightKg;

  return (
    <Pressable
      onPress={() => onPress(workout.id)}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <View style={styles.headerRow}>
        <View style={styles.titleContainer}>
          <Text style={styles.titleText}>{workout.title}</Text>
          <Text style={styles.dateText}>{workout.date}</Text>
        </View>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{workout.muscleGroup}</Text>
        </View>
      </View>

      <View style={styles.metricsRow}>
        <View style={styles.metricItem}>
          <Ionicons name="layers-outline" size={FONT_SIZES.sm} color={COLORS.secondary} />
          <Text style={styles.metricText}>
            {workout.sets}x{workout.reps}
          </Text>
        </View>
        <View style={styles.metricItem}>
          <Ionicons name="barbell-outline" size={FONT_SIZES.sm} color={COLORS.secondary} />
          <Text style={styles.metricText}>{workout.weightKg} kg</Text>
        </View>
        <View style={styles.metricItem}>
          <Ionicons name="time-outline" size={FONT_SIZES.sm} color={COLORS.secondary} />
          <Text style={styles.metricText}>{workout.durationMin} dk</Text>
        </View>
        <View style={styles.metricItem}>
          <Ionicons name="flame-outline" size={FONT_SIZES.sm} color={COLORS.accent} />
          <Text style={styles.volumeText}>{totalVolume} kg hacim</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  cardPressed: {
    opacity: 0.85,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SPACING.sm,
  },
  titleContainer: {
    flex: 1,
    marginRight: SPACING.sm,
  },
  titleText: {
    color: COLORS.text,
    fontSize: FONT_SIZES.md,
    fontWeight: '700',
    marginBottom: SPACING.xs,
  },
  dateText: {
    color: COLORS.textMuted,
    fontSize: FONT_SIZES.xs,
  },
  badge: {
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.sm,
  },
  badgeText: {
    color: COLORS.primary,
    fontSize: FONT_SIZES.xs,
    fontWeight: '700',
  },
  metricsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
    paddingTop: SPACING.xs,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  metricItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  metricText: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
  },
  volumeText: {
    color: COLORS.accent,
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
  },
});
