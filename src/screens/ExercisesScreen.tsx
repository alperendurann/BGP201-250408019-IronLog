import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import CustomButton from '../components/CustomButton';
import ExerciseCard from '../components/ExerciseCard';
import MuscleGroupSelector from '../components/MuscleGroupSelector';
import { BORDER_RADIUS, COLORS, FONT_SIZES, SPACING } from '../constants/theme';
import { MUSCLE_GROUPS } from '../context/WorkoutContext';
import type { MainTabScreenProps } from '../navigation/types';
import { fetchExercises } from '../services/api';
import type { ApiExercise, MuscleGroup } from '../types';

type Props = MainTabScreenProps<'Exercises'>;
type CategoryFilter = 'Tümü' | MuscleGroup;

const FILTER_OPTIONS: readonly CategoryFilter[] = ['Tümü', ...MUSCLE_GROUPS];
const SEARCH_BAR_HEIGHT = 46;

function formatCurrentTime(): string {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes}`;
}

export default function ExercisesScreen({ navigation }: Props): React.JSX.Element {
  const [exercises, setExercises] = useState<ApiExercise[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('Tümü');
  const [lastUpdatedTime, setLastUpdatedTime] = useState<string>('');

  const loadExercises = useCallback(async (asRefresh = false): Promise<void> => {
    if (asRefresh) {
      setIsRefreshing(true);
    } else {
      setIsLoading(true);
    }
    setErrorMessage(null);

    try {
      const result = await fetchExercises();
      setExercises(result);
      setLastUpdatedTime(formatCurrentTime());
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : 'Egzersiz kütüphanesi yüklenirken bir hata oluştu.';
      setErrorMessage(message);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void loadExercises(false);
  }, [loadExercises]);

  const filteredExercises = useMemo<ApiExercise[]>(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    return exercises.filter((item) => {
      const matchesCategory =
        selectedCategory === 'Tümü' || item.muscleGroup === selectedCategory;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        item.name.toLowerCase().includes(normalizedQuery) ||
        item.equipmentLabel.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [exercises, searchQuery, selectedCategory]);

  const handleOpenDetail = (exercise: ApiExercise): void => {
    navigation.navigate('ExerciseDetail', { exercise });
  };

  const handleQuickAdd = (exercise: ApiExercise): void => {
    navigation.navigate('AddWorkout', {
      prefillTitle: exercise.name,
      prefillMuscleGroup: exercise.muscleGroup,
    });
  };

  if (isLoading) {
    return (
      <View style={styles.stateContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.stateTitle}>Egzersiz Kütüphanesi Yükleniyor...</Text>
        <Text style={styles.stateSubtitle}>
          Güncel hareket ve kas grubu rehberi hazırlanıyor.
        </Text>
      </View>
    );
  }

  if (errorMessage) {
    return (
      <View style={styles.stateContainer}>
        <Ionicons
          name="alert-circle-outline"
          size={FONT_SIZES.title}
          color={COLORS.error}
        />
        <Text style={styles.errorTitle}>Bağlantı Hatası</Text>
        <Text style={styles.errorMessageText}>{errorMessage}</Text>
        <CustomButton
          title="Tekrar Dene"
          onPress={() => {
            void loadExercises(false);
          }}
        />
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <View style={styles.topControls}>
        <View style={styles.searchBar}>
          <Ionicons
            name="search-outline"
            size={FONT_SIZES.md}
            color={COLORS.textMuted}
          />
          <TextInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Hareket veya ekipman ara..."
            placeholderTextColor={COLORS.textMuted}
            style={styles.searchInput}
            returnKeyType="search"
          />
          {searchQuery.length > 0 ? (
            <Pressable onPress={() => setSearchQuery('')} hitSlop={8}>
              <Ionicons
                name="close-circle"
                size={FONT_SIZES.md}
                color={COLORS.textSecondary}
              />
            </Pressable>
          ) : null}
        </View>

        <MuscleGroupSelector
          options={FILTER_OPTIONS}
          selectedOption={selectedCategory}
          onSelect={setSelectedCategory}
          horizontal
        />

        <View style={styles.statusRow}>
          <Text style={styles.statusText}>
            {filteredExercises.length} hareket listeleniyor
          </Text>
          {lastUpdatedTime ? (
            <Text style={styles.statusText}>Son yenileme: {lastUpdatedTime}</Text>
          ) : null}
        </View>
      </View>

      <FlatList
        data={filteredExercises}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={() => {
              void loadExercises(true);
            }}
            tintColor={COLORS.primary}
            colors={[COLORS.primary]}
          />
        }
        renderItem={({ item }) => (
          <ExerciseCard
            exercise={item}
            onPressDetail={handleOpenDetail}
            onQuickAdd={handleQuickAdd}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.stateTitle}>Eşleşen Hareket Bulunamadı</Text>
            <Text style={styles.stateSubtitle}>
              Arama kelimesini veya seçili kas grubu filtresini değiştirmeyi dene.
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  topControls: {
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.xs,
    backgroundColor: COLORS.background,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  searchBar: {
    height: SEARCH_BAR_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.md,
    paddingHorizontal: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.sm,
    gap: SPACING.sm,
  },
  searchInput: {
    flex: 1,
    height: '100%',
    color: COLORS.text,
    fontSize: FONT_SIZES.md,
    paddingVertical: 0,
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: SPACING.xs,
  },
  statusText: {
    color: COLORS.textMuted,
    fontSize: FONT_SIZES.xs,
  },
  listContent: {
    padding: SPACING.md,
    paddingBottom: SPACING.xxl,
  },
  stateContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.xl,
    gap: SPACING.md,
  },
  stateTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    textAlign: 'center',
  },
  stateSubtitle: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
    textAlign: 'center',
  },
  errorTitle: {
    color: COLORS.error,
    fontSize: FONT_SIZES.xl,
    fontWeight: '800',
  },
  errorMessageText: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
    textAlign: 'center',
    marginBottom: SPACING.xs,
  },
  emptyBox: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.xl,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.xs,
  },
});
