import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  SectionList,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import CustomButton from '../components/CustomButton';
import MuscleGroupSelector from '../components/MuscleGroupSelector';
import SearchBar from '../components/SearchBar';
import WorkoutCard from '../components/WorkoutCard';
import WorkoutListToolbar, {
  type ListMode,
  type SortMode,
} from '../components/WorkoutListToolbar';
import { BORDER_RADIUS, COLORS, FONT_SIZES, SPACING } from '../constants/theme';
import { MUSCLE_GROUPS } from '../context/WorkoutContext';
import { useWorkouts } from '../hooks/useWorkouts';
import type { MainTabScreenProps } from '../navigation/types';
import type { MuscleGroup, Workout } from '../types';

type Props = MainTabScreenProps<'Workouts'>;
type FilterOption = 'Tümü' | MuscleGroup;

interface WorkoutSection {
  title: string;
  subtitle: string;
  data: Workout[];
}

const FILTER_OPTIONS: readonly FilterOption[] = ['Tümü', ...MUSCLE_GROUPS];

export default function WorkoutListScreen({
  navigation,
  route,
}: Props): React.JSX.Element {
  const { workouts, isWorkoutsLoading, workoutsError, refreshWorkouts } = useWorkouts();
  const [selectedFilter, setSelectedFilter] = useState<FilterOption>('Tümü');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [listMode, setListMode] = useState<ListMode>('flat');
  const [sortMode, setSortMode] = useState<SortMode>('newest');

  useEffect(() => {
    const focusGroup = route.params?.focusGroup;
    if (focusGroup) {
      setSelectedFilter(focusGroup);
      setSearchQuery('');
    }
  }, [route.params?.focusGroup, route.params?.refreshKey]);

  const filteredAndSortedWorkouts = useMemo<Workout[]>(() => {
    const queryText = searchQuery.trim().toLowerCase();
    const matching = workouts.filter((item) => {
      const matchesFilter =
        selectedFilter === 'Tümü' || item.muscleGroup === selectedFilter;
      const matchesSearch =
        queryText.length === 0 ||
        item.title.toLowerCase().includes(queryText) ||
        item.notes.toLowerCase().includes(queryText) ||
        item.muscleGroup.toLowerCase().includes(queryText);
      return matchesFilter && matchesSearch;
    });

    return [...matching].sort((a, b) => {
      if (sortMode === 'weight') {
        return b.weightKg - a.weightKg;
      }
      if (sortMode === 'volume') {
        return b.sets * b.reps * b.weightKg - a.sets * a.reps * a.weightKg;
      }
      return b.date.localeCompare(a.date);
    });
  }, [workouts, selectedFilter, searchQuery, sortMode]);

  const groupedSections = useMemo<WorkoutSection[]>(() => {
    const map = new Map<MuscleGroup, Workout[]>();
    for (const item of filteredAndSortedWorkouts) {
      const existing = map.get(item.muscleGroup) ?? [];
      existing.push(item);
      map.set(item.muscleGroup, existing);
    }

    const sections: WorkoutSection[] = [];
    for (const group of MUSCLE_GROUPS) {
      const groupItems = map.get(group);
      if (groupItems && groupItems.length > 0) {
        const groupVolume = groupItems.reduce(
          (sum, w) => sum + w.sets * w.reps * w.weightKg,
          0
        );
        sections.push({
          title: group,
          subtitle: `${groupItems.length} kayıt • ${groupVolume} kg hacim`,
          data: groupItems,
        });
      }
    }
    return sections;
  }, [filteredAndSortedWorkouts]);

  const handleOpenDetail = (workoutId: string): void => {
    navigation.navigate('WorkoutDetail', { workoutId });
  };

  const cycleSortMode = (): void => {
    setSortMode((prev) =>
      prev === 'newest' ? 'weight' : prev === 'weight' ? 'volume' : 'newest'
    );
  };

  const handleAddFromEmpty = (): void => {
    if (selectedFilter !== 'Tümü') {
      navigation.navigate('AddWorkout', {
        prefillMuscleGroup: selectedFilter,
        prefillKey: Date.now(),
      });
      return;
    }
    navigation.navigate('AddWorkout');
  };

  const renderEmpty = (): React.JSX.Element => (
    <View style={styles.emptyCard}>
      <Text style={styles.emptyTitle}>Eşleşen Kayıt Bulunamadı</Text>
      <Text style={styles.emptyDescription}>
        Arama kriterine veya seçili kas grubuna uygun antrenman kaydı yok.
      </Text>
      <CustomButton title="Yeni Antrenman Ekle" onPress={handleAddFromEmpty} />
    </View>
  );

  const refreshControlNode = (
    <RefreshControl
      refreshing={isWorkoutsLoading}
      onRefresh={() => void refreshWorkouts()}
      tintColor={COLORS.primary}
      colors={[COLORS.primary]}
    />
  );

  return (
    <View style={styles.screen}>
      <View style={styles.topHeaderArea}>
        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Antrenman veya notlarda ara..."
        />
        <MuscleGroupSelector
          options={FILTER_OPTIONS}
          selectedOption={selectedFilter}
          onSelect={setSelectedFilter}
          horizontal
        />
        <WorkoutListToolbar
          listMode={listMode}
          sortMode={sortMode}
          onChangeListMode={setListMode}
          onCycleSortMode={cycleSortMode}
        />
      </View>

      {workoutsError ? (
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle-outline" size={FONT_SIZES.title} color={COLORS.error} />
          <Text style={styles.errorTitle}>Veriler Yüklenemedi</Text>
          <Text style={styles.errorDescription}>{workoutsError}</Text>
          <CustomButton title="Tekrar Dene" onPress={() => void refreshWorkouts()} />
        </View>
      ) : isWorkoutsLoading && workouts.length === 0 ? (
        <View style={styles.loadingBox}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text style={styles.loadingText}>Antrenman günlüğü yükleniyor...</Text>
        </View>
      ) : listMode === 'flat' ? (
        <FlatList
          data={filteredAndSortedWorkouts}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          refreshControl={refreshControlNode}
          renderItem={({ item }) => (
            <WorkoutCard workout={item} onPress={handleOpenDetail} />
          )}
          ListEmptyComponent={renderEmpty}
        />
      ) : (
        <SectionList
          sections={groupedSections}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          stickySectionHeadersEnabled={false}
          refreshControl={refreshControlNode}
          renderSectionHeader={({ section }) => (
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionHeaderTitle}>{section.title}</Text>
              <Text style={styles.sectionHeaderSub}>{section.subtitle}</Text>
            </View>
          )}
          renderItem={({ item }) => (
            <WorkoutCard workout={item} onPress={handleOpenDetail} />
          )}
          ListEmptyComponent={renderEmpty}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.background },
  topHeaderArea: {
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    backgroundColor: COLORS.background,
  },
  loadingBox: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: SPACING.md },
  loadingText: { color: COLORS.textSecondary, fontSize: FONT_SIZES.sm },
  errorContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.xl,
    gap: SPACING.md,
  },
  errorTitle: { color: COLORS.error, fontSize: FONT_SIZES.lg, fontWeight: '800' },
  errorDescription: { color: COLORS.textSecondary, fontSize: FONT_SIZES.sm, textAlign: 'center' },
  listContent: { padding: SPACING.md, paddingBottom: SPACING.xxl },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.sm,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.primary,
    marginBottom: SPACING.sm,
    marginTop: SPACING.xs,
  },
  sectionHeaderTitle: { color: COLORS.text, fontSize: FONT_SIZES.md, fontWeight: '800' },
  sectionHeaderSub: { color: COLORS.textSecondary, fontSize: FONT_SIZES.xs, fontWeight: '600' },
  emptyCard: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    gap: SPACING.sm,
  },
  emptyTitle: { color: COLORS.text, fontSize: FONT_SIZES.lg, fontWeight: '700' },
  emptyDescription: { color: COLORS.textSecondary, fontSize: FONT_SIZES.sm, textAlign: 'center', marginBottom: SPACING.xs },
});
