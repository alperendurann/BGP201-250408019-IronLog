import React, { useState } from 'react';
import { Keyboard, ScrollView, StyleSheet, Text, View } from 'react-native';
import CustomButton from '../components/CustomButton';
import FormInput from '../components/FormInput';
import { BORDER_RADIUS, COLORS, FONT_SIZES, SPACING } from '../constants/theme';
import { MUSCLE_GROUPS } from '../context/WorkoutContext';
import { useWorkouts } from '../hooks/useWorkouts';

const MIN_WEEKLY_TARGET = 1;
const MAX_WEEKLY_TARGET = 14;

export default function ProfileScreen(): React.JSX.Element {
  const { workouts, profile, stats, updateWeeklyTarget } = useWorkouts();
  const [targetInput, setTargetInput] = useState<string>(
    String(profile.weeklyTargetWorkouts)
  );
  const [targetError, setTargetError] = useState<string | undefined>(undefined);
  const [savedBanner, setSavedBanner] = useState<string>('');

  const handleSaveTarget = (): void => {
    Keyboard.dismiss();
    const parsedTarget = Number(targetInput.trim());
    if (
      !targetInput.trim() ||
      !Number.isInteger(parsedTarget) ||
      parsedTarget < MIN_WEEKLY_TARGET ||
      parsedTarget > MAX_WEEKLY_TARGET
    ) {
      setTargetError(
        `Haftalık hedef ${MIN_WEEKLY_TARGET} ile ${MAX_WEEKLY_TARGET} gün arasında tam sayı olmalıdır.`
      );
      setSavedBanner('');
      return;
    }

    updateWeeklyTarget(parsedTarget);
    setTargetError(undefined);
    setSavedBanner('Haftalık antrenman hedefi güncellendi.');
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.contentContainer}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.profileCard}>
        <View style={styles.avatarCircle}>
          <Text style={styles.avatarInitials}>AD</Text>
        </View>
        <Text style={styles.athleteName}>{profile.athleteName}</Text>
        <Text style={styles.athleteSub}>
          Favori Bölge: {profile.favoriteMuscleGroup} • Toplam {stats.totalDurationMin} dk antrenman
        </Text>
      </View>

      <View style={styles.goalCard}>
        <Text style={styles.sectionTitle}>Haftalık Antrenman Hedefi</Text>
        <FormInput
          label="Hedef Gün Sayısı (1 - 14)"
          value={targetInput}
          onChangeText={(text) => {
            setTargetInput(text);
            setTargetError(undefined);
            setSavedBanner('');
          }}
          placeholder="Örn: 4"
          keyboardType="number-pad"
          returnKeyType="done"
          onSubmitEditing={handleSaveTarget}
          errorMessage={targetError}
        />
        {savedBanner ? <Text style={styles.successText}>{savedBanner}</Text> : null}
        <CustomButton
          title="Hedefi Güncelle"
          variant="secondary"
          onPress={handleSaveTarget}
        />
      </View>

      <View style={styles.breakdownCard}>
        <Text style={styles.sectionTitle}>Kas Grubu Dağılımı</Text>
        {MUSCLE_GROUPS.map((group) => {
          const count = workouts.filter((item) => item.muscleGroup === group).length;
          return (
            <View key={group} style={styles.breakdownRow}>
              <Text style={styles.groupName}>{group}</Text>
              <Text style={styles.groupCount}>{count} antrenman</Text>
            </View>
          );
        })}
      </View>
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
    gap: SPACING.md,
  },
  profileCard: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  avatarCircle: {
    width: SPACING.xxl + SPACING.md,
    height: SPACING.xxl + SPACING.md,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.primarySoft,
    borderWidth: 2,
    borderColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.sm,
  },
  avatarInitials: {
    color: COLORS.primary,
    fontSize: FONT_SIZES.xl,
    fontWeight: '800',
  },
  athleteName: {
    color: COLORS.text,
    fontSize: FONT_SIZES.xl,
    fontWeight: '800',
    marginBottom: SPACING.xs,
  },
  athleteSub: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
    textAlign: 'center',
  },
  goalCard: {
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
  successText: {
    color: COLORS.success,
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
    marginBottom: SPACING.sm,
  },
  breakdownCard: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  breakdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  groupName: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.md,
  },
  groupCount: {
    color: COLORS.text,
    fontSize: FONT_SIZES.md,
    fontWeight: '700',
  },
});
