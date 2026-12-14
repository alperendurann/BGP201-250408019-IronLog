import React, { useState } from 'react';
import { Keyboard, StyleSheet, Text, View } from 'react-native';
import CustomButton from '../components/CustomButton';
import WorkoutFormFields from '../components/WorkoutFormFields';
import { COLORS, FONT_SIZES, SPACING } from '../constants/theme';
import { useWorkouts } from '../hooks/useWorkouts';
import type { RootStackScreenProps } from '../navigation/types';
import type { WorkoutFormErrors, WorkoutFormValues } from '../types';
import { hasValidationErrors, validateWorkoutForm } from '../utils/validation';

type Props = RootStackScreenProps<'EditWorkout'>;

export default function EditWorkoutScreen({
  navigation,
  route,
}: Props): React.JSX.Element {
  const { getWorkoutById, updateWorkout } = useWorkouts();
  const workout = getWorkoutById(route.params.workoutId);

  const [formValues, setFormValues] = useState<WorkoutFormValues>(() => ({
    title: workout?.title ?? '',
    muscleGroup: workout?.muscleGroup ?? null,
    sets: workout ? String(workout.sets) : '',
    reps: workout ? String(workout.reps) : '',
    weightKg: workout ? String(workout.weightKg) : '',
    durationMin: workout ? String(workout.durationMin) : '',
    notes: workout?.notes ?? '',
    photoUri: workout?.photoUri,
  }));
  const [formErrors, setFormErrors] = useState<WorkoutFormErrors>({});
  const [submitWarning, setSubmitWarning] = useState<string>('');
  const [isSaving, setIsSaving] = useState<boolean>(false);

  if (!workout) {
    return (
      <View style={styles.centeredScreen}>
        <Text style={styles.missingTitle}>Düzenlenecek Kayıt Bulunamadı</Text>
        <CustomButton title="Geri Dön" onPress={() => navigation.goBack()} />
      </View>
    );
  }

  const updateField = <K extends keyof WorkoutFormValues>(
    field: K,
    value: WorkoutFormValues[K]
  ): void => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (field in formErrors) {
      setFormErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    setSubmitWarning('');
  };

  const handleUpdate = async (): Promise<void> => {
    Keyboard.dismiss();
    const validationErrors = validateWorkoutForm(formValues);
    if (hasValidationErrors(validationErrors) || !formValues.muscleGroup) {
      setFormErrors(validationErrors);
      setSubmitWarning('Lütfen formdaki hatalı veya eksik alanları düzeltin.');
      return;
    }

    setIsSaving(true);
    try {
      await updateWorkout(workout.id, {
        title: formValues.title,
        muscleGroup: formValues.muscleGroup,
        sets: Number(formValues.sets),
        reps: Number(formValues.reps),
        weightKg: Number(formValues.weightKg.replace(',', '.').trim()),
        durationMin: Number(formValues.durationMin),
        notes: formValues.notes,
        photoUri: formValues.photoUri,
      });
      navigation.goBack();
    } catch (err: unknown) {
      setSubmitWarning(
        err instanceof Error ? err.message : 'Kayıt güncellenirken hata oluştu.'
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <WorkoutFormFields
      heading="Antrenman Kaydını Düzenle"
      subheading="Değişiklikleri kaydederek antrenman bilgilerini güncelleyebilirsin."
      submitLabel={isSaving ? 'Güncelleniyor...' : 'Değişiklikleri Kaydet'}
      isSaving={isSaving}
      formValues={formValues}
      formErrors={formErrors}
      submitWarning={submitWarning}
      onChangeField={updateField}
      onSubmit={() => void handleUpdate()}
    />
  );
}

const styles = StyleSheet.create({
  centeredScreen: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.lg,
    gap: SPACING.md,
  },
  missingTitle: { color: COLORS.text, fontSize: FONT_SIZES.lg, fontWeight: '700' },
});
