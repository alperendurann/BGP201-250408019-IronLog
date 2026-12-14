import React, { useEffect, useState } from 'react';
import { Alert, Image, Keyboard, ScrollView, StyleSheet, Text, View } from 'react-native';
import CustomButton from '../components/CustomButton';
import FormInput from '../components/FormInput';
import MuscleBreakdownCard from '../components/MuscleBreakdownCard';
import MuscleGroupSelector from '../components/MuscleGroupSelector';
import PhotoPickerField from '../components/PhotoPickerField';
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
  const { workouts, profile, stats, updateProfile, updateAvatarUri } = useWorkouts();
  const [nameInput, setNameInput] = useState<string>(profile.athleteName);
  const [weightInput, setWeightInput] = useState<string>(String(profile.bodyWeightKg));
  const [targetInput, setTargetInput] = useState<string>(String(profile.weeklyTargetWorkouts));
  const [favoriteGroup, setFavoriteGroup] = useState<MuscleGroup>(profile.favoriteMuscleGroup);
  const [errors, setErrors] = useState<ProfileFormErrors>({});
  const [savedBanner, setSavedBanner] = useState<string>('');
  const [saveError, setSaveError] = useState<string>('');
  const [isSaving, setIsSaving] = useState<boolean>(false);

  useEffect(() => {
    setNameInput(profile.athleteName);
    setWeightInput(String(profile.bodyWeightKg));
    setTargetInput(String(profile.weeklyTargetWorkouts));
    setFavoriteGroup(profile.favoriteMuscleGroup);
  }, [
    profile.athleteName,
    profile.bodyWeightKg,
    profile.weeklyTargetWorkouts,
    profile.favoriteMuscleGroup,
  ]);

  const handleSaveProfile = async (): Promise<void> => {
    Keyboard.dismiss();
    const validationErrors = validateProfileForm(nameInput, weightInput, targetInput);
    if (hasValidationErrors(validationErrors)) {
      setErrors(validationErrors);
      setSavedBanner('');
      return;
    }

    setIsSaving(true);
    setSaveError('');
    try {
      await updateProfile({
        athleteName: nameInput,
        bodyWeightKg: Number(weightInput.replace(',', '.').trim()),
        weeklyTargetWorkouts: Number(targetInput.trim()),
        favoriteMuscleGroup: favoriteGroup,
      });
      setErrors({});
      setSavedBanner('Profil ve antrenman ayarların kaydedildi.');
    } catch (err: unknown) {
      setSaveError(
        err instanceof Error ? err.message : 'Profil ayarları kaydedilirken hata oluştu.'
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleAvatarChange = async (uri: string | undefined): Promise<void> => {
    setSaveError('');
    try {
      await updateAvatarUri(uri);
    } catch (err: unknown) {
      setSaveError(
        err instanceof Error ? err.message : 'Profil fotoğrafı güncellenemedi.'
      );
    }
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
          {profile.avatarUri ? (
            <Image
              source={{ uri: profile.avatarUri }}
              style={styles.avatarImage}
              resizeMode="cover"
            />
          ) : (
            <Text style={styles.avatarInitials}>{getInitials(profile.athleteName)}</Text>
          )}
        </View>
        <Text style={styles.athleteName}>{profile.athleteName}</Text>
        {user?.email ? <Text style={styles.emailText}>{user.email}</Text> : null}

        <View style={styles.avatarPickerBox}>
          <PhotoPickerField
            label=""
            photoUri={profile.avatarUri}
            onChangePhoto={(uri) => void handleAvatarChange(uri)}
            compact
          />
        </View>

        <View style={styles.summaryGrid}>
          <View style={styles.summaryBox}>
            <Text numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.8} style={styles.summaryValue}>
              {profile.bodyWeightKg} kg
            </Text>
            <Text numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.8} style={styles.summaryLabel}>
              Vücut Ağırlığı
            </Text>
          </View>
          <View style={styles.summaryBox}>
            <Text numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.8} style={styles.summaryValue}>
              {profile.weeklyTargetWorkouts} Gün
            </Text>
            <Text numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.8} style={styles.summaryLabel}>
              Haftalık Hedef
            </Text>
          </View>
          <View style={styles.summaryBox}>
            <Text numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.8} style={styles.summaryValue}>
              {profile.favoriteMuscleGroup}
            </Text>
            <Text numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.8} style={styles.summaryLabel}>
              Favori Bölge
            </Text>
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

        {saveError ? <Text style={styles.errorText}>{saveError}</Text> : null}
        {savedBanner ? <Text style={styles.successText}>{savedBanner}</Text> : null}
        <CustomButton
          title={isSaving ? 'Kaydediliyor...' : 'Ayarları Kaydet'}
          onPress={() => void handleSaveProfile()}
          disabled={isSaving}
        />
      </View>

      <MuscleBreakdownCard workouts={workouts} totalWorkouts={stats.totalWorkouts} />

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
    overflow: 'hidden',
    marginBottom: SPACING.sm,
  },
  avatarImage: { width: '100%', height: '100%' },
  avatarInitials: { color: COLORS.primary, fontSize: FONT_SIZES.xl, fontWeight: '800' },
  athleteName: { color: COLORS.text, fontSize: FONT_SIZES.xl, fontWeight: '800', marginBottom: SPACING.xs },
  emailText: { color: COLORS.textSecondary, fontSize: FONT_SIZES.sm, marginBottom: SPACING.sm },
  avatarPickerBox: { width: '100%', marginTop: SPACING.xs, marginBottom: SPACING.md },
  summaryGrid: { flexDirection: 'row', width: '100%', gap: SPACING.sm, marginTop: SPACING.xs },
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
  errorText: { color: COLORS.error, fontSize: FONT_SIZES.xs, fontWeight: '600', marginBottom: SPACING.sm },
  successText: { color: COLORS.success, fontSize: FONT_SIZES.xs, fontWeight: '600', marginBottom: SPACING.sm },
});
