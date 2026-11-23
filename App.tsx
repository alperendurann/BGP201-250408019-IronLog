import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS, FONT_SIZES, SPACING } from './src/constants/theme';

export default function App(): React.JSX.Element {
  return (
    <View style={styles.container}>
      <Text style={styles.titleText}>IronLog</Text>
      <Text style={styles.subtitleText}>Kurulum Tamamlandı</Text>
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.md,
  },
  titleText: {
    color: COLORS.primary,
    fontSize: FONT_SIZES.xxl,
    fontWeight: 'bold',
    marginBottom: SPACING.sm,
  },
  subtitleText: {
    color: COLORS.text,
    fontSize: FONT_SIZES.md,
  },
});
