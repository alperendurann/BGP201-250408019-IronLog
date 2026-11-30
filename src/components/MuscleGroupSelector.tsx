import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { BORDER_RADIUS, COLORS, FONT_SIZES, SPACING } from '../constants/theme';

export interface MuscleGroupSelectorProps<T extends string> {
  options: readonly T[];
  selectedOption: T;
  onSelect: (option: T) => void;
  horizontal?: boolean;
}

const CHIP_HEIGHT = 36;

export default function MuscleGroupSelector<T extends string>({
  options,
  selectedOption,
  onSelect,
  horizontal = false,
}: MuscleGroupSelectorProps<T>): React.JSX.Element {
  const chips = options.map((option) => {
    const isSelected = option === selectedOption;
    return (
      <Pressable
        key={option}
        onPress={() => onSelect(option)}
        style={[styles.chip, isSelected && styles.chipSelected]}
      >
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

  return <View style={styles.wrapContainer}>{chips}</View>;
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
  chip: {
    height: CHIP_HEIGHT,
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
