import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import CustomButton from '../components/CustomButton';
import StatCard from '../components/StatCard';
import WorkoutCard from '../components/WorkoutCard';
import { BORDER_RADIUS, COLORS, FONT_SIZES, SPACING } from '../constants/theme';
import { useWorkouts } from '../hooks/useWorkouts';
import type { MainTabScreenProps } from '../navigation/types';

type Props = MainTabScreenProps<'Home'>;

const RECENT_LIMIT = 3;

export default function HomeScreen({ navigation }: Props): React.JSX.Element {
  const { workouts, profile, stats } = useWorkouts();
  const recentWorkouts = workouts.slice(0, RECENT_LIMIT);
  const progressRatio = Math.min(
    1,
    stats.totalWorkouts / Math.max(1, profile.weeklyTargetWorkouts)
  );
  const progressPercent = Math.round(progressRatio * 100);

  const handleOpenDetail = (workoutId: string): void => {
    navigation.navigate('WorkoutDetail', { workoutId });
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.contentContainer}
    >
      <View style={styles.heroCard}>
        <Text style={styles.greetingLabel}>Hoş geldin, {profile.athleteName}</Text>
        <Text style={styles.heroTitle}>IronLog Antrenman Günlüğü</Text>
        <Text style={styles.heroSubtitle}>
          Haftalık hedef ilerlemesi: {stats.totalWorkouts} / {profile.weeklyTargetWorkouts} antrenman (%{progressPercent})
        </Text>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${progressPercent}%` }]} />
        </View>
        <CustomButton
          title="+ Yeni Antrenman Kaydet"
          onPress={() => navigation.navigate('AddWorkout')}
        />
      </View>

      <Text style={styles.sectionTitle}>Genel Performans Özeti</Text>
      <View style={styles.statsRow}>
        <StatCard
          label="Antrenman"
          value={`${stats.totalWorkouts}`}
          iconName="fitness-outline"
        />
        <StatCard
          label="Toplam Set"
          value={`${stats.totalSets}`}
          iconName="layers-outline"
        />
        <StatCard
          label="Toplam Hacim"
          value={`${stats.totalVolumeKg} kg`}
          iconName="barbell-outline"
        />
      </View>

      <View style={styles.sectionHeaderRow}>
        <Text style={styles.sectionTitle}>Son Antrenmanlar</Text>
        <Text
          style={styles.linkText}
          onPress={() => navigation.navigate('Workouts')}
        >
          Tümünü Gör
        </Text>
      </View>

      {recentWorkouts.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyText}>
            Henüz kayıtlı bir antrenman bulunmuyor. İlk antrenmanını hemen ekle!
          </Text>
        </View>
      ) : (
        recentWorkouts.map((item) => (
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
  heroCard: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  greetingLabel: {
    color: COLORS.secondary,
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    marginBottom: SPACING.xs,
  },
  heroTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZES.xl,
    fontWeight: '800',
    marginBottom: SPACING.xs,
  },
  heroSubtitle: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
    marginBottom: SPACING.md,
  },
  progressTrack: {
    height: SPACING.sm,
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.full,
    overflow: 'hidden',
    marginBottom: SPACING.md,
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.full,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    marginBottom: SPACING.sm,
  },
  linkText: {
    color: COLORS.primary,
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    marginBottom: SPACING.sm,
  },
  statsRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginBottom: SPACING.lg,
  },
  emptyCard: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
  },
  emptyText: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
    textAlign: 'center',
  },
});
