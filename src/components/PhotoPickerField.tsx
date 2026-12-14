import React, { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BORDER_RADIUS, COLORS, FONT_SIZES, SPACING } from '../constants/theme';
import {
  openDeviceSettings,
  pickImageFromCamera,
  pickImageFromGallery,
} from '../services/mediaService';
import type { MediaPickResult } from '../types';

export interface PhotoPickerFieldProps {
  label: string;
  photoUri?: string;
  onChangePhoto: (uri: string | undefined) => void;
  compact?: boolean;
}

const PREVIEW_HEIGHT = 170;

export default function PhotoPickerField({
  label,
  photoUri,
  onChangePhoto,
  compact = false,
}: PhotoPickerFieldProps): React.JSX.Element {
  const [permissionMessage, setPermissionMessage] = useState<string>('');
  const [isDeniedState, setIsDeniedState] = useState<boolean>(false);
  const [isPicking, setIsPicking] = useState<boolean>(false);

  const handleMediaResult = (result: MediaPickResult): void => {
    if (result.status === 'success' && result.uri) {
      setPermissionMessage('');
      setIsDeniedState(false);
      onChangePhoto(result.uri);
      return;
    }
    if (result.status === 'denied') {
      setIsDeniedState(true);
      setPermissionMessage(result.message ?? 'Medya izni verilmedi.');
      return;
    }
    if (result.status === 'error') {
      setIsDeniedState(false);
      setPermissionMessage(result.message ?? 'Fotoğraf seçilirken hata oluştu.');
    }
  };

  const handlePickCamera = async (): Promise<void> => {
    setIsPicking(true);
    try {
      const result = await pickImageFromCamera();
      handleMediaResult(result);
    } finally {
      setIsPicking(false);
    }
  };

  const handlePickGallery = async (): Promise<void> => {
    setIsPicking(true);
    try {
      const result = await pickImageFromGallery();
      handleMediaResult(result);
    } finally {
      setIsPicking(false);
    }
  };

  return (
    <View style={[styles.container, compact && styles.compactContainer]}>
      {label ? <Text style={styles.label}>{label}</Text> : null}

      {photoUri && !compact ? (
        <View style={styles.previewWrapper}>
          <Image source={{ uri: photoUri }} style={styles.previewImage} resizeMode="cover" />
          <Pressable
            onPress={() => onChangePhoto(undefined)}
            style={styles.removeBadge}
          >
            <Ionicons name="trash-outline" size={FONT_SIZES.sm} color={COLORS.error} />
            <Text style={styles.removeBadgeText}>Kaldır</Text>
          </Pressable>
        </View>
      ) : null}

      <View style={styles.actionsRow}>
        <Pressable
          onPress={() => void handlePickCamera()}
          disabled={isPicking}
          style={({ pressed }) => [styles.actionButton, pressed && styles.actionPressed]}
        >
          <Ionicons name="camera-outline" size={FONT_SIZES.md} color={COLORS.primary} />
          <Text numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.85} style={styles.actionText}>
            {photoUri ? 'Kamera' : 'Kameradan Çek'}
          </Text>
        </Pressable>

        <Pressable
          onPress={() => void handlePickGallery()}
          disabled={isPicking}
          style={({ pressed }) => [styles.actionButton, pressed && styles.actionPressed]}
        >
          <Ionicons name="images-outline" size={FONT_SIZES.md} color={COLORS.secondary} />
          <Text numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.85} style={styles.actionText}>
            {photoUri ? 'Galeri' : 'Galeriden Seç'}
          </Text>
        </Pressable>
      </View>

      {photoUri && compact ? (
        <Pressable
          onPress={() => onChangePhoto(undefined)}
          style={styles.compactRemoveBtn}
        >
          <Ionicons name="trash-outline" size={FONT_SIZES.sm} color={COLORS.error} />
          <Text style={styles.removeBadgeText}>Profil Fotoğrafını Kaldır</Text>
        </Pressable>
      ) : null}

      {permissionMessage ? (
        <View style={styles.deniedBox}>
          <Text style={styles.deniedText}>{permissionMessage}</Text>
          {isDeniedState ? (
            <Pressable
              onPress={() => void openDeviceSettings()}
              style={styles.settingsButton}
            >
              <Ionicons name="settings-outline" size={FONT_SIZES.sm} color={COLORS.text} />
              <Text style={styles.settingsButtonText}>Cihaz Ayarlarını Aç</Text>
            </Pressable>
          ) : null}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: SPACING.md },
  compactContainer: { marginBottom: 0 },
  label: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    marginBottom: SPACING.sm,
  },
  previewWrapper: {
    borderRadius: BORDER_RADIUS.md,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.sm,
    backgroundColor: COLORS.surface,
  },
  previewImage: { width: '100%', height: PREVIEW_HEIGHT },
  removeBadge: {
    position: 'absolute',
    top: SPACING.sm,
    right: SPACING.sm,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    backgroundColor: COLORS.errorSoft,
    borderWidth: 1,
    borderColor: COLORS.error,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.sm,
  },
  removeBadgeText: { color: COLORS.error, fontSize: FONT_SIZES.xs, fontWeight: '700' },
  actionsRow: { flexDirection: 'row', gap: SPACING.sm },
  actionButton: {
    flex: 1,
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.xs,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: BORDER_RADIUS.md,
    paddingHorizontal: SPACING.sm,
  },
  actionPressed: { opacity: 0.8 },
  actionText: { color: COLORS.text, fontSize: FONT_SIZES.xs, fontWeight: '700' },
  compactRemoveBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.xs,
    marginTop: SPACING.sm,
    paddingVertical: SPACING.xs,
  },
  deniedBox: {
    marginTop: SPACING.sm,
    backgroundColor: COLORS.errorSoft,
    borderWidth: 1,
    borderColor: COLORS.error,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    gap: SPACING.sm,
  },
  deniedText: { color: COLORS.error, fontSize: FONT_SIZES.xs, fontWeight: '600' },
  settingsButton: {
    width: '100%',
    minHeight: 40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.xs,
    backgroundColor: COLORS.error,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs + 2,
    borderRadius: BORDER_RADIUS.sm,
  },
  settingsButtonText: { color: COLORS.text, fontSize: FONT_SIZES.xs, fontWeight: '700' },
});
