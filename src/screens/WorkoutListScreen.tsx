import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import CustomButton from '../components/CustomButton';
import MuscleGroupSelector from '../components/MuscleGroupSelector';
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
    <View style={styles.screen}>
      <View style={styles.topHeaderArea}>
        <View style={styles.summaryBanner}>
          <Text style={styles.summaryTitle}>Toplam {workouts.length} Antrenman Kaydı</Text>
          <Text style={styles.summarySubtitle}>
            Toplam Süre: {stats.totalDurationMin} dk • Toplam Hacim: {stats.totalVolumeKg} kg
          </Text>
        </View>

        <MuscleGroupSelector
          options={FILTER_OPTIONS}
          selectedOption={selectedFilter}
          onSelect={setSelectedFilter}
          horizontal
        />
      </View>

      <ScrollView contentContainerStyle={styles.listContent}>
        {filteredWorkouts.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>Kayıt Bulunamadı</Text>
            <Text style={styles.emptyDescription}>
              Seçili kas grubunda henüz antrenman kaydı bulunmuyor. Yeni bir hareket ekleyebilirsin.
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
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  topHeaderArea: {
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    backgroundColor: COLORS.background,
  },
  summaryBanner: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  summaryTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZES.md,
    fontWeight: '700',
    marginBottom: SPACING.xs,
  },
  summarySubtitle: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.xs,
  },
  listContent: {
    padding: SPACING.md,
    paddingBottom: SPACING.xxl,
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
