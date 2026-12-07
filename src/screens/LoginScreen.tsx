import React, { useRef, useState } from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import CustomButton from '../components/CustomButton';
import FormInput, { type TextInputRef } from '../components/FormInput';
import { BORDER_RADIUS, COLORS, FONT_SIZES, SPACING } from '../constants/theme';
import { useAuth } from '../hooks/useAuth';
import type { AuthStackScreenProps } from '../navigation/types';
import type { AuthFormErrors, LoginFormValues } from '../types';
import { hasValidationErrors, validateLoginForm } from '../utils/validation';

type Props = AuthStackScreenProps<'Login'>;
const LOGO_SIZE = 72;

export default function LoginScreen({ navigation }: Props): React.JSX.Element {
  const { login, isCloudMode } = useAuth();
  const [values, setValues] = useState<LoginFormValues>({ email: '', password: '' });
  const [errors, setErrors] = useState<AuthFormErrors>({});
  const [authError, setAuthError] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const passwordInputRef = useRef<TextInputRef>(null);

  const handleLogin = async (): Promise<void> => {
    Keyboard.dismiss();
    const validationErrors = validateLoginForm(values);
    if (hasValidationErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setAuthError('');
    try {
      await login(values.email, values.password);
    } catch (err: unknown) {
      setAuthError(
        err instanceof Error ? err.message : 'Giriş yapılırken bir hata oluştu.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFillSampleAccount = (): void => {
    setValues({ email: 'alperen@ornek.com', password: '123456' });
    setErrors({});
    setAuthError('');
  };

  return (
    <KeyboardAvoidingView
      style={styles.keyboardContainer}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.contentContainer}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.brandSection}>
          <View style={styles.logoCircle}>
            <Ionicons name="fitness-outline" size={FONT_SIZES.xxl} color={COLORS.primary} />
          </View>
          <Text style={styles.appTitle}>Antrenman Günlüğü</Text>
          <Text style={styles.appSubtitle}>
            Hesabına giriş yap veya yeni kullanıcı oluşturarak antrenmanlarını kaydet.
          </Text>
        </View>

        <View style={styles.formCard}>
          <View style={styles.cardHeaderRow}>
            <Text style={styles.cardTitle}>Kullanıcı Girişi</Text>
            {!isCloudMode ? (
              <Pressable onPress={handleFillSampleAccount} hitSlop={6}>
                <Text style={styles.sampleFillLink}>Örnek Hesabı Doldur</Text>
              </Pressable>
            ) : null}
          </View>

          {authError ? (
            <View style={styles.errorBanner}>
              <Text style={styles.errorBannerText}>{authError}</Text>
            </View>
          ) : null}

          <FormInput
            label="E-posta Adresi"
            value={values.email}
            onChangeText={(text) => {
              setValues((prev) => ({ ...prev, email: text }));
              setErrors((prev) => ({ ...prev, email: undefined }));
              setAuthError('');
            }}
            placeholder="sporcu@ornek.com"
            keyboardType="email-address"
            autoCapitalize="none"
            returnKeyType="next"
            onSubmitEditing={() => passwordInputRef.current?.focus()}
            errorMessage={errors.email}
          />

          <FormInput
            ref={passwordInputRef}
            label="Şifre"
            value={values.password}
            onChangeText={(text) => {
              setValues((prev) => ({ ...prev, password: text }));
              setErrors((prev) => ({ ...prev, password: undefined }));
              setAuthError('');
            }}
            placeholder="En az 6 karakter"
            secureTextEntry
            autoCapitalize="none"
            returnKeyType="done"
            onSubmitEditing={() => void handleLogin()}
            errorMessage={errors.password}
          />

          <View style={styles.buttonGroup}>
            <CustomButton
              title={isSubmitting ? 'Giriş Yapılıyor...' : 'Giriş Yap'}
              onPress={() => void handleLogin()}
              disabled={isSubmitting}
            />
            <CustomButton
              title="Yeni Kullanıcı Oluştur (Kayıt Ol)"
              variant="secondary"
              onPress={() => navigation.navigate('Register')}
              disabled={isSubmitting}
            />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  keyboardContainer: { flex: 1, backgroundColor: COLORS.background },
  contentContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: SPACING.lg,
  },
  brandSection: { alignItems: 'center', marginBottom: SPACING.xl },
  logoCircle: {
    width: LOGO_SIZE,
    height: LOGO_SIZE,
    borderRadius: BORDER_RADIUS.avatar,
    backgroundColor: COLORS.primarySoft,
    borderWidth: 2,
    borderColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.md,
  },
  appTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZES.xxl,
    fontWeight: '800',
    marginBottom: SPACING.xs,
    textAlign: 'center',
  },
  appSubtitle: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
    textAlign: 'center',
  },
  formCard: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  cardTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
  },
  sampleFillLink: {
    color: COLORS.secondary,
    fontSize: FONT_SIZES.xs,
    fontWeight: '700',
  },
  errorBanner: {
    backgroundColor: COLORS.errorSoft,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.error,
    marginBottom: SPACING.md,
  },
  errorBannerText: { color: COLORS.error, fontSize: FONT_SIZES.xs, fontWeight: '600' },
  buttonGroup: { gap: SPACING.sm, marginTop: SPACING.xs },
});
