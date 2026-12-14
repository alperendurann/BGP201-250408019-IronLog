import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Animated,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BORDER_RADIUS, COLORS, FONT_SIZES, SPACING } from '../constants/theme';

export interface ExerciseAnimationPlayerProps {
  frameUrls: readonly [string, string];
}

const STAGE_HEIGHT = 240;
const CONTROL_HEIGHT = 36;
const NORMAL_INTERVAL_MS = 950;
const SLOW_INTERVAL_MS = 1600;
const FADE_DURATION_MS = 260;

export default function ExerciseAnimationPlayer({
  frameUrls,
}: ExerciseAnimationPlayerProps): React.JSX.Element {
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isSlowMode, setIsSlowMode] = useState<boolean>(false);
  const [activeFrame, setActiveFrame] = useState<0 | 1>(0);
  const [firstLoaded, setFirstLoaded] = useState<boolean>(false);
  const [secondLoaded, setSecondLoaded] = useState<boolean>(false);
  const [hasImageError, setHasImageError] = useState<boolean>(false);

  const secondFrameOpacity = useRef(new Animated.Value(0)).current;

  const isReady = firstLoaded && secondLoaded;

  useEffect(() => {
    Animated.timing(secondFrameOpacity, {
      toValue: activeFrame === 1 ? 1 : 0,
      duration: FADE_DURATION_MS,
      useNativeDriver: true,
    }).start();
  }, [activeFrame, secondFrameOpacity]);

  useEffect(() => {
    if (!isPlaying || !isReady || hasImageError) {
      return;
    }

    const intervalMs = isSlowMode ? SLOW_INTERVAL_MS : NORMAL_INTERVAL_MS;
    const timerId = setInterval(() => {
      setActiveFrame((prev) => (prev === 0 ? 1 : 0));
    }, intervalMs);

    return () => {
      clearInterval(timerId);
    };
  }, [isPlaying, isSlowMode, isReady, hasImageError]);

  const handleSelectFrame = (frameIndex: 0 | 1): void => {
    setIsPlaying(false);
    setActiveFrame(frameIndex);
  };

  return (
    <View style={styles.wrapper}>
      <View style={styles.stage}>
        {hasImageError ? (
          <View style={styles.fallbackBox}>
            <Ionicons
              name="videocam-off-outline"
              size={FONT_SIZES.xxl}
              color={COLORS.textMuted}
            />
            <Text style={styles.fallbackText}>
              Hareket animasyonu şu an görüntülenemiyor.
            </Text>
          </View>
        ) : (
          <>
            <Image
              source={{ uri: frameUrls[0] }}
              style={styles.frameImage}
              resizeMode="cover"
              onLoad={() => setFirstLoaded(true)}
              onError={() => setHasImageError(true)}
            />
            <Animated.Image
              source={{ uri: frameUrls[1] }}
              style={[styles.frameImage, { opacity: secondFrameOpacity }]}
              resizeMode="cover"
              onLoad={() => setSecondLoaded(true)}
              onError={() => setHasImageError(true)}
            />

            {!isReady ? (
              <View style={styles.loadingOverlay}>
                <ActivityIndicator size="large" color={COLORS.primary} />
                <Text style={styles.loadingText}>Animasyon hazırlanıyor...</Text>
              </View>
            ) : (
              <View style={styles.phaseBadge}>
                <View
                  style={[
                    styles.liveDot,
                    activeFrame === 1 && styles.liveDotPeak,
                  ]}
                />
                <Text style={styles.phaseText}>
                  {activeFrame === 0
                    ? '1. Aşama: Başlangıç'
                    : '2. Aşama: Tepe Sıkıştırma'}
                </Text>
              </View>
            )}
          </>
        )}
      </View>

      <View style={styles.controlsBar}>
        <Pressable
          onPress={() => setIsPlaying((prev) => !prev)}
          style={styles.playButton}
        >
          <Ionicons
            name={isPlaying ? 'pause' : 'play'}
            size={FONT_SIZES.sm}
            color={COLORS.text}
          />
          <Text style={styles.playButtonText}>
            {isPlaying ? 'Duraklat' : 'Oynat'}
          </Text>
        </Pressable>

        <View style={styles.stepGroup}>
          <Pressable
            onPress={() => handleSelectFrame(0)}
            style={[
              styles.stepButton,
              activeFrame === 0 && styles.stepButtonActive,
            ]}
          >
            <Text
              style={[
                styles.stepButtonText,
                activeFrame === 0 && styles.stepButtonTextActive,
              ]}
            >
              1. Kare
            </Text>
          </Pressable>
          <Pressable
            onPress={() => handleSelectFrame(1)}
            style={[
              styles.stepButton,
              activeFrame === 1 && styles.stepButtonActive,
            ]}
          >
            <Text
              style={[
                styles.stepButtonText,
                activeFrame === 1 && styles.stepButtonTextActive,
              ]}
            >
              2. Kare
            </Text>
          </Pressable>
        </View>

        <Pressable
          onPress={() => setIsSlowMode((prev) => !prev)}
          style={[styles.speedButton, isSlowMode && styles.speedButtonActive]}
        >
          <Text
            style={[
              styles.speedButtonText,
              isSlowMode && styles.speedButtonTextActive,
            ]}
          >
            {isSlowMode ? 'Yavaş' : 'Orta Hız'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  stage: {
    width: '100%',
    height: STAGE_HEIGHT,
    backgroundColor: COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  frameImage: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, width: '100%', height: '100%' },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
  },
  loadingText: { color: COLORS.textSecondary, fontSize: FONT_SIZES.xs, fontWeight: '600' },
  phaseBadge: {
    position: 'absolute',
    top: SPACING.sm,
    left: SPACING.sm,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    backgroundColor: COLORS.surface,
    paddingHorizontal: SPACING.sm + SPACING.xs,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.pill,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  liveDot: { width: SPACING.sm, height: SPACING.sm, borderRadius: BORDER_RADIUS.xs, backgroundColor: COLORS.secondary },
  liveDotPeak: { backgroundColor: COLORS.accent },
  phaseText: { color: COLORS.text, fontSize: FONT_SIZES.xs, fontWeight: '700' },
  fallbackBox: { alignItems: 'center', justifyContent: 'center', padding: SPACING.lg, gap: SPACING.sm },
  fallbackText: { color: COLORS.textSecondary, fontSize: FONT_SIZES.sm, textAlign: 'center' },
  controlsBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SPACING.sm + SPACING.xs,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    gap: SPACING.xs,
  },
  playButton: {
    height: CONTROL_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.md,
    borderRadius: BORDER_RADIUS.sm,
  },
  playButtonText: { color: COLORS.text, fontSize: FONT_SIZES.xs, fontWeight: '700' },
  stepGroup: { flexDirection: 'row', alignItems: 'center', gap: SPACING.xs },
  stepButton: {
    height: CONTROL_HEIGHT,
    paddingHorizontal: SPACING.sm + SPACING.xs,
    borderRadius: BORDER_RADIUS.sm,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepButtonActive: { borderColor: COLORS.primary, backgroundColor: COLORS.primarySoft },
  stepButtonText: { color: COLORS.textSecondary, fontSize: FONT_SIZES.xs, fontWeight: '600' },
  stepButtonTextActive: { color: COLORS.primary, fontWeight: '700' },
  speedButton: {
    height: CONTROL_HEIGHT,
    paddingHorizontal: SPACING.sm + SPACING.xs,
    borderRadius: BORDER_RADIUS.sm,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  speedButtonActive: { borderColor: COLORS.accent, backgroundColor: COLORS.accentSoft },
  speedButtonText: { color: COLORS.textSecondary, fontSize: FONT_SIZES.xs, fontWeight: '600' },
  speedButtonTextActive: { color: COLORS.accent, fontWeight: '700' },
});
