import * as ImagePicker from 'expo-image-picker';
import { Linking } from 'react-native';
import type { MediaPickResult } from '../types';

const IMAGE_PICKER_OPTIONS: ImagePicker.ImagePickerOptions = {
  mediaTypes: ['images'],
  allowsEditing: true,
  aspect: [4, 3],
  quality: 0.7,
};

export async function pickImageFromCamera(): Promise<MediaPickResult> {
  try {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (permission.status !== 'granted') {
      return {
        status: 'denied',
        message:
          'Kamera izni reddedildi. Fotoğraf çekebilmek için cihaz ayarlarından kamera iznini açabilirsiniz.',
      };
    }

    const result = await ImagePicker.launchCameraAsync(IMAGE_PICKER_OPTIONS);
    if (result.canceled || !result.assets || result.assets.length === 0) {
      return { status: 'cancelled' };
    }

    const selectedUri = result.assets[0]?.uri;
    if (!selectedUri) {
      return {
        status: 'error',
        message: 'Çekilen fotoğraf dosyası okunamadı. Lütfen tekrar deneyin.',
      };
    }

    return { status: 'success', uri: selectedUri };
  } catch (err: unknown) {
    return {
      status: 'error',
      message:
        err instanceof Error
          ? err.message
          : 'Kamera açılırken beklenmeyen bir hata oluştu.',
    };
  }
}

export async function pickImageFromGallery(): Promise<MediaPickResult> {
  try {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (permission.status !== 'granted') {
      return {
        status: 'denied',
        message:
          'Galeri izni reddedildi. Fotoğraf seçebilmek için cihaz ayarlarından fotoğraf erişimine izin verebilirsiniz.',
      };
    }

    const result =
      await ImagePicker.launchImageLibraryAsync(IMAGE_PICKER_OPTIONS);
    if (result.canceled || !result.assets || result.assets.length === 0) {
      return { status: 'cancelled' };
    }

    const selectedUri = result.assets[0]?.uri;
    if (!selectedUri) {
      return {
        status: 'error',
        message: 'Seçilen fotoğraf dosyası okunamadı. Lütfen tekrar deneyin.',
      };
    }

    return { status: 'success', uri: selectedUri };
  } catch (err: unknown) {
    return {
      status: 'error',
      message:
        err instanceof Error
          ? err.message
          : 'Galeri açılırken beklenmeyen bir hata oluştu.',
    };
  }
}

export async function openDeviceSettings(): Promise<void> {
  await Linking.openSettings();
}
