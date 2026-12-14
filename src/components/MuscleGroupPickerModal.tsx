import React from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BORDER_RADIUS, COLORS, FONT_SIZES, SPACING } from '../constants/theme';
import { MUSCLE_GROUPS } from '../context/WorkoutContext';
import type { MuscleGroup } from '../types';
import CustomButton from './CustomButton';

export interface MuscleGroupPickerModalProps {
  visible: boolean;
  title?: string;
  subtitle?: string;
  recommendedGroup?: MuscleGroup | null;
  onSelectGroup: (group: MuscleGroup) => void;
  onClose: () => void;
}

const MODAL_MAX_LIST_HEIGHT = 340;
const CLOSE_HIT_SLOP = 10;

export default function MuscleGroupPickerModal({
  visible,
  title = 'Hangi Kas Grubuna Eklemek İstiyorsun?',
  subtitle,
  recommendedGroup = null,
  onSelectGroup,
  onClose,
}: MuscleGroupPickerModalProps): React.JSX.Element {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.modalCard} onPress={() => undefined}>
          <View style={styles.headerRow}>
            <Text style={styles.titleText}>{title}</Text>
            <Pressable
              onPress={onClose}
              hitSlop={CLOSE_HIT_SLOP}
              style={styles.closeButton}
            >
              <Ionicons name="close" size={FONT_SIZES.lg} color={COLORS.textSecondary} />
            </Pressable>
          </View>

          {subtitle ? <Text style={styles.subtitleText}>{subtitle}</Text> : null}

          <ScrollView
            bounces={false}
            style={styles.listScroll}
            contentContainerStyle={styles.listContent}
          >
            {MUSCLE_GROUPS.map((group) => {
              const isRecommended = recommendedGroup === group;
              return (
                <Pressable
                  key={group}
                  onPress={() => onSelectGroup(group)}
                  style={({ pressed }) => [
                    styles.groupRow,
                    isRecommended && styles.groupRowRecommended,
                    pressed && styles.groupRowPressed,
                  ]}
                >
                  <Text style={styles.groupName}>{group}</Text>
                  <View style={styles.rowRight}>
                    {isRecommended ? (
                      <View style={styles.recommendedBadge}>
                        <Text style={styles.recommendedBadgeText}>Önerilen</Text>
                      </View>
                    ) : null}
                    <Ionicons
                      name="chevron-forward"
                      size={FONT_SIZES.md}
                      color={isRecommended ? COLORS.primary : COLORS.textMuted}
                    />
                  </View>
                </Pressable>
              );
            })}
          </ScrollView>

          <CustomButton title="Vazgeç" variant="secondary" onPress={onClose} />
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: COLORS.overlay,
    justifyContent: 'center',
    padding: SPACING.lg,
  },
  modalCard: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.lg,
    gap: SPACING.md,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  titleText: {
    flex: 1,
    color: COLORS.text,
    fontSize: FONT_SIZES.lg,
    fontWeight: '800',
  },
  closeButton: {
    padding: SPACING.xs,
  },
  subtitleText: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
  },
  listScroll: {
    maxHeight: MODAL_MAX_LIST_HEIGHT,
  },
  listContent: {
    gap: SPACING.sm,
  },
  groupRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm + SPACING.xs,
  },
  groupRowRecommended: {
    backgroundColor: COLORS.primarySoft,
    borderColor: COLORS.primary,
  },
  groupRowPressed: {
    opacity: 0.85,
  },
  groupName: {
    color: COLORS.text,
    fontSize: FONT_SIZES.md,
    fontWeight: '700',
  },
  rowRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  recommendedBadge: {
    backgroundColor: COLORS.accentSoft,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.sm,
  },
  recommendedBadgeText: {
    color: COLORS.accent,
    fontSize: FONT_SIZES.xs,
    fontWeight: '700',
  },
});
