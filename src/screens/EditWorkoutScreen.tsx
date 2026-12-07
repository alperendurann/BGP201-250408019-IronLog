import React, { useRef, useState } from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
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
    muscleGroup: workout?.muscleGroup ?? 'Göğüs',
    sets: workout ? String(workout.sets) : '',
    reps: workout ? String(workout.reps) : '',
    weightKg: workout ? String(workout.weightKg) : '',
    durationMin: workout ? String(workout.durationMin) : '',
    notes: workout?.notes ?? '',
  }));
  const [formErrors, setFormErrors] = useState<WorkoutFormErrors>({});
  const [submitWarning, setSubmitWarning] = useState<string>('');
  const [isSaving, setIsSaving] = useState<boolean>(false);

  const setsRef = useRef<TextInputRef>(null);
  const repsRef = useRef<TextInputRef>(null);
  const weightRef = useRef<TextInputRef>(null);
  const durationRef = useRef<TextInputRef>(null);
  const notesRef = useRef<TextInputRef>(null);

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
    setFormErrors((prev) => ({ ...prev, [field]: undefined }));
    setSubmitWarning('');
  };

  const handleUpdate = async (): Promise<void> => {
    Keyboard.dismiss();
    const validationErrors = validateWorkoutForm(formValues);
    if (hasValidationErrors(validationErrors)) {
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
    <KeyboardAvoidingView
      style={styles.keyboardContainer}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.contentContainer}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.heading}>Antrenman Kaydını Düzenle</Text>
        <Text style={styles.subheading}>
          Değişiklikleri kaydederek antrenman bilgilerini güncelleyebilirsin.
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
          placeholder="Hareket adı"
          errorMessage={formErrors.title}
          returnKeyType="next"
          onSubmitEditing={() => setsRef.current?.focus()}
        />

        <Text style={styles.groupLabel}>Hedef Kas Grubu *</Text>
        <MuscleGroupSelector
          options={MUSCLE_GROUPS}
          selectedOption={formValues.muscleGroup}
          onSelect={(group) => updateField('muscleGroup', group)}
        />

        <View style={styles.rowFields}>
          <View style={styles.halfField}>
            <FormInput
              ref={setsRef}
              label="Set Sayısı *"
              value={formValues.sets}
              onChangeText={(text) => updateField('sets', text)}
              placeholder="Örn: 4"
              keyboardType="number-pad"
              errorMessage={formErrors.sets}
              returnKeyType="next"
              onSubmitEditing={() => repsRef.current?.focus()}
            />
          </View>
          <View style={styles.halfField}>
            <FormInput
              ref={repsRef}
              label="Tekrar Sayısı *"
              value={formValues.reps}
              onChangeText={(text) => updateField('reps', text)}
              placeholder="Örn: 10"
              keyboardType="number-pad"
              errorMessage={formErrors.reps}
              returnKeyType="next"
              onSubmitEditing={() => weightRef.current?.focus()}
            />
          </View>
        </View>

        <View style={styles.rowFields}>
          <View style={styles.halfField}>
            <FormInput
              ref={weightRef}
              label="Ağırlık (kg) *"
              value={formValues.weightKg}
              onChangeText={(text) => updateField('weightKg', text)}
              placeholder="Örn: 60"
              keyboardType="decimal-pad"
              errorMessage={formErrors.weightKg}
              returnKeyType="next"
              onSubmitEditing={() => durationRef.current?.focus()}
            />
          </View>
          <View style={styles.halfField}>
            <FormInput
              ref={durationRef}
              label="Süre (dk) *"
              value={formValues.durationMin}
              onChangeText={(text) => updateField('durationMin', text)}
              placeholder="Örn: 25"
              keyboardType="number-pad"
              errorMessage={formErrors.durationMin}
              returnKeyType="next"
              onSubmitEditing={() => notesRef.current?.focus()}
            />
          </View>
        </View>

        <FormInput
          ref={notesRef}
          label="Antrenman Notları"
          value={formValues.notes}
          onChangeText={(text) => updateField('notes', text)}
          placeholder="Antrenman notu..."
          returnKeyType="done"
          blurOnSubmit
          onSubmitEditing={() => Keyboard.dismiss()}
          multiline
        />

        <CustomButton
          title={isSaving ? 'Güncelleniyor...' : 'Değişiklikleri Kaydet'}
          onPress={() => void handleUpdate()}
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
  centeredScreen: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.lg,
    gap: SPACING.md,
  },
  missingTitle: { color: COLORS.text, fontSize: FONT_SIZES.lg, fontWeight: '700' },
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
  rowFields: { flexDirection: 'row', gap: SPACING.sm },
  halfField: { flex: 1 },
});
