import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import CustomButton from '../components/CustomButton';
import WorkoutCard from '../components/WorkoutCard';
import { BORDER_RADIUS, COLORS, FONT_SIZES, SPACING } from '../constants/theme';
import { MUSCLE_GROUPS } from '../context/WorkoutContext';
import { useWorkouts } from '../hooks/useWorkouts';
import type { MainTabScreenProps } from '../navigation/types';
import type { MuscleGroup } from '../types';

type Props = MainTabScreenProps<'Workouts'>;
type FilterOption = 'Tümü' | MuscleGroup;

const FILTER_OPTIONS: readonly FilterOption[] = ['Tümü', ...MUSCLE_GROUPS];

export default function WorkoutListScreen({ navigation }: Props): React.JSX.Element {
  const { workouts, stats } = useWorkouts();
  const [selectedFilter, setSelectedFilter] = useState<FilterOption>('Tümü');

  const filteredWorkouts =
    selectedFilter === 'Tümü'
      ? workouts
      : workouts.filter((item) => item.muscleGroup === selectedFilter);

  const handleOpenDetail = (workoutId: string): void => {
    navigation.navigate('WorkoutDetail', { workoutId });
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.contentContainer}
    >
      <View style={styles.summaryBanner}>
        <View>
          <Text style={styles.summaryTitle}>Toplam {workouts.length} Kayıt</Text>
          <Text style={styles.summarySubtitle}>
            Toplam Süre: {stats.totalDurationMin} dk • Hacim: {stats.totalVolumeKg} kg
          </Text>
        </View>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filterRow}
      >
        {FILTER_OPTIONS.map((option) => {
          const isSelected = option === selectedFilter;
          return (
            <Pressable
              key={option}
              onPress={() => setSelectedFilter(option)}
              style={[styles.filterChip, isSelected && styles.filterChipActive]}
            >
              <Text
                style={[
                  styles.filterChipText,
                  isSelected && styles.filterChipTextActive,
                ]}
              >
                {option}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      {filteredWorkouts.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyTitle}>Kayıt Bulunamadı</Text>
          <Text style={styles.emptyDescription}>
            Seçili kas grubunda henüz antrenman kaydı yok. Yeni bir hareket ekleyebilirsin.
          </Text>
          <CustomButton
            title="Yeni Antrenman Ekle"
            onPress={() => navigation.navigate('AddWorkout')}
          />
        </View>
      ) : (
        filteredWorkouts.map((item) => (
          <WorkoutCard
            key={item.id}
            workout={item}
            onPress={handleOpenDetail}
          />
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  contentContainer: {
    padding: SPACING.md,
    paddingBottom: SPACING.xxl,
  },
  summaryBanner: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  summaryTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    marginBottom: SPACING.xs,
  },
  summarySubtitle: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
  },
  filterRow: {
    gap: SPACING.sm,
    paddingBottom: SPACING.md,
  },
  filterChip: {
    backgroundColor: COLORS.surface,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.full,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  filterChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  filterChipText: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
  },
  filterChipTextActive: {
    color: COLORS.text,
  },
  emptyCard: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    gap: SPACING.sm,
  },
  emptyTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
  },
  emptyDescription: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
    textAlign: 'center',
    marginBottom: SPACING.xs,
  },
});
