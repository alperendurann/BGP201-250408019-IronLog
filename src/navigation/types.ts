import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type {
  CompositeScreenProps,
  NavigatorScreenParams,
} from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { ApiExercise, MuscleGroup } from '../types';

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Workouts:
    | {
        focusGroup?: 'Tümü' | MuscleGroup;
        refreshKey?: number;
      }
    | undefined;
  Exercises: undefined;
  AddWorkout:
    | {
        prefillTitle?: string;
        prefillMuscleGroup?: MuscleGroup;
        prefillKey?: number;
      }
    | undefined;
  Profile: undefined;
};

export type RootStackParamList = {
  MainTabs: NavigatorScreenParams<MainTabParamList>;
  WorkoutDetail: { workoutId: string };
  EditWorkout: { workoutId: string };
  ExerciseDetail: { exercise: ApiExercise };
};

export type AuthStackScreenProps<T extends keyof AuthStackParamList> =
  NativeStackScreenProps<AuthStackParamList, T>;

export type MainTabScreenProps<T extends keyof MainTabParamList> =
  CompositeScreenProps<
    BottomTabScreenProps<MainTabParamList, T>,
    NativeStackScreenProps<RootStackParamList>
  >;

export type RootStackScreenProps<T extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, T>;
