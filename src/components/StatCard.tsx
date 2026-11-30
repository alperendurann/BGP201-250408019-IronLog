import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BORDER_RADIUS, COLORS, FONT_SIZES, SPACING } from '../constants/theme';

export interface StatCardProps {
  label: string;
  value: string;
  iconName: keyof typeof Ionicons.glyphMap;
}

const ICON_BOX_SIZE = 36;

export default function StatCard({
  label,
  value,
  iconName,
}: StatCardProps): React.JSX.Element {
  return (
    <View style={styles.card}>
      <View style={styles.iconBadge}>
        <Ionicons name={iconName} size={FONT_SIZES.md} color={COLORS.primary} />
      </View>
      <Text
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.75}
        style={styles.valueText}
      >
        {value}
      </Text>
      <Text numberOfLines={1} style={styles.labelText}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'flex-start',
  },
  iconBadge: {
    width: ICON_BOX_SIZE,
    height: ICON_BOX_SIZE,
    borderRadius: BORDER_RADIUS.sm,
    backgroundColor: COLORS.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.sm,
  },
  valueText: {
    color: COLORS.text,
    fontSize: FONT_SIZES.lg,
    fontWeight: '800',
    marginBottom: SPACING.xs,
  },
  labelText: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.xs,
  },
});
