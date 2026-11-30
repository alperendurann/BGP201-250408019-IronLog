import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BORDER_RADIUS, COLORS, FONT_SIZES, SPACING } from '../constants/theme';

export interface StatCardProps {
  label: string;
  value: string;
  iconName: keyof typeof Ionicons.glyphMap;
}

export default function StatCard({
  label,
  value,
  iconName,
}: StatCardProps): React.JSX.Element {
  return (
    <View style={styles.card}>
      <View style={styles.iconBadge}>
        <Ionicons name={iconName} size={FONT_SIZES.lg} color={COLORS.primary} />
      </View>
      <Text style={styles.valueText}>{value}</Text>
      <Text style={styles.labelText}>{label}</Text>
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
  },
  iconBadge: {
    width: SPACING.xl + SPACING.xs,
    height: SPACING.xl + SPACING.xs,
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
