import React, { useEffect, useRef, useState } from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import CustomButton from '../components/CustomButton';
import FormInput, { type TextInputRef } from '../components/FormInput';
import MuscleGroupSelector from '../components/MuscleGroupSelector';
import { BORDER_RADIUS, COLORS, FONT_SIZES, SPACING } from '../constants/theme';
import { MUSCLE_GROUPS } from '../context/WorkoutContext';
import { useWorkouts } from '../hooks/useWorkouts';
import type { MainTabScreenProps } from '../navigation/types';
import type { WorkoutFormErrors, WorkoutFormValues } from '../types';
import { hasValidationErrors, validateWorkoutForm } from '../utils/validation';

type Props = MainTabScreenProps<'AddWorkout'>;

interface SetRepPreset {
  readonly label: string;
  readonly sets: string;
  readonly reps: string;
}

const SET_REP_PRESETS: readonly SetRepPreset[] = [
  { label: '3 × 12 Klasik', sets: '3', reps: '12' },
  { label: '4 × 10 Hacim', sets: '4', reps: '10' },
  { label: '4 × 8 Güç', sets: '4', reps: '8' },
  { label: '5 × 5 Kuvvet', sets: '5', reps: '5' },
];

const INITIAL_FORM_VALUES: WorkoutFormValues = {
  title: '',
  muscleGroup: 'Göğüs',
  sets: '',
  reps: '',
  weightKg: '',
  durationMin: '',
  notes: '',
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

  const setsInputRef = useRef<TextInputRef>(null);
  const repsInputRef = useRef<TextInputRef>(null);
  const weightInputRef = useRef<TextInputRef>(null);
  const durationInputRef = useRef<TextInputRef>(null);
  const notesInputRef = useRef<TextInputRef>(null);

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
    weightInputRef.current?.focus();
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
    <KeyboardAvoidingView
      style={styles.keyboardContainer}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.contentContainer}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.heading}>Yeni Antrenman Kaydı</Text>
        <Text style={styles.subheading}>
          Hareket bilgilerini girerek günlük çalışma kaydını oluştur.
        </Text>

        {submitWarning ? (
          <View style={styles.warningBox}>
            <Text style={styles.warningText}>{submitWarning}</Text>
          </View>
        ) : null}

        <FormInput
          label="Hareket / Antrenman Adı *"
          value={formValues.title}
          onChangeText={(text) => updateField('title', text)}
          placeholder="Örn: Eğimli Sehpa Dambıl Göğüs Pres"
          errorMessage={formErrors.title}
          returnKeyType="next"
          onSubmitEditing={() => setsInputRef.current?.focus()}
        />

        <Text style={styles.groupLabel}>Hedef Kas Grubu *</Text>
        <MuscleGroupSelector
          options={MUSCLE_GROUPS}
          selectedOption={formValues.muscleGroup}
          onSelect={(group) => updateField('muscleGroup', group)}
        />

        <Text style={styles.groupLabel}>Hızlı Set × Tekrar Şablonu</Text>
        <View style={styles.presetRow}>
          {SET_REP_PRESETS.map((preset) => (
            <Pressable
              key={preset.label}
              onPress={() => applyPreset(preset)}
              style={styles.presetChip}
            >
              <Text style={styles.presetChipText}>{preset.label}</Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.rowFields}>
          <View style={styles.halfField}>
            <FormInput
              ref={setsInputRef}
              label="Set Sayısı *"
              value={formValues.sets}
              onChangeText={(text) => updateField('sets', text)}
              placeholder="Örn: 4"
              keyboardType="number-pad"
              errorMessage={formErrors.sets}
              returnKeyType="next"
              onSubmitEditing={() => repsInputRef.current?.focus()}
            />
          </View>
          <View style={styles.halfField}>
            <FormInput
              ref={repsInputRef}
              label="Tekrar Sayısı *"
              value={formValues.reps}
              onChangeText={(text) => updateField('reps', text)}
              placeholder="Örn: 10"
              keyboardType="number-pad"
              errorMessage={formErrors.reps}
              returnKeyType="next"
              onSubmitEditing={() => weightInputRef.current?.focus()}
            />
          </View>
        </View>

        <View style={styles.rowFields}>
          <View style={styles.halfField}>
            <FormInput
              ref={weightInputRef}
              label="Ağırlık (kg) *"
              value={formValues.weightKg}
              onChangeText={(text) => updateField('weightKg', text)}
              placeholder="Örn: 60"
              keyboardType="decimal-pad"
              errorMessage={formErrors.weightKg}
              returnKeyType="next"
              onSubmitEditing={() => durationInputRef.current?.focus()}
            />
          </View>
          <View style={styles.halfField}>
            <FormInput
              ref={durationInputRef}
              label="Süre (dk) *"
              value={formValues.durationMin}
              onChangeText={(text) => updateField('durationMin', text)}
              placeholder="Örn: 25"
              keyboardType="number-pad"
              errorMessage={formErrors.durationMin}
              returnKeyType="next"
              onSubmitEditing={() => notesInputRef.current?.focus()}
            />
          </View>
        </View>

        <FormInput
          ref={notesInputRef}
          label="Antrenman Notları (İsteğe Bağlı)"
          value={formValues.notes}
          onChangeText={(text) => updateField('notes', text)}
          placeholder="Tempo, dinlenme süresi veya form notu..."
          returnKeyType="done"
          blurOnSubmit
          onSubmitEditing={() => Keyboard.dismiss()}
          multiline
        />

        <CustomButton
          title={isSaving ? 'Kaydediliyor...' : 'Antrenmanı Kaydet'}
          onPress={() => void handleSaveWorkout()}
          disabled={isSaving}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  keyboardContainer: { flex: 1, backgroundColor: COLORS.background },
  screen: { flex: 1, backgroundColor: COLORS.background },
  contentContainer: { padding: SPACING.md, paddingBottom: SPACING.xxl },
  heading: { color: COLORS.text, fontSize: FONT_SIZES.xl, fontWeight: '800', marginBottom: SPACING.xs },
  subheading: { color: COLORS.textSecondary, fontSize: FONT_SIZES.sm, marginBottom: SPACING.md },
  warningBox: {
    backgroundColor: COLORS.errorSoft,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.error,
  },
  warningText: { color: COLORS.error, fontSize: FONT_SIZES.sm, fontWeight: '600' },
  groupLabel: { color: COLORS.textSecondary, fontSize: FONT_SIZES.sm, fontWeight: '600', marginBottom: SPACING.sm },
  presetRow: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm, marginBottom: SPACING.md },
  presetChip: {
    backgroundColor: COLORS.card,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  presetChipText: { color: COLORS.secondary, fontSize: FONT_SIZES.xs, fontWeight: '600' },
  rowFields: { flexDirection: 'row', gap: SPACING.sm },
  halfField: { flex: 1 },
});
