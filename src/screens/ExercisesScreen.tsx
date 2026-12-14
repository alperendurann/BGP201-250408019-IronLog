import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  SectionList,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import CustomButton from '../components/CustomButton';
import ExerciseCard from '../components/ExerciseCard';
import MuscleGroupPickerModal from '../components/MuscleGroupPickerModal';
import MuscleGroupSelector from '../components/MuscleGroupSelector';
import SearchBar from '../components/SearchBar';
import { BORDER_RADIUS, COLORS, FONT_SIZES, SPACING } from '../constants/theme';
import { MUSCLE_GROUPS } from '../context/WorkoutContext';
import type { MainTabScreenProps } from '../navigation/types';
import { fetchExercises } from '../services/api';
import type { ApiExercise, MuscleGroup } from '../types';

type Props = MainTabScreenProps<'Exercises'>;
type CategoryFilter = 'Tümü' | MuscleGroup;
type ViewMode = 'flat' | 'grouped';

interface ExerciseSection {
  title: string;
  countLabel: string;
  data: ApiExercise[];
}

const FILTER_OPTIONS: readonly CategoryFilter[] = ['Tümü', ...MUSCLE_GROUPS];
const TOGGLE_HEIGHT = 30;

function formatCurrentTime(): string {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
}

export default function ExercisesScreen({ navigation }: Props): React.JSX.Element {
  const [exercises, setExercises] = useState<ApiExercise[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('Tümü');
  const [viewMode, setViewMode] = useState<ViewMode>('flat');
  const [lastUpdatedTime, setLastUpdatedTime] = useState<string>('');
  const [pendingExercise, setPendingExercise] = useState<ApiExercise | null>(null);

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
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Egzersiz kütüphanesi yüklenirken bir hata oluştu.'
      );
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

  const groupedExercises = useMemo<ExerciseSection[]>(() => {
    const map = new Map<MuscleGroup, ApiExercise[]>();
    for (const ex of filteredExercises) {
      const list = map.get(ex.muscleGroup) ?? [];
      list.push(ex);
      map.set(ex.muscleGroup, list);
    }
    const sections: ExerciseSection[] = [];
    for (const group of MUSCLE_GROUPS) {
      const items = map.get(group);
      if (items && items.length > 0) {
        sections.push({
          title: group,
          countLabel: `${items.length} hareket`,
          data: items,
        });
      }
    }
    return sections;
  }, [filteredExercises]);

  const handleOpenDetail = (exercise: ApiExercise): void => {
    navigation.navigate('ExerciseDetail', { exercise });
  };

  const handleQuickAdd = (exercise: ApiExercise): void => {
    setPendingExercise(exercise);
  };

  const handleConfirmGroupForExercise = (group: MuscleGroup): void => {
    if (!pendingExercise) {
      return;
    }
    const targetTitle = pendingExercise.name;
    setPendingExercise(null);
    navigation.navigate('AddWorkout', {
      prefillTitle: targetTitle,
      prefillMuscleGroup: group,
      prefillKey: Date.now(),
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
        <Ionicons name="alert-circle-outline" size={FONT_SIZES.title} color={COLORS.error} />
        <Text style={styles.errorTitle}>Bağlantı Hatası</Text>
        <Text style={styles.errorMessageText}>{errorMessage}</Text>
        <CustomButton title="Tekrar Dene" onPress={() => void loadExercises(false)} />
      </View>
    );
  }

  const refreshControlNode = (
    <RefreshControl
      refreshing={isRefreshing}
      onRefresh={() => void loadExercises(true)}
      tintColor={COLORS.primary}
      colors={[COLORS.primary]}
    />
  );

  const emptyNode = (
    <View style={styles.emptyBox}>
      <Text style={styles.stateTitle}>Eşleşen Hareket Bulunamadı</Text>
      <Text style={styles.stateSubtitle}>
        Arama kelimesini veya seçili kas grubu filtresini değiştirmeyi dene.
      </Text>
    </View>
  );

  return (
    <View style={styles.screen}>
      <View style={styles.topControls}>
        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Hareket veya ekipman ara..."
        />

        <MuscleGroupSelector
          options={FILTER_OPTIONS}
          selectedOption={selectedCategory}
          onSelect={setSelectedCategory}
          horizontal
        />

        <View style={styles.statusRow}>
          <Text style={styles.statusText}>
            {filteredExercises.length} hareket{lastUpdatedTime ? ` • ${lastUpdatedTime}` : ''}
          </Text>
          <Pressable
            onPress={() => setViewMode((m) => (m === 'flat' ? 'grouped' : 'flat'))}
            style={[styles.groupToggle, viewMode === 'grouped' && styles.groupToggleActive]}
          >
            <Ionicons
              name={viewMode === 'grouped' ? 'albums' : 'list'}
              size={FONT_SIZES.xs}
              color={viewMode === 'grouped' ? COLORS.primary : COLORS.textSecondary}
            />
            <Text style={[styles.toggleText, viewMode === 'grouped' && styles.toggleTextActive]}>
              {viewMode === 'grouped' ? 'Gruplu Görünüm' : 'Grupla'}
            </Text>
          </Pressable>
        </View>
      </View>

      {viewMode === 'flat' ? (
        <FlatList
          data={filteredExercises}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          refreshControl={refreshControlNode}
          renderItem={({ item }) => (
            <ExerciseCard exercise={item} onPressDetail={handleOpenDetail} onQuickAdd={handleQuickAdd} />
          )}
          ListEmptyComponent={emptyNode}
        />
      ) : (
        <SectionList
          sections={groupedExercises}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          stickySectionHeadersEnabled={false}
          refreshControl={refreshControlNode}
          renderSectionHeader={({ section }) => (
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>{section.title}</Text>
              <Text style={styles.sectionCount}>{section.countLabel}</Text>
            </View>
          )}
          renderItem={({ item }) => (
            <ExerciseCard exercise={item} onPressDetail={handleOpenDetail} onQuickAdd={handleQuickAdd} />
          )}
          ListEmptyComponent={emptyNode}
        />
      )}

      <MuscleGroupPickerModal
        visible={pendingExercise !== null}
        subtitle={
          pendingExercise
            ? `"${pendingExercise.name}" hareketini hangi kas grubuna eklemek istersin?`
            : undefined
        }
        recommendedGroup={pendingExercise?.muscleGroup ?? null}
        onSelectGroup={handleConfirmGroupForExercise}
        onClose={() => setPendingExercise(null)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.background },
  topControls: { paddingHorizontal: SPACING.md, paddingTop: SPACING.md, paddingBottom: SPACING.xs, backgroundColor: COLORS.background, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  statusRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingBottom: SPACING.xs },
  statusText: { color: COLORS.textMuted, fontSize: FONT_SIZES.xs },
  groupToggle: { height: TOGGLE_HEIGHT, flexDirection: 'row', alignItems: 'center', gap: SPACING.xs, paddingHorizontal: SPACING.sm + SPACING.xs, borderRadius: BORDER_RADIUS.sm, backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.border },
  groupToggleActive: { backgroundColor: COLORS.primarySoft, borderColor: COLORS.primary },
  toggleText: { color: COLORS.textSecondary, fontSize: FONT_SIZES.xs, fontWeight: '600' },
  toggleTextActive: { color: COLORS.primary, fontWeight: '700' },
  listContent: { padding: SPACING.md, paddingBottom: SPACING.xxl },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: COLORS.surface, paddingHorizontal: SPACING.md, paddingVertical: SPACING.sm, borderRadius: BORDER_RADIUS.sm, borderLeftWidth: 3, borderLeftColor: COLORS.primary, marginBottom: SPACING.sm, marginTop: SPACING.xs },
  sectionTitle: { color: COLORS.text, fontSize: FONT_SIZES.md, fontWeight: '800' },
  sectionCount: { color: COLORS.textSecondary, fontSize: FONT_SIZES.xs, fontWeight: '600' },
  stateContainer: { flex: 1, backgroundColor: COLORS.background, alignItems: 'center', justifyContent: 'center', padding: SPACING.xl, gap: SPACING.md },
  stateTitle: { color: COLORS.text, fontSize: FONT_SIZES.lg, fontWeight: '700', textAlign: 'center' },
  stateSubtitle: { color: COLORS.textSecondary, fontSize: FONT_SIZES.sm, textAlign: 'center' },
  errorTitle: { color: COLORS.error, fontSize: FONT_SIZES.xl, fontWeight: '800' },
  errorMessageText: { color: COLORS.textSecondary, fontSize: FONT_SIZES.sm, textAlign: 'center', marginBottom: SPACING.xs },
  emptyBox: { backgroundColor: COLORS.card, borderRadius: BORDER_RADIUS.lg, padding: SPACING.xl, alignItems: 'center', borderWidth: 1, borderColor: COLORS.border, gap: SPACING.xs },
});
