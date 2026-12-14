import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import CustomButton from '../components/CustomButton';
import ExerciseAnimationPlayer from '../components/ExerciseAnimationPlayer';
import MuscleGroupPickerModal from '../components/MuscleGroupPickerModal';
import { BORDER_RADIUS, COLORS, FONT_SIZES, SPACING } from '../constants/theme';
import type { RootStackScreenProps } from '../navigation/types';
import type { MuscleGroup } from '../types';

type Props = RootStackScreenProps<'ExerciseDetail'>;

export default function ExerciseDetailScreen({
  navigation,
  route,
}: Props): React.JSX.Element {
  const { exercise } = route.params;
  const [isGroupModalVisible, setIsGroupModalVisible] = useState<boolean>(false);

  const handleConfirmGroup = (group: MuscleGroup): void => {
    setIsGroupModalVisible(false);
    navigation.navigate('MainTabs', {
      screen: 'AddWorkout',
      params: {
        prefillTitle: exercise.name,
        prefillMuscleGroup: group,
        prefillKey: Date.now(),
      },
    });
  };

  return (
    <>
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.contentContainer}
      >
      <ExerciseAnimationPlayer frameUrls={exercise.frameUrls} />

      <View style={styles.heroCard}>
        <View style={styles.badgeRow}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{exercise.muscleGroup}</Text>
          </View>
          <View style={styles.levelBadge}>
            <Text style={styles.levelBadgeText}>Seviye: {exercise.difficulty}</Text>
          </View>
        </View>

        <Text style={styles.title}>{exercise.name}</Text>
        <Text style={styles.equipmentText}>
          Kullanılan Ekipman: {exercise.equipmentLabel}
        </Text>
      </View>

      <View style={styles.planBanner}>
        <Text style={styles.planTitle}>Önerilen Çalışma Düzeni</Text>
        <Text style={styles.planValue}>{exercise.recommendedPlan}</Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.sectionTitle}>Hedeflenen Kas Grupları</Text>
        {exercise.primaryMuscles.map((muscle) => (
          <Text key={muscle} style={styles.muscleItem}>
            • {muscle}
          </Text>
        ))}
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.sectionTitle}>Adım Adım Uygulama Rehberi</Text>
        <Text style={styles.bodyText}>{exercise.description}</Text>
        <View style={styles.stepsList}>
          {exercise.steps.map((step) => (
            <Text key={step} style={styles.stepText}>
              {step}
            </Text>
          ))}
        </View>
      </View>

      <CustomButton
        title="Bu Hareketi Antrenman Günlüğüne Ekle"
        onPress={() => setIsGroupModalVisible(true)}
      />
    </ScrollView>

      <MuscleGroupPickerModal
        visible={isGroupModalVisible}
        subtitle={`"${exercise.name}" hareketini hangi kas grubuna eklemek istersin?`}
        recommendedGroup={exercise.muscleGroup}
        onSelectGroup={handleConfirmGroup}
        onClose={() => setIsGroupModalVisible(false)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.background },
  contentContainer: {
    padding: SPACING.md,
    paddingBottom: SPACING.xxl,
    gap: SPACING.md,
  },
  heroCard: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.sm,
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
  levelBadge: {
    backgroundColor: COLORS.accentSoft,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.sm,
  },
  levelBadgeText: {
    color: COLORS.accent,
    fontSize: FONT_SIZES.xs,
    fontWeight: '700',
  },
  title: {
    color: COLORS.text,
    fontSize: FONT_SIZES.xl,
    fontWeight: '800',
    marginBottom: SPACING.xs,
  },
  equipmentText: {
    color: COLORS.secondary,
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
  },
  planBanner: {
    backgroundColor: COLORS.cardElevated,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  planTitle: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
  },
  planValue: {
    color: COLORS.accent,
    fontSize: FONT_SIZES.md,
    fontWeight: '800',
  },
  infoCard: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZES.md,
    fontWeight: '700',
    marginBottom: SPACING.sm,
  },
  muscleItem: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
    marginBottom: SPACING.xs,
  },
  bodyText: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
    marginBottom: SPACING.sm,
  },
  stepsList: {
    gap: SPACING.sm,
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  stepText: {
    color: COLORS.text,
    fontSize: FONT_SIZES.sm,
  },
});
