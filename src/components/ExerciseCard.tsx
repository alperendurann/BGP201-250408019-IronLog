import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BORDER_RADIUS, COLORS, FONT_SIZES, SPACING } from '../constants/theme';
import type { ApiExercise } from '../types';

export interface ExerciseCardProps {
  exercise: ApiExercise;
  onPressDetail: (exercise: ApiExercise) => void;
  onQuickAdd: (exercise: ApiExercise) => void;
}

const THUMB_SIZE = 68;
const PLAY_BADGE_SIZE = 22;

export default function ExerciseCard({
  exercise,
  onPressDetail,
  onQuickAdd,
}: ExerciseCardProps): React.JSX.Element {
  return (
    <Pressable
      onPress={() => onPressDetail(exercise)}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <View style={styles.topSection}>
        <View style={styles.thumbWrapper}>
          <Image
            source={{ uri: exercise.frameUrls[0] }}
            style={styles.thumbImage}
            resizeMode="cover"
          />
          <View style={styles.playOverlayBadge}>
            <Ionicons name="play" size={FONT_SIZES.xs} color={COLORS.text} />
          </View>
        </View>

        <View style={styles.contentColumn}>
          <View style={styles.headerRow}>
            <Text style={styles.titleText} numberOfLines={2}>
              {exercise.name}
            </Text>
            <View style={styles.muscleBadge}>
              <Text style={styles.muscleBadgeText}>{exercise.muscleGroup}</Text>
            </View>
          </View>

          <Text style={styles.metaText} numberOfLines={1}>
            {exercise.equipmentLabel} • {exercise.difficulty}
          </Text>
          <Text style={styles.planText} numberOfLines={1}>
            {exercise.recommendedPlan}
          </Text>
        </View>
      </View>

      <View style={styles.footerRow}>
        <View style={styles.detailLinkRow}>
          <Ionicons
            name="play-circle-outline"
            size={FONT_SIZES.md}
            color={COLORS.secondary}
          />
          <Text style={styles.detailHintText}>Animasyonu ve Rehberi Gör</Text>
        </View>
        <Pressable
          onPress={() => onQuickAdd(exercise)}
          style={({ pressed }) => [
            styles.addButton,
            pressed && styles.addButtonPressed,
          ]}
        >
          <Ionicons name="add" size={FONT_SIZES.md} color={COLORS.text} />
          <Text style={styles.addButtonText}>Günlüğe Ekle</Text>
        </Pressable>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  cardPressed: {
    opacity: 0.88,
  },
  topSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    marginBottom: SPACING.sm,
  },
  thumbWrapper: {
    width: THUMB_SIZE,
    height: THUMB_SIZE,
    borderRadius: BORDER_RADIUS.md,
    overflow: 'hidden',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  thumbImage: {
    width: '100%',
    height: '100%',
  },
  playOverlayBadge: {
    position: 'absolute',
    right: SPACING.xs,
    bottom: SPACING.xs,
    width: PLAY_BADGE_SIZE,
    height: PLAY_BADGE_SIZE,
    borderRadius: BORDER_RADIUS.sm,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contentColumn: {
    flex: 1,
    gap: SPACING.xs,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: SPACING.xs,
  },
  titleText: {
    flex: 1,
    color: COLORS.text,
    fontSize: FONT_SIZES.md,
    fontWeight: '700',
  },
  muscleBadge: {
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.sm,
  },
  muscleBadgeText: {
    color: COLORS.primary,
    fontSize: FONT_SIZES.xs,
    fontWeight: '700',
  },
  metaText: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
  },
  planText: {
    color: COLORS.accent,
    fontSize: FONT_SIZES.xs,
    fontWeight: '700',
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  detailLinkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  detailHintText: {
    color: COLORS.secondary,
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.sm,
  },
  addButtonPressed: {
    opacity: 0.8,
  },
  addButtonText: {
    color: COLORS.text,
    fontSize: FONT_SIZES.xs,
    fontWeight: '700',
  },
});
