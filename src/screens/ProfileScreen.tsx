import React, { useState } from 'react';
import { Keyboard, ScrollView, StyleSheet, Text, View } from 'react-native';
import CustomButton from '../components/CustomButton';
import FormInput from '../components/FormInput';
import MuscleGroupSelector from '../components/MuscleGroupSelector';
import { BORDER_RADIUS, COLORS, FONT_SIZES, SPACING } from '../constants/theme';
import { MUSCLE_GROUPS } from '../context/WorkoutContext';
import { useWorkouts } from '../hooks/useWorkouts';
import type { MuscleGroup, ProfileFormErrors } from '../types';
import { hasValidationErrors, validateProfileForm } from '../utils/validation';

const AVATAR_SIZE = 72;

function getInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) {
    return 'SP';
  }
  return parts
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? '')
    .join('');
}

export default function ProfileScreen(): React.JSX.Element {
  const { workouts, profile, stats, updateProfile } = useWorkouts();
  const [nameInput, setNameInput] = useState<string>(profile.athleteName);
  const [weightInput, setWeightInput] = useState<string>(
    String(profile.bodyWeightKg)
  );
  const [targetInput, setTargetInput] = useState<string>(
    String(profile.weeklyTargetWorkouts)
  );
  const [favoriteGroup, setFavoriteGroup] = useState<MuscleGroup>(
    profile.favoriteMuscleGroup
  );
  const [errors, setErrors] = useState<ProfileFormErrors>({});
  const [savedBanner, setSavedBanner] = useState<string>('');

  const handleSaveProfile = (): void => {
    Keyboard.dismiss();
    const validationErrors = validateProfileForm(
      nameInput,
      weightInput,
      targetInput
    );

    if (hasValidationErrors(validationErrors)) {
      setErrors(validationErrors);
      setSavedBanner('');
      return;
    }

    updateProfile({
      athleteName: nameInput,
      bodyWeightKg: Number(weightInput.replace(',', '.').trim()),
      weeklyTargetWorkouts: Number(targetInput.trim()),
      favoriteMuscleGroup: favoriteGroup,
    });
    setErrors({});
    setSavedBanner('Profil ve antrenman hedeflerin başarıyla güncellendi.');
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.contentContainer}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.profileCard}>
        <View style={styles.avatarCircle}>
          <Text style={styles.avatarInitials}>{getInitials(profile.athleteName)}</Text>
        </View>
        <Text style={styles.athleteName}>{profile.athleteName}</Text>
        <View style={styles.pillsRow}>
          <View style={styles.infoPill}>
            <Text style={styles.infoPillText}>{profile.bodyWeightKg} kg</Text>
          </View>
          <View style={styles.infoPill}>
            <Text style={styles.infoPillText}>
              Hedef: Haftada {profile.weeklyTargetWorkouts} Gün
            </Text>
          </View>
          <View style={styles.infoPill}>
            <Text style={styles.infoPillText}>Favori: {profile.favoriteMuscleGroup}</Text>
          </View>
        </View>
      </View>

      <View style={styles.formCard}>
        <Text style={styles.sectionTitle}>Profil ve Hedef Ayarları</Text>

        <FormInput
          label="Sporcu Adı Soyadı"
          value={nameInput}
          onChangeText={(text) => {
            setNameInput(text);
            setErrors((prev) => ({ ...prev, athleteName: undefined }));
            setSavedBanner('');
          }}
          placeholder="Ad Soyad"
          errorMessage={errors.athleteName}
        />

        <View style={styles.rowFields}>
          <View style={styles.halfField}>
            <FormInput
              label="Vücut Ağırlığı (kg)"
              value={weightInput}
              onChangeText={(text) => {
                setWeightInput(text);
                setErrors((prev) => ({ ...prev, bodyWeightKg: undefined }));
                setSavedBanner('');
              }}
              placeholder="Örn: 78"
              keyboardType="decimal-pad"
              errorMessage={errors.bodyWeightKg}
            />
          </View>
          <View style={styles.halfField}>
            <FormInput
              label="Haftalık Hedef (Gün)"
              value={targetInput}
              onChangeText={(text) => {
                setTargetInput(text);
                setErrors((prev) => ({ ...prev, weeklyTargetWorkouts: undefined }));
                setSavedBanner('');
              }}
              placeholder="Örn: 4"
              keyboardType="number-pad"
              returnKeyType="done"
              errorMessage={errors.weeklyTargetWorkouts}
            />
          </View>
        </View>

        <Text style={styles.fieldLabel}>Favori Kas Grubu</Text>
        <MuscleGroupSelector
          options={MUSCLE_GROUPS}
          selectedOption={favoriteGroup}
          onSelect={(group) => {
            setFavoriteGroup(group);
            setSavedBanner('');
          }}
        />

        {savedBanner ? <Text style={styles.successText}>{savedBanner}</Text> : null}
        <CustomButton title="Ayarları Kaydet" onPress={handleSaveProfile} />
      </View>

      <View style={styles.breakdownCard}>
        <Text style={styles.sectionTitle}>Kas Grubu Dağılımı ({stats.totalWorkouts} Kayıt)</Text>
        {MUSCLE_GROUPS.map((group) => {
          const count = workouts.filter((item) => item.muscleGroup === group).length;
          const percent =
            stats.totalWorkouts > 0
              ? Math.round((count / stats.totalWorkouts) * 100)
              : 0;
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
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.background },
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
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: BORDER_RADIUS.avatar,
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
    marginBottom: SPACING.sm,
  },
  pillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: SPACING.sm,
  },
  infoPill: {
    backgroundColor: COLORS.surface,
    paddingHorizontal: SPACING.sm + SPACING.xs,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.pill,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  infoPillText: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
  },
  formCard: {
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
  rowFields: { flexDirection: 'row', gap: SPACING.sm },
  halfField: { flex: 1 },
  fieldLabel: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    marginBottom: SPACING.sm,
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
