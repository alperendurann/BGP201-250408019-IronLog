import type { ApiExercise, RemoteExerciseRaw } from '../types';
import {
  buildTurkishStepsAndSummary,
  CURATED_EXERCISE_ORDER,
  CURATED_EXERCISES_TR,
  localizeDifficultyAndPlan,
  localizeEquipment,
  localizeMuscles,
} from '../utils/exerciseLocalization';

export const API_BASE_URL: string =
  process.env.EXPO_PUBLIC_API_BASE_URL ??
  'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main';

const EXERCISES_JSON_PATH = '/dist/exercises.json';
const IMAGES_BASE_PATH = '/exercises/';
const REQUEST_TIMEOUT_MS = 12000;

function mapRemoteItemToExercise(item: RemoteExerciseRaw): ApiExercise | null {
  const meta = CURATED_EXERCISES_TR[item.id];
  if (!meta || !Array.isArray(item.images) || item.images.length < 2) {
    return null;
  }

  const firstFramePath = item.images[0];
  const secondFramePath = item.images[1];
  if (!firstFramePath || !secondFramePath) {
    return null;
  }

  const equipmentLabel = localizeEquipment(item.equipment);
  const primaryMuscles = localizeMuscles(
    item.primaryMuscles,
    item.secondaryMuscles,
    meta.muscleGroup
  );
  const { difficulty, recommendedPlan } = localizeDifficultyAndPlan(
    item.level,
    meta.muscleGroup
  );
  const { description, steps } = buildTurkishStepsAndSummary(
    meta.turkishName,
    meta.muscleGroup,
    equipmentLabel,
    primaryMuscles
  );

  const frameStartUrl = `${API_BASE_URL}${IMAGES_BASE_PATH}${firstFramePath}`;
  const framePeakUrl = `${API_BASE_URL}${IMAGES_BASE_PATH}${secondFramePath}`;

  return {
    id: item.id,
    name: meta.turkishName,
    muscleGroup: meta.muscleGroup,
    equipmentLabel,
    difficulty,
    recommendedPlan,
    primaryMuscles,
    description,
    steps,
    frameUrls: [frameStartUrl, framePeakUrl],
  };
}

export async function fetchExercises(): Promise<ApiExercise[]> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  const endpointUrl = `${API_BASE_URL}${EXERCISES_JSON_PATH}`;

  try {
    const response = await fetch(endpointUrl, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
      },
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(
        `Sunucu yanıt vermedi (Hata Kodu: ${response.status}). Lütfen tekrar deneyin.`
      );
    }

    const rawList = (await response.json()) as RemoteExerciseRaw[];

    if (!Array.isArray(rawList)) {
      throw new Error('Egzersiz verileri beklenen biçimde alınamadı.');
    }

    const rawById = new Map<string, RemoteExerciseRaw>();
    for (const item of rawList) {
      rawById.set(item.id, item);
    }

    const mappedExercises: ApiExercise[] = [];
    for (const targetId of CURATED_EXERCISE_ORDER) {
      const found = rawById.get(targetId);
      if (found) {
        const mapped = mapRemoteItemToExercise(found);
        if (mapped) {
          mappedExercises.push(mapped);
        }
      }
    }

    return mappedExercises;
  } catch (error: unknown) {
    if (error instanceof Error) {
      if (error.name === 'AbortError') {
        throw new Error(
          'Bağlantı zaman aşımına uğradı. İnternet bağlantınızı kontrol edin.'
        );
      }
      throw new Error(error.message);
    }
    throw new Error('Egzersiz kütüphanesi alınırken beklenmeyen bir hata oluştu.');
  } finally {
    clearTimeout(timeoutId);
  }
}
