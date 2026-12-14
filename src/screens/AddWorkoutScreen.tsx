import React, { useEffect, useState } from 'react';
import { Keyboard } from 'react-native';
import WorkoutFormFields, { type SetRepPreset } from '../components/WorkoutFormFields';
import { useWorkouts } from '../hooks/useWorkouts';
import type { MainTabScreenProps } from '../navigation/types';
import type { WorkoutFormErrors, WorkoutFormValues } from '../types';
import { hasValidationErrors, validateWorkoutForm } from '../utils/validation';

type Props = MainTabScreenProps<'AddWorkout'>;

const INITIAL_FORM_VALUES: WorkoutFormValues = {
  title: '',
  muscleGroup: 'Göğüs',
  sets: '',
  reps: '',
  weightKg: '',
  durationMin: '',
  notes: '',
  photoUri: undefined,
};

export default function AddWorkoutScreen({
  navigation,
  route,
}: Props): React.JSX.Element {
  const { addWorkout } = useWorkouts();
  const [formValues, setFormValues] = useState<WorkoutFormValues>(INITIAL_FORM_VALUES);
  const [formErrors, setFormErrors] = useState<WorkoutFormErrors>({});
  const [submitWarning, setSubmitWarning] = useState<string>('');
  const [isSaving, setIsSaving] = useState<boolean>(false);

  useEffect(() => {
    const prefillTitle = route.params?.prefillTitle;
    const prefillMuscleGroup = route.params?.prefillMuscleGroup;
    if (prefillTitle || prefillMuscleGroup) {
      setFormValues((prev) => ({
        ...prev,
        title: prefillTitle ?? prev.title,
        muscleGroup: prefillMuscleGroup ?? prev.muscleGroup,
      }));
      setFormErrors({});
      setSubmitWarning('');
    }
  }, [route.params?.prefillTitle, route.params?.prefillMuscleGroup]);

  const updateField = <K extends keyof WorkoutFormValues>(
    field: K,
    value: WorkoutFormValues[K]
  ): void => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (field in formErrors) {
      setFormErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitWarning) {
      setSubmitWarning('');
    }
  };

  const applyPreset = (preset: SetRepPreset): void => {
    setFormValues((prev) => ({ ...prev, sets: preset.sets, reps: preset.reps }));
    setFormErrors((prev) => ({ ...prev, sets: undefined, reps: undefined }));
  };

  const handleSaveWorkout = async (): Promise<void> => {
    Keyboard.dismiss();
    const validationErrors = validateWorkoutForm(formValues);
    if (hasValidationErrors(validationErrors)) {
      setFormErrors(validationErrors);
      setSubmitWarning('Lütfen formdaki hatalı veya eksik alanları düzeltin.');
      return;
    }

    setIsSaving(true);
    try {
      await addWorkout({
        title: formValues.title,
        muscleGroup: formValues.muscleGroup,
        sets: Number(formValues.sets),
        reps: Number(formValues.reps),
        weightKg: Number(formValues.weightKg.replace(',', '.').trim()),
        durationMin: Number(formValues.durationMin),
        notes: formValues.notes,
        photoUri: formValues.photoUri,
      });

      setFormValues(INITIAL_FORM_VALUES);
      setFormErrors({});
      setSubmitWarning('');
      navigation.setParams({ prefillTitle: undefined, prefillMuscleGroup: undefined });
      navigation.navigate('Workouts');
    } catch (err: unknown) {
      setSubmitWarning(
        err instanceof Error ? err.message : 'Kayıt eklenirken bir hata oluştu.'
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <WorkoutFormFields
      heading="Yeni Antrenman Kaydı"
      subheading="Hareket bilgilerini girerek günlük çalışma kaydını oluştur."
      submitLabel={isSaving ? 'Kaydediliyor...' : 'Antrenmanı Kaydet'}
      isSaving={isSaving}
      showPresets
      formValues={formValues}
      formErrors={formErrors}
      submitWarning={submitWarning}
      onChangeField={updateField}
      onApplyPreset={applyPreset}
      onSubmit={() => void handleSaveWorkout()}
    />
  );
}
