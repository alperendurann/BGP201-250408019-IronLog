import React, { useEffect, useState } from 'react';
import { Alert, Keyboard, ScrollView, StyleSheet, Text, View } from 'react-native';
import CustomButton from '../components/CustomButton';
import FormInput from '../components/FormInput';
import MuscleGroupSelector from '../components/MuscleGroupSelector';
import { BORDER_RADIUS, COLORS, FONT_SIZES, SPACING } from '../constants/theme';
import { MUSCLE_GROUPS } from '../context/WorkoutContext';
import { useAuth } from '../hooks/useAuth';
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
  const { user, logout } = useAuth();
  const { workouts, profile, stats, updateProfile } = useWorkouts();
  const [nameInput, setNameInput] = useState<string>(profile.athleteName);
  const [weightInput, setWeightInput] = useState<string>(String(profile.bodyWeightKg));
  const [targetInput, setTargetInput] = useState<string>(String(profile.weeklyTargetWorkouts));
  const [favoriteGroup, setFavoriteGroup] = useState<MuscleGroup>(profile.favoriteMuscleGroup);
  const [errors, setErrors] = useState<ProfileFormErrors>({});
  const [savedBanner, setSavedBanner] = useState<string>('');

  useEffect(() => {
    setNameInput(profile.athleteName);
  }, [profile.athleteName]);

  const handleSaveProfile = (): void => {
    Keyboard.dismiss();
    const validationErrors = validateProfileForm(nameInput, weightInput, targetInput);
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
    setSavedBanner('Profil ve antrenman ayarların kaydedildi.');
  };

  const handleConfirmLogout = (): void => {
    Alert.alert('Çıkış Yap', 'Mevcut oturumdan çıkış yapmak istiyor musun?', [
      { text: 'İptal', style: 'cancel' },
      {
        text: 'Çıkış Yap',
        style: 'destructive',
        onPress: () => void logout(),
      },
    ]);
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
        {user?.email ? <Text style={styles.emailText}>{user.email}</Text> : null}

        <View style={styles.summaryGrid}>
          <View style={styles.summaryBox}>
            <Text style={styles.summaryValue}>{profile.bodyWeightKg} kg</Text>
            <Text style={styles.summaryLabel}>Vücut Ağırlığı</Text>
          </View>
          <View style={styles.summaryBox}>
            <Text style={styles.summaryValue}>{profile.weeklyTargetWorkouts} Gün</Text>
            <Text style={styles.summaryLabel}>Haftalık Hedef</Text>
          </View>
          <View style={styles.summaryBox}>
            <Text style={styles.summaryValue}>{profile.favoriteMuscleGroup}</Text>
            <Text style={styles.summaryLabel}>Favori Bölge</Text>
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

        <FormInput
          label="Haftalık Antrenman Hedefi (Gün)"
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
            stats.totalWorkouts > 0 ? Math.round((count / stats.totalWorkouts) * 100) : 0;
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

      <CustomButton
        title="Oturumu Kapat (Çıkış Yap)"
        variant="danger"
        onPress={handleConfirmLogout}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.background },
  contentContainer: { padding: SPACING.md, paddingBottom: SPACING.xxl, gap: SPACING.md },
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
  avatarInitials: { color: COLORS.primary, fontSize: FONT_SIZES.xl, fontWeight: '800' },
  athleteName: { color: COLORS.text, fontSize: FONT_SIZES.xl, fontWeight: '800', marginBottom: SPACING.xs },
  emailText: { color: COLORS.textSecondary, fontSize: FONT_SIZES.sm, marginBottom: SPACING.md },
  summaryGrid: {
    flexDirection: 'row',
    width: '100%',
    gap: SPACING.sm,
    marginTop: SPACING.xs,
  },
  summaryBox: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.md,
    paddingVertical: SPACING.sm + SPACING.xs,
    paddingHorizontal: SPACING.xs,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryValue: { color: COLORS.text, fontSize: FONT_SIZES.sm, fontWeight: '800', marginBottom: SPACING.xs },
  summaryLabel: { color: COLORS.textMuted, fontSize: FONT_SIZES.xs, textAlign: 'center' },
  formCard: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  sectionTitle: { color: COLORS.text, fontSize: FONT_SIZES.lg, fontWeight: '700', marginBottom: SPACING.md },
  fieldLabel: { color: COLORS.textSecondary, fontSize: FONT_SIZES.sm, fontWeight: '600', marginBottom: SPACING.sm },
  successText: { color: COLORS.success, fontSize: FONT_SIZES.xs, fontWeight: '600', marginBottom: SPACING.sm },
  breakdownCard: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  breakdownItem: { marginBottom: SPACING.md },
  breakdownHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: SPACING.xs },
  groupName: { color: COLORS.textSecondary, fontSize: FONT_SIZES.sm, fontWeight: '600' },
  groupCount: { color: COLORS.text, fontSize: FONT_SIZES.xs, fontWeight: '700' },
  barTrack: { height: SPACING.xs + 2, backgroundColor: COLORS.surface, borderRadius: BORDER_RADIUS.xs, overflow: 'hidden' },
  barFill: { height: '100%', backgroundColor: COLORS.primary, borderRadius: BORDER_RADIUS.xs },
});
