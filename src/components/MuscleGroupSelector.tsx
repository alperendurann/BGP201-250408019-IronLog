import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BORDER_RADIUS, COLORS, FONT_SIZES, SPACING } from '../constants/theme';

export interface MuscleGroupSelectorProps<T extends string> {
  options: readonly T[];
  selectedOption: T | null;
  onSelect: (option: T) => void;
  horizontal?: boolean;
  noMargin?: boolean;
}

const CHIP_HEIGHT = 36;

export default function MuscleGroupSelector<T extends string>({
  options,
  selectedOption,
  onSelect,
  horizontal = false,
  noMargin = false,
}: MuscleGroupSelectorProps<T>): React.JSX.Element {
  const chips = options.map((option) => {
    const isSelected = selectedOption !== null && option === selectedOption;
    return (
      <Pressable
        key={option}
        onPress={() => onSelect(option)}
        style={[styles.chip, isSelected && styles.chipSelected]}
      >
        {isSelected ? (
          <Ionicons name="checkmark-circle" size={FONT_SIZES.sm} color={COLORS.text} />
        ) : null}
        <Text
          numberOfLines={1}
          style={[styles.chipText, isSelected && styles.chipTextSelected]}
        >
          {option}
        </Text>
      </Pressable>
    );
  });

  if (horizontal) {
    return (
      <View style={styles.horizontalWrapper}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.scrollContainer}
          contentContainerStyle={styles.horizontalRow}
        >
          {chips}
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={[styles.wrapContainer, noMargin && styles.wrapNoMargin]}>
      {chips}
    </View>
  );
}

const styles = StyleSheet.create({
  horizontalWrapper: {
    height: CHIP_HEIGHT + SPACING.xs,
    justifyContent: 'center',
    marginBottom: SPACING.sm,
  },
  scrollContainer: {
    flexGrow: 0,
  },
  horizontalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    paddingRight: SPACING.md,
  },
  wrapContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  wrapNoMargin: {
    marginBottom: 0,
  },
  chip: {
    height: CHIP_HEIGHT,
    flexDirection: 'row',
    gap: SPACING.xs,
    backgroundColor: COLORS.surface,
    paddingHorizontal: SPACING.md,
    borderRadius: BORDER_RADIUS.pill,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipSelected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  chipText: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
  },
  chipTextSelected: {
    color: COLORS.text,
    fontWeight: '700',
  },
});
