import React, { useRef } from 'react';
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
import { Ionicons } from '@expo/vector-icons';
import { BORDER_RADIUS, COLORS, FONT_SIZES, SPACING } from '../constants/theme';
import { MUSCLE_GROUPS } from '../context/WorkoutContext';
import type { WorkoutFormErrors, WorkoutFormValues } from '../types';
import CustomButton from './CustomButton';
import FormInput, { type TextInputRef } from './FormInput';
import MuscleGroupSelector from './MuscleGroupSelector';
import PhotoPickerField from './PhotoPickerField';

export interface SetRepPreset {
  readonly label: string;
  readonly sets: string;
  readonly reps: string;
}

export const SET_REP_PRESETS: readonly SetRepPreset[] = [
  { label: '3 × 12 Klasik', sets: '3', reps: '12' },
  { label: '4 × 10 Hacim', sets: '4', reps: '10' },
  { label: '4 × 8 Güç', sets: '4', reps: '8' },
  { label: '5 × 5 Kuvvet', sets: '5', reps: '5' },
];

export interface WorkoutFormFieldsProps {
  heading: string;
  subheading: string;
  submitLabel: string;
  isSaving: boolean;
  showPresets?: boolean;
  formValues: WorkoutFormValues;
  formErrors: WorkoutFormErrors;
  submitWarning: string;
  onChangeField: <K extends keyof WorkoutFormValues>(
    field: K,
    value: WorkoutFormValues[K]
  ) => void;
  onApplyPreset?: (preset: SetRepPreset) => void;
  onSubmit: () => void;
}

export default function WorkoutFormFields({
  heading,
  subheading,
  submitLabel,
  isSaving,
  showPresets = false,
  formValues,
  formErrors,
  submitWarning,
  onChangeField,
  onApplyPreset,
  onSubmit,
}: WorkoutFormFieldsProps): React.JSX.Element {
  const setsInputRef = useRef<TextInputRef>(null);
  const repsInputRef = useRef<TextInputRef>(null);
  const weightInputRef = useRef<TextInputRef>(null);
  const durationInputRef = useRef<TextInputRef>(null);
  const notesInputRef = useRef<TextInputRef>(null);

  const handlePresetPress = (preset: SetRepPreset): void => {
    onApplyPreset?.(preset);
    weightInputRef.current?.focus();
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
        <Text style={styles.heading}>{heading}</Text>
        <Text style={styles.subheading}>{subheading}</Text>

        {submitWarning ? (
          <View style={styles.warningBox}>
            <Text style={styles.warningText}>{submitWarning}</Text>
          </View>
        ) : null}

        <View
          style={[
            styles.groupCard,
            formErrors.muscleGroup ? styles.groupCardError : null,
          ]}
        >
          <View style={styles.groupHeaderRow}>
            <Text style={styles.groupCardTitle}>
              Hangi Kas Grubuna Eklemek İstiyorsun? *
            </Text>
            {formValues.muscleGroup ? (
              <View style={styles.selectedPill}>
                <Ionicons
                  name="checkmark-circle"
                  size={FONT_SIZES.xs}
                  color={COLORS.accent}
                />
                <Text style={styles.selectedPillText}>
                  Seçili: {formValues.muscleGroup}
                </Text>
              </View>
            ) : (
              <View style={styles.requiredPill}>
                <Text style={styles.requiredPillText}>Seçim Gerekli</Text>
              </View>
            )}
          </View>

          <MuscleGroupSelector
            options={MUSCLE_GROUPS}
            selectedOption={formValues.muscleGroup}
            onSelect={(group) => onChangeField('muscleGroup', group)}
            noMargin
          />

          {formErrors.muscleGroup ? (
            <Text style={styles.groupErrorText}>{formErrors.muscleGroup}</Text>
          ) : null}
        </View>

        <FormInput
          label="Hareket / Antrenman Adı *"
          value={formValues.title}
          onChangeText={(text) => onChangeField('title', text)}
          placeholder="Örn: Geniş Tutuş Barfiks veya Halter Göğüs İtiş"
          errorMessage={formErrors.title}
          returnKeyType="next"
          onSubmitEditing={() => setsInputRef.current?.focus()}
        />

        {showPresets && onApplyPreset ? (
          <>
            <Text style={styles.groupLabel}>Hızlı Set × Tekrar Şablonu</Text>
            <View style={styles.presetRow}>
              {SET_REP_PRESETS.map((preset) => (
                <Pressable
                  key={preset.label}
                  onPress={() => handlePresetPress(preset)}
                  style={styles.presetChip}
                >
                  <Text style={styles.presetChipText}>{preset.label}</Text>
                </Pressable>
              ))}
            </View>
          </>
        ) : null}

        <View style={styles.rowFields}>
          <View style={styles.halfField}>
            <FormInput
              ref={setsInputRef}
              label="Set Sayısı *"
              value={formValues.sets}
              onChangeText={(text) => onChangeField('sets', text)}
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
              onChangeText={(text) => onChangeField('reps', text)}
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
              onChangeText={(text) => onChangeField('weightKg', text)}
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
              onChangeText={(text) => onChangeField('durationMin', text)}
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
          onChangeText={(text) => onChangeField('notes', text)}
          placeholder="Hız, dinlenme süresi veya hareket notu..."
          returnKeyType="done"
          blurOnSubmit
          onSubmitEditing={() => Keyboard.dismiss()}
          multiline
        />

        <PhotoPickerField
          label="İlerleme / Antrenman Fotoğrafı (İsteğe Bağlı)"
          photoUri={formValues.photoUri}
          onChangePhoto={(uri) => onChangeField('photoUri', uri)}
        />

        <CustomButton title={submitLabel} onPress={onSubmit} disabled={isSaving} />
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
  warningBox: { backgroundColor: COLORS.errorSoft, borderRadius: BORDER_RADIUS.md, padding: SPACING.md, marginBottom: SPACING.md, borderWidth: 1, borderColor: COLORS.error },
  warningText: { color: COLORS.error, fontSize: FONT_SIZES.sm, fontWeight: '600' },
  groupCard: { backgroundColor: COLORS.card, borderRadius: BORDER_RADIUS.md, padding: SPACING.md, marginBottom: SPACING.md, borderWidth: 1, borderColor: COLORS.border, gap: SPACING.sm },
  groupCardError: { borderColor: COLORS.error },
  groupHeaderRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: SPACING.xs },
  groupCardTitle: { color: COLORS.text, fontSize: FONT_SIZES.sm, fontWeight: '700' },
  selectedPill: { flexDirection: 'row', alignItems: 'center', gap: SPACING.xs, backgroundColor: COLORS.accentSoft, paddingHorizontal: SPACING.sm, paddingVertical: SPACING.xs, borderRadius: BORDER_RADIUS.sm },
  selectedPillText: { color: COLORS.accent, fontSize: FONT_SIZES.xs, fontWeight: '700' },
  requiredPill: { backgroundColor: COLORS.surface, paddingHorizontal: SPACING.sm, paddingVertical: SPACING.xs, borderRadius: BORDER_RADIUS.sm, borderWidth: 1, borderColor: COLORS.warning },
  requiredPillText: { color: COLORS.warning, fontSize: FONT_SIZES.xs, fontWeight: '700' },
  groupErrorText: { color: COLORS.error, fontSize: FONT_SIZES.xs, fontWeight: '600' },
  groupLabel: { color: COLORS.textSecondary, fontSize: FONT_SIZES.sm, fontWeight: '600', marginBottom: SPACING.sm },
  presetRow: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm, marginBottom: SPACING.md },
  presetChip: { backgroundColor: COLORS.card, paddingHorizontal: SPACING.md, paddingVertical: SPACING.xs, borderRadius: BORDER_RADIUS.sm, borderWidth: 1, borderColor: COLORS.border },
  presetChipText: { color: COLORS.secondary, fontSize: FONT_SIZES.xs, fontWeight: '600' },
  rowFields: { flexDirection: 'row', gap: SPACING.sm },
  halfField: { flex: 1 },
});
