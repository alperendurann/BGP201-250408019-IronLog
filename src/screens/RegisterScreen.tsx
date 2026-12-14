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
import CustomButton from '../components/CustomButton';
import FormInput, { type TextInputRef } from '../components/FormInput';
import { BORDER_RADIUS, COLORS, FONT_SIZES, SPACING } from '../constants/theme';
import { useAuth } from '../hooks/useAuth';
import type { AuthStackScreenProps } from '../navigation/types';
import type { AuthFormErrors, RegisterFormValues } from '../types';
import { hasValidationErrors, validateRegisterForm } from '../utils/validation';

type Props = AuthStackScreenProps<'Register'>;

const INITIAL_VALUES: RegisterFormValues = {
  fullName: '',
  email: '',
  password: '',
  confirmPassword: '',
};

export default function RegisterScreen({ navigation }: Props): React.JSX.Element {
  const { register } = useAuth();
  const [values, setValues] = useState<RegisterFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<AuthFormErrors>({});
  const [authError, setAuthError] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const emailRef = useRef<TextInputRef>(null);
  const passwordRef = useRef<TextInputRef>(null);
  const confirmRef = useRef<TextInputRef>(null);

  const updateField = <K extends keyof RegisterFormValues>(
    field: K,
    value: RegisterFormValues[K]
  ): void => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    setAuthError('');
  };

  const handleRegister = async (): Promise<void> => {
    Keyboard.dismiss();
    const validationErrors = validateRegisterForm(values);
    if (hasValidationErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setAuthError('');
    try {
      await register(values.fullName, values.email, values.password);
    } catch (err: unknown) {
      setAuthError(
        err instanceof Error ? err.message : 'Kayıt işlemi sırasında bir hata oluştu.'
      );
    } finally {
      setIsSubmitting(false);
    }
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
        <Text style={styles.heading}>Yeni Sporcu Hesabı</Text>
        <Text style={styles.subheading}>
          Antrenman kayıtlarını kişisel hesabında güvenle saklamak için kayıt ol.
        </Text>

        <View style={styles.formCard}>
          {authError ? (
            <View style={styles.errorBanner}>
              <Text style={styles.errorBannerText}>{authError}</Text>
            </View>
          ) : null}

          <FormInput
            label="Ad Soyad *"
            value={values.fullName}
            onChangeText={(t) => updateField('fullName', t)}
            placeholder="Adınız ve soyadınız"
            autoCapitalize="words"
            returnKeyType="next"
            onSubmitEditing={() => emailRef.current?.focus()}
            errorMessage={errors.fullName}
          />

          <FormInput
            ref={emailRef}
            label="E-posta Adresi *"
            value={values.email}
            onChangeText={(t) => updateField('email', t)}
            placeholder="sporcu@ornek.com"
            keyboardType="email-address"
            autoCapitalize="none"
            returnKeyType="next"
            onSubmitEditing={() => passwordRef.current?.focus()}
            errorMessage={errors.email}
          />

          <FormInput
            ref={passwordRef}
            label="Şifre *"
            value={values.password}
            onChangeText={(t) => updateField('password', t)}
            placeholder="En az 6 karakter"
            secureTextEntry
            autoCapitalize="none"
            returnKeyType="next"
            onSubmitEditing={() => confirmRef.current?.focus()}
            errorMessage={errors.password}
          />

          <FormInput
            ref={confirmRef}
            label="Şifre Tekrarı *"
            value={values.confirmPassword}
            onChangeText={(t) => updateField('confirmPassword', t)}
            placeholder="Şifreni tekrar gir"
            secureTextEntry
            autoCapitalize="none"
            returnKeyType="done"
            onSubmitEditing={() => void handleRegister()}
            errorMessage={errors.confirmPassword}
          />

          <CustomButton
            title={isSubmitting ? 'Hesap Oluşturuluyor...' : 'Kayıt Ol ve Başla'}
            onPress={() => void handleRegister()}
            disabled={isSubmitting}
          />
        </View>

        <Pressable onPress={() => navigation.goBack()} style={styles.switchRow}>
          <Text style={styles.switchLabel}>Zaten hesabın var mı? </Text>
          <Text style={styles.switchLink}>Giriş Yap</Text>
        </Pressable>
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
  heading: {
    color: COLORS.text,
    fontSize: FONT_SIZES.xxl,
    fontWeight: '800',
    marginBottom: SPACING.xs,
  },
  subheading: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
    marginBottom: SPACING.lg,
  },
  formCard: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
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
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: SPACING.lg,
    paddingVertical: SPACING.sm,
  },
  switchLabel: { color: COLORS.textSecondary, fontSize: FONT_SIZES.sm },
  switchLink: { color: COLORS.primary, fontSize: FONT_SIZES.sm, fontWeight: '700' },
});
