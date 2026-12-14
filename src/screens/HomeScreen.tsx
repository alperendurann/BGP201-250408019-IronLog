import React from 'react';
import {
  ActivityIndicator,
  Image,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import CustomButton from '../components/CustomButton';
import StatCard from '../components/StatCard';
import WorkoutCard from '../components/WorkoutCard';
import { BORDER_RADIUS, COLORS, FONT_SIZES, SPACING } from '../constants/theme';
import { useWorkouts } from '../hooks/useWorkouts';
import type { MainTabScreenProps } from '../navigation/types';

type Props = MainTabScreenProps<'Home'>;

const RECENT_LIMIT = 3;
const MINI_AVATAR_SIZE = 44;

export default function HomeScreen({ navigation }: Props): React.JSX.Element {
  const {
    workouts,
    isWorkoutsLoading,
    workoutsError,
    profile,
    stats,
    refreshWorkouts,
  } = useWorkouts();
  const recentWorkouts = workouts.slice(0, RECENT_LIMIT);
  const progressRatio = Math.min(
    1,
    stats.totalWorkouts / Math.max(1, profile.weeklyTargetWorkouts)
  );
  const progressPercent = Math.round(progressRatio * 100);
  const estimatedCalories = stats.totalDurationMin * 7;

  const handleOpenDetail = (workoutId: string): void => {
    navigation.navigate('WorkoutDetail', { workoutId });
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.contentContainer}
      refreshControl={
        <RefreshControl
          refreshing={isWorkoutsLoading}
          onRefresh={() => void refreshWorkouts()}
          tintColor={COLORS.primary}
          colors={[COLORS.primary]}
        />
      }
    >
      <View style={styles.heroCard}>
        <View style={styles.heroTopRow}>
          {profile.avatarUri ? (
            <Image
              source={{ uri: profile.avatarUri }}
              style={styles.heroAvatar}
              resizeMode="cover"
            />
          ) : null}
          <View style={styles.heroTextColumn}>
            <Text style={styles.greetingLabel}>Hoş geldin, {profile.athleteName}</Text>
            <Text style={styles.heroTitle}>Bugünkü Hedefine Odaklan</Text>
          </View>
          <View style={styles.recordBadge}>
            <Ionicons name="trophy-outline" size={FONT_SIZES.sm} color={COLORS.accent} />
            <Text style={styles.recordBadgeText}>{stats.maxWeightKg} kg Rekor</Text>
          </View>
        </View>

        <Text style={styles.heroSubtitle}>
          Haftalık ilerleme: {stats.totalWorkouts} / {profile.weeklyTargetWorkouts} antrenman (%{progressPercent})
        </Text>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${progressPercent}%` }]} />
        </View>

        <View style={styles.heroActions}>
          <CustomButton
            title="+ Yeni Antrenman Kaydet"
            onPress={() => navigation.navigate('AddWorkout')}
          />
          <CustomButton
            title="Egzersiz Kütüphanesini Keşfet"
            variant="secondary"
            onPress={() => navigation.navigate('Exercises')}
          />
        </View>
      </View>

      {workoutsError ? (
        <View style={styles.errorCard}>
          <Text style={styles.errorText}>{workoutsError}</Text>
          <CustomButton
            title="Tekrar Dene"
            variant="secondary"
            onPress={() => void refreshWorkouts()}
          />
        </View>
      ) : null}

      <Text style={styles.sectionTitle}>Performans Özeti</Text>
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

      <View style={styles.energyStrip}>
        <View style={styles.energyItem}>
          <Ionicons name="time-outline" size={FONT_SIZES.md} color={COLORS.secondary} />
          <Text style={styles.energyText}>Toplam Süre: {stats.totalDurationMin} dk</Text>
        </View>
        <View style={styles.energyItem}>
          <Ionicons name="flame-outline" size={FONT_SIZES.md} color={COLORS.accent} />
          <Text style={styles.energyText}>Tahmini: {estimatedCalories} kalori</Text>
        </View>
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

      {isWorkoutsLoading && workouts.length === 0 ? (
        <View style={styles.emptyCard}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text style={styles.emptyText}>Antrenmanlar yükleniyor...</Text>
        </View>
      ) : recentWorkouts.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyText}>
            Henüz kayıtlı bir antrenman bulunmuyor. İlk antrenmanını hemen ekle!
          </Text>
          <CustomButton
            title="+ İlk Antrenmanını Ekle"
            onPress={() => navigation.navigate('AddWorkout')}
          />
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
  screen: { flex: 1, backgroundColor: COLORS.background },
  contentContainer: { padding: SPACING.md, paddingBottom: SPACING.xxl },
  heroCard: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  heroTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: SPACING.sm,
    marginBottom: SPACING.xs,
  },
  heroAvatar: {
    width: MINI_AVATAR_SIZE,
    height: MINI_AVATAR_SIZE,
    borderRadius: BORDER_RADIUS.avatar,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  heroTextColumn: { flex: 1 },
  greetingLabel: {
    color: COLORS.secondary,
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    marginBottom: SPACING.xs,
  },
  heroTitle: { color: COLORS.text, fontSize: FONT_SIZES.xl, fontWeight: '800' },
  recordBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    backgroundColor: COLORS.accentSoft,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.sm,
  },
  recordBadgeText: { color: COLORS.accent, fontSize: FONT_SIZES.xs, fontWeight: '700' },
  heroSubtitle: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
    marginTop: SPACING.xs,
    marginBottom: SPACING.sm,
  },
  progressTrack: {
    height: SPACING.sm,
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.xs,
    overflow: 'hidden',
    marginBottom: SPACING.md,
  },
  progressFill: { height: '100%', backgroundColor: COLORS.primary, borderRadius: BORDER_RADIUS.xs },
  heroActions: { gap: SPACING.sm },
  errorCard: {
    backgroundColor: COLORS.errorSoft,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.error,
    marginBottom: SPACING.md,
    gap: SPACING.sm,
  },
  errorText: { color: COLORS.error, fontSize: FONT_SIZES.sm, fontWeight: '600' },
  sectionHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sectionTitle: { color: COLORS.text, fontSize: FONT_SIZES.lg, fontWeight: '700', marginBottom: SPACING.sm },
  linkText: { color: COLORS.primary, fontSize: FONT_SIZES.sm, fontWeight: '600', marginBottom: SPACING.sm },
  statsRow: { flexDirection: 'row', gap: SPACING.sm, marginBottom: SPACING.sm },
  energyStrip: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.lg,
  },
  energyItem: { flexDirection: 'row', alignItems: 'center', gap: SPACING.xs },
  energyText: { color: COLORS.textSecondary, fontSize: FONT_SIZES.xs, fontWeight: '600' },
  emptyCard: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    gap: SPACING.md,
  },
  emptyText: { color: COLORS.textSecondary, fontSize: FONT_SIZES.sm, textAlign: 'center' },
});
