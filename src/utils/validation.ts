import type {
  AuthFormErrors,
  LoginFormValues,
  ProfileFormErrors,
  RegisterFormValues,
  WorkoutFormErrors,
  WorkoutFormValues,
} from '../types';

const MIN_TITLE_LENGTH = 2;
const MAX_SETS = 30;
const MAX_REPS = 200;
const MAX_WEIGHT_KG = 600;
const MAX_DURATION_MIN = 300;
const MIN_BODY_WEIGHT_KG = 30;
const MAX_BODY_WEIGHT_KG = 250;
const MIN_WEEKLY_TARGET = 1;
const MAX_WEEKLY_TARGET = 14;
const MIN_PASSWORD_LENGTH = 6;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateLoginForm(values: LoginFormValues): AuthFormErrors {
  const errors: AuthFormErrors = {};
  const trimmedEmail = values.email.trim();

  if (!trimmedEmail) {
    errors.email = 'E-posta adresi zorunludur.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Geçerli bir e-posta adresi girin.';
  }

  if (!values.password) {
    errors.password = 'Şifre zorunludur.';
  } else if (values.password.length < MIN_PASSWORD_LENGTH) {
    errors.password = `Şifre en az ${MIN_PASSWORD_LENGTH} karakter olmalıdır.`;
  }

  return errors;
}

export function validateRegisterForm(values: RegisterFormValues): AuthFormErrors {
  const errors = validateLoginForm({
    email: values.email,
    password: values.password,
  });

  if (values.fullName.trim().length < 2) {
    errors.fullName = 'Ad Soyad en az 2 karakter olmalıdır.';
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = 'Şifre tekrarı zorunludur.';
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = 'Şifreler birbiriyle eşleşmiyor.';
  }

  return errors;
}

export function validateWorkoutForm(values: WorkoutFormValues): WorkoutFormErrors {
  const errors: WorkoutFormErrors = {};
  const trimmedTitle = values.title.trim();

  if (!trimmedTitle) {
    errors.title = 'Hareket veya antrenman adı zorunludur.';
  } else if (trimmedTitle.length < MIN_TITLE_LENGTH) {
    errors.title = `Hareket adı en az ${MIN_TITLE_LENGTH} karakter olmalıdır.`;
  }

  if (!values.muscleGroup) {
    errors.muscleGroup = 'Lütfen hareketin ekleneceği kas grubunu seçin.';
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
  } else if (
    Number.isNaN(parsedWeight) ||
    parsedWeight < 0 ||
    parsedWeight > MAX_WEIGHT_KG
  ) {
    errors.weightKg = `Ağırlık 0 ile ${MAX_WEIGHT_KG} kg arasında geçerli bir sayı olmalıdır.`;
  }

  const parsedDuration = Number(values.durationMin);
  if (!values.durationMin.trim()) {
    errors.durationMin = 'Süre (dk) zorunludur.';
  } else if (
    !Number.isInteger(parsedDuration) ||
    parsedDuration < 1 ||
    parsedDuration > MAX_DURATION_MIN
  ) {
    errors.durationMin = `Süre 1 ile ${MAX_DURATION_MIN} dakika arasında tam sayı olmalıdır.`;
  }

  return errors;
}

export function validateProfileForm(
  athleteName: string,
  bodyWeightInput: string,
  weeklyTargetInput: string
): ProfileFormErrors {
  const errors: ProfileFormErrors = {};

  if (athleteName.trim().length < 2) {
    errors.athleteName = 'Sporcu adı en az 2 karakter olmalıdır.';
  }

  const parsedWeight = Number(bodyWeightInput.replace(',', '.').trim());
  if (
    !bodyWeightInput.trim() ||
    Number.isNaN(parsedWeight) ||
    parsedWeight < MIN_BODY_WEIGHT_KG ||
    parsedWeight > MAX_BODY_WEIGHT_KG
  ) {
    errors.bodyWeightKg = `Vücut ağırlığı ${MIN_BODY_WEIGHT_KG} ile ${MAX_BODY_WEIGHT_KG} kg arasında olmalıdır.`;
  }

  const parsedTarget = Number(weeklyTargetInput.trim());
  if (
    !weeklyTargetInput.trim() ||
    !Number.isInteger(parsedTarget) ||
    parsedTarget < MIN_WEEKLY_TARGET ||
    parsedTarget > MAX_WEEKLY_TARGET
  ) {
    errors.weeklyTargetWorkouts = `Haftalık hedef ${MIN_WEEKLY_TARGET} ile ${MAX_WEEKLY_TARGET} gün arasında tam sayı olmalıdır.`;
  }

  return errors;
}

export function hasValidationErrors(
  errors: WorkoutFormErrors | ProfileFormErrors | AuthFormErrors
): boolean {
  return Object.keys(errors).length > 0;
}
