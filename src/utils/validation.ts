import type { WorkoutFormErrors, WorkoutFormValues } from '../types';

const MIN_TITLE_LENGTH = 2;
const MAX_SETS = 30;
const MAX_REPS = 200;
const MAX_WEIGHT_KG = 600;
const MAX_DURATION_MIN = 300;

export function validateWorkoutForm(values: WorkoutFormValues): WorkoutFormErrors {
  const errors: WorkoutFormErrors = {};
  const trimmedTitle = values.title.trim();

  if (!trimmedTitle) {
    errors.title = 'Hareket veya antrenman adı zorunludur.';
  } else if (trimmedTitle.length < MIN_TITLE_LENGTH) {
    errors.title = `Hareket adı en az ${MIN_TITLE_LENGTH} karakter olmalıdır.`;
  }

  const parsedSets = Number(values.sets);
  if (!values.sets.trim()) {
    errors.sets = 'Set sayısı zorunludur.';
  } else if (!Number.isInteger(parsedSets) || parsedSets < 1 || parsedSets > MAX_SETS) {
    errors.sets = `Set sayısı 1 ile ${MAX_SETS} arasında tam sayı olmalıdır.`;
  }

  const parsedReps = Number(values.reps);
  if (!values.reps.trim()) {
    errors.reps = 'Tekrar sayısı zorunludur.';
  } else if (!Number.isInteger(parsedReps) || parsedReps < 1 || parsedReps > MAX_REPS) {
    errors.reps = `Tekrar sayısı 1 ile ${MAX_REPS} arasında tam sayı olmalıdır.`;
  }

  const normalizedWeight = values.weightKg.replace(',', '.').trim();
  const parsedWeight = Number(normalizedWeight);
  if (!normalizedWeight) {
    errors.weightKg = 'Ağırlık (kg) zorunludur (vücut ağırlığı için 0 yazabilirsiniz).';
  } else if (Number.isNaN(parsedWeight) || parsedWeight < 0 || parsedWeight > MAX_WEIGHT_KG) {
    errors.weightKg = `Ağırlık 0 ile ${MAX_WEIGHT_KG} kg arasında geçerli bir sayı olmalıdır.`;
  }

  const parsedDuration = Number(values.durationMin);
  if (!values.durationMin.trim()) {
    errors.durationMin = 'Süre (dk) zorunludur.';
  } else if (!Number.isInteger(parsedDuration) || parsedDuration < 1 || parsedDuration > MAX_DURATION_MIN) {
    errors.durationMin = `Süre 1 ile ${MAX_DURATION_MIN} dakika arasında tam sayı olmalıdır.`;
  }

  return errors;
}

export function hasValidationErrors(errors: WorkoutFormErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function stripHtmlTags(rawHtml: string): string {
  return rawHtml
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ')
    .trim();
}
