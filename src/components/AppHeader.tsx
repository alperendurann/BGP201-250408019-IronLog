import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, FONT_SIZES, SPACING } from '../constants/theme';

export interface AppHeaderProps {
  title: string;
}

const BAR_HEIGHT = 48;

export default function AppHeader({ title }: AppHeaderProps): React.JSX.Element {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.headerContainer, { paddingTop: insets.top }]}>
      <View style={styles.barRow}>
        <Text numberOfLines={1} style={styles.titleText}>
          {title}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  barRow: {
    height: BAR_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.md,
  },
  titleText: {
    color: COLORS.text,
    fontSize: FONT_SIZES.lg,
    fontWeight: '800',
    textAlign: 'center',
  },
});
