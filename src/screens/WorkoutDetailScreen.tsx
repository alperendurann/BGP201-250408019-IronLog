import React, { useState } from 'react';
import { Alert, Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import CustomButton from '../components/CustomButton';
import { BORDER_RADIUS, COLORS, FONT_SIZES, SPACING } from '../constants/theme';
import { useWorkouts } from '../hooks/useWorkouts';
import type { RootStackScreenProps } from '../navigation/types';

type Props = RootStackScreenProps<'WorkoutDetail'>;

const PHOTO_HEIGHT = 220;

export default function WorkoutDetailScreen({
  navigation,
  route,
}: Props): React.JSX.Element {
  const { getWorkoutById, deleteWorkout } = useWorkouts();
  const [isDeleting, setIsDeleting] = useState<boolean>(false);
  const workout = getWorkoutById(route.params.workoutId);

  if (!workout) {
    return (
      <View style={styles.centeredScreen}>
        <Text style={styles.missingTitle}>Antrenman Kaydı Bulunamadı</Text>
        <CustomButton title="Geri Dön" onPress={() => navigation.goBack()} />
      </View>
    );
  }

  const totalVolume = workout.sets * workout.reps * workout.weightKg;
  const estimatedCalories = workout.durationMin * 7;

  const handleEditWorkout = (): void => {
    navigation.navigate('EditWorkout', { workoutId: workout.id });
  };

  const handleRepeatWorkout = (): void => {
    navigation.navigate('MainTabs', {
      screen: 'AddWorkout',
      params: {
        prefillTitle: workout.title,
        prefillMuscleGroup: workout.muscleGroup,
        prefillKey: Date.now(),
      },
    });
  };

  const executeDelete = async (): Promise<void> => {
    setIsDeleting(true);
    try {
      await deleteWorkout(workout.id);
      navigation.goBack();
    } catch (err: unknown) {
      Alert.alert(
        'Silme Hatası',
        err instanceof Error
          ? err.message
          : 'Antrenman silinirken bir hata oluştu.'
      );
    } finally {
      setIsDeleting(false);
    }
  };

  const handleConfirmDelete = (): void => {
    Alert.alert(
      'Antrenmanı Sil',
      `"${workout.title}" kaydını silmek istediğine emin misin?`,
      [
        { text: 'Vazgeç', style: 'cancel' },
        {
          text: 'Sil',
          style: 'destructive',
          onPress: () => {
            void executeDelete();
          },
        },
      ]
    );
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.contentContainer}
    >
      <View style={styles.headerCard}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{workout.muscleGroup}</Text>
        </View>
        <Text style={styles.title}>{workout.title}</Text>
        <Text style={styles.dateLabel}>Kayıt Tarihi: {workout.date}</Text>
      </View>

      {workout.photoUri ? (
        <View style={styles.photoCard}>
          <Text style={styles.photoTitle}>İlerleme Fotoğrafı</Text>
          <Image
            source={{ uri: workout.photoUri }}
            style={styles.photoImage}
            resizeMode="cover"
          />
        </View>
      ) : null}

      <View style={styles.metricsGrid}>
        <View style={styles.metricBox}>
          <Text style={styles.metricValue}>{workout.sets}</Text>
          <Text style={styles.metricLabel}>Set</Text>
        </View>
        <View style={styles.metricBox}>
          <Text style={styles.metricValue}>{workout.reps}</Text>
          <Text style={styles.metricLabel}>Tekrar</Text>
        </View>
        <View style={styles.metricBox}>
          <Text style={styles.metricValue}>{workout.weightKg} kg</Text>
          <Text style={styles.metricLabel}>Ağırlık</Text>
        </View>
        <View style={styles.metricBox}>
          <Text style={styles.metricValue}>{workout.durationMin} dk</Text>
          <Text style={styles.metricLabel}>Süre</Text>
        </View>
      </View>

      <View style={styles.volumeCard}>
        <View>
          <Text style={styles.volumeLabel}>Toplam Çalışma Hacmi</Text>
          <Text style={styles.calorieSub}>Tahmini Harcama: {estimatedCalories} kalori</Text>
        </View>
        <Text style={styles.volumeValue}>{totalVolume} kg</Text>
      </View>

      <View style={styles.notesCard}>
        <Text style={styles.notesTitle}>Antrenman Notları</Text>
        <Text style={styles.notesBody}>
          {workout.notes ? workout.notes : 'Bu antrenman için ek not girilmemiş.'}
        </Text>
      </View>

      <CustomButton
        title="Antrenman Kaydını Düzenle"
        onPress={handleEditWorkout}
        disabled={isDeleting}
      />
      <CustomButton
        title="Bu Hareketi Tekrar Kaydet"
        variant="secondary"
        onPress={handleRepeatWorkout}
        disabled={isDeleting}
      />
      <CustomButton
        title={isDeleting ? 'Siliniyor...' : 'Antrenman Kaydını Sil'}
        variant="danger"
        onPress={handleConfirmDelete}
        disabled={isDeleting}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.background },
  contentContainer: { padding: SPACING.md, paddingBottom: SPACING.xxl, gap: SPACING.md },
  centeredScreen: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.lg,
    gap: SPACING.md,
  },
  missingTitle: { color: COLORS.text, fontSize: FONT_SIZES.lg, fontWeight: '700' },
  headerCard: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'flex-start',
  },
  badge: {
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.sm,
    marginBottom: SPACING.sm,
  },
  badgeText: { color: COLORS.primary, fontSize: FONT_SIZES.xs, fontWeight: '700' },
  title: { color: COLORS.text, fontSize: FONT_SIZES.xl, fontWeight: '800', marginBottom: SPACING.xs },
  dateLabel: { color: COLORS.textSecondary, fontSize: FONT_SIZES.sm },
  photoCard: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.sm,
  },
  photoTitle: { color: COLORS.text, fontSize: FONT_SIZES.md, fontWeight: '700' },
  photoImage: {
    width: '100%',
    height: PHOTO_HEIGHT,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.surface,
  },
  metricsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  metricBox: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
  },
  metricValue: { color: COLORS.text, fontSize: FONT_SIZES.xl, fontWeight: '800', marginBottom: SPACING.xs },
  metricLabel: { color: COLORS.textSecondary, fontSize: FONT_SIZES.xs },
  volumeCard: {
    backgroundColor: COLORS.cardElevated,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  volumeLabel: { color: COLORS.text, fontSize: FONT_SIZES.md, fontWeight: '700' },
  calorieSub: { color: COLORS.textSecondary, fontSize: FONT_SIZES.xs, marginTop: SPACING.xs },
  volumeValue: { color: COLORS.accent, fontSize: FONT_SIZES.xl, fontWeight: '800' },
  notesCard: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  notesTitle: { color: COLORS.text, fontSize: FONT_SIZES.md, fontWeight: '700', marginBottom: SPACING.sm },
  notesBody: { color: COLORS.textSecondary, fontSize: FONT_SIZES.sm },
});
