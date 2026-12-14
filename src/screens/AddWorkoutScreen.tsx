import React, { useEffect, useState } from 'react';
import { Keyboard } from 'react-native';
import MuscleGroupPickerModal from '../components/MuscleGroupPickerModal';
import WorkoutFormFields, { type SetRepPreset } from '../components/WorkoutFormFields';
import { useWorkouts } from '../hooks/useWorkouts';
import type { MainTabScreenProps } from '../navigation/types';
import type { MuscleGroup, WorkoutFormErrors, WorkoutFormValues } from '../types';
import { hasValidationErrors, validateWorkoutForm } from '../utils/validation';

type Props = MainTabScreenProps<'AddWorkout'>;

const INITIAL_FORM_VALUES: WorkoutFormValues = {
  title: '',
  muscleGroup: null,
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
  const [isGroupModalVisible, setIsGroupModalVisible] = useState<boolean>(false);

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
  }, [
    route.params?.prefillKey,
    route.params?.prefillTitle,
    route.params?.prefillMuscleGroup,
  ]);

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

  const persistWorkout = async (targetGroup: MuscleGroup): Promise<void> => {
    setIsSaving(true);
    try {
      await addWorkout({
        title: formValues.title,
        muscleGroup: targetGroup,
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
      navigation.setParams({
        prefillTitle: undefined,
        prefillMuscleGroup: undefined,
        prefillKey: undefined,
      });
      navigation.navigate('Workouts', {
        focusGroup: targetGroup,
        refreshKey: Date.now(),
      });
    } catch (err: unknown) {
      setSubmitWarning(
        err instanceof Error ? err.message : 'Kayıt eklenirken bir hata oluştu.'
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveWorkout = async (): Promise<void> => {
    Keyboard.dismiss();
    const validationErrors = validateWorkoutForm(formValues);
    const hasOtherErrors = Object.entries(validationErrors).some(
      ([key, val]) => key !== 'muscleGroup' && Boolean(val)
    );

    if (!formValues.muscleGroup && !hasOtherErrors) {
      setFormErrors({});
      setSubmitWarning('');
      setIsGroupModalVisible(true);
      return;
    }

    if (hasValidationErrors(validationErrors) || !formValues.muscleGroup) {
      setFormErrors(validationErrors);
      setSubmitWarning('Lütfen formdaki hatalı veya eksik alanları düzeltin.');
      return;
    }

    await persistWorkout(formValues.muscleGroup);
  };

  const handleSelectGroupAndSave = async (group: MuscleGroup): Promise<void> => {
    setIsGroupModalVisible(false);
    updateField('muscleGroup', group);
    await persistWorkout(group);
  };

  return (
    <>
      <WorkoutFormFields
        heading="Yeni Antrenman Kaydı"
        subheading="Önce hedef kas grubunu seç, ardından hareket bilgilerini gir."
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
      <MuscleGroupPickerModal
        visible={isGroupModalVisible}
        title="Hangi Kas Grubuna Eklemek İstiyorsun?"
        subtitle={
          formValues.title.trim()
            ? `"${formValues.title.trim()}" hareketini kaydetmek istediğin kas grubunu seç.`
            : 'Kaydetmek istediğin kas grubunu seç.'
        }
        onSelectGroup={(group) => void handleSelectGroupAndSave(group)}
        onClose={() => setIsGroupModalVisible(false)}
      />
    </>
  );
}
