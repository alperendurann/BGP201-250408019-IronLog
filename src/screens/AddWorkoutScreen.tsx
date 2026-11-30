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
import { BORDER_RADIUS, COLORS, FONT_SIZES, SPACING } from '../constants/theme';
import { MUSCLE_GROUPS } from '../context/WorkoutContext';
import { useWorkouts } from '../hooks/useWorkouts';
import type { MainTabScreenProps } from '../navigation/types';
import type { MuscleGroup, WorkoutFormErrors, WorkoutFormValues } from '../types';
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
};

export default function AddWorkoutScreen({
  navigation,
  route,
}: Props): React.JSX.Element {
  const { addWorkout } = useWorkouts();
  const [formValues, setFormValues] = useState<WorkoutFormValues>(INITIAL_FORM_VALUES);
  const [formErrors, setFormErrors] = useState<WorkoutFormErrors>({});
  const [submitWarning, setSubmitWarning] = useState<string>('');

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

  const handleSaveWorkout = (): void => {
    Keyboard.dismiss();
    const validationErrors = validateWorkoutForm(formValues);

    if (hasValidationErrors(validationErrors)) {
      setFormErrors(validationErrors);
      setSubmitWarning('Lütfen formdaki hatalı veya eksik alanları düzeltin.');
      return;
    }

    const normalizedWeight = Number(formValues.weightKg.replace(',', '.').trim());
    addWorkout({
      title: formValues.title,
      muscleGroup: formValues.muscleGroup,
      sets: Number(formValues.sets),
      reps: Number(formValues.reps),
      weightKg: normalizedWeight,
      durationMin: Number(formValues.durationMin),
      notes: formValues.notes,
    });

    setFormValues(INITIAL_FORM_VALUES);
    setFormErrors({});
    setSubmitWarning('');
    navigation.setParams({ prefillTitle: undefined, prefillMuscleGroup: undefined });
    navigation.navigate('Workouts');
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
        <Text style={styles.heading}>Yeni Antrenman Ekle</Text>
        <Text style={styles.subheading}>
          Hareket detaylarını girerek günlük antrenman kaydını oluştur.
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
          placeholder="Örn: Incline Dumbbell Press"
          errorMessage={formErrors.title}
          returnKeyType="next"
          onSubmitEditing={() => setsInputRef.current?.focus()}
        />

        <Text style={styles.groupLabel}>Hedef Kas Grubu *</Text>
        <View style={styles.muscleChipContainer}>
          {MUSCLE_GROUPS.map((group: MuscleGroup) => {
            const isSelected = formValues.muscleGroup === group;
            return (
              <Pressable
                key={group}
                onPress={() => updateField('muscleGroup', group)}
                style={[styles.muscleChip, isSelected && styles.muscleChipSelected]}
              >
                <Text
                  style={[
                    styles.muscleChipText,
                    isSelected && styles.muscleChipTextSelected,
                  ]}
                >
                  {group}
                </Text>
              </Pressable>
            );
          })}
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
          label="Notlar (İsteğe Bağlı)"
          value={formValues.notes}
          onChangeText={(text) => updateField('notes', text)}
          placeholder="Antrenman hissi, RPE veya tempo notu..."
          returnKeyType="done"
          blurOnSubmit
          onSubmitEditing={() => Keyboard.dismiss()}
          multiline
        />

        <CustomButton title="Antrenmanı Kaydet" onPress={handleSaveWorkout} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  keyboardContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  contentContainer: {
    padding: SPACING.md,
    paddingBottom: SPACING.xxl,
  },
  heading: {
    color: COLORS.text,
    fontSize: FONT_SIZES.xl,
    fontWeight: '800',
    marginBottom: SPACING.xs,
  },
  subheading: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
    marginBottom: SPACING.md,
  },
  warningBox: {
    backgroundColor: COLORS.errorSoft,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.error,
  },
  warningText: {
    color: COLORS.error,
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
  },
  groupLabel: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    marginBottom: SPACING.sm,
  },
  muscleChipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  muscleChip: {
    backgroundColor: COLORS.surface,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.full,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  muscleChipSelected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  muscleChipText: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
  },
  muscleChipTextSelected: {
    color: COLORS.text,
  },
  rowFields: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  halfField: {
    flex: 1,
  },
});
