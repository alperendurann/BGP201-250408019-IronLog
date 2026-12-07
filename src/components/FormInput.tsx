import React, { forwardRef, useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  type KeyboardTypeOptions,
  type ReturnKeyTypeOptions,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BORDER_RADIUS, COLORS, FONT_SIZES, SPACING } from '../constants/theme';

export interface FormInputProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder: string;
  errorMessage?: string;
  keyboardType?: KeyboardTypeOptions;
  returnKeyType?: ReturnKeyTypeOptions;
  onSubmitEditing?: () => void;
  blurOnSubmit?: boolean;
  multiline?: boolean;
  secureTextEntry?: boolean;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
}

export type TextInputRef = React.ComponentRef<typeof TextInput>;

const FormInput = forwardRef<TextInputRef, FormInputProps>(function FormInput(
  {
    label,
    value,
    onChangeText,
    placeholder,
    errorMessage,
    keyboardType = 'default',
    returnKeyType = 'next',
    onSubmitEditing,
    blurOnSubmit = false,
    multiline = false,
    secureTextEntry = false,
    autoCapitalize = 'sentences',
  },
  ref
): React.JSX.Element {
  const [isPasswordVisible, setIsPasswordVisible] = useState<boolean>(false);
  const shouldHideText = secureTextEntry && !isPasswordVisible;

  return (
    <View style={styles.fieldContainer}>
      <Text numberOfLines={1} style={styles.label}>
        {label}
      </Text>
      <View
        style={[
          styles.inputWrapper,
          multiline && styles.multilineWrapper,
          Boolean(errorMessage) && styles.inputError,
        ]}
      >
        <TextInput
          ref={ref}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={COLORS.textMuted}
          keyboardType={keyboardType}
          returnKeyType={returnKeyType}
          onSubmitEditing={onSubmitEditing}
          blurOnSubmit={blurOnSubmit}
          multiline={multiline}
          secureTextEntry={shouldHideText}
          autoCapitalize={autoCapitalize}
          style={[styles.input, multiline && styles.multilineInput]}
        />
        {secureTextEntry ? (
          <Pressable
            onPress={() => setIsPasswordVisible((prev) => !prev)}
            hitSlop={8}
            style={styles.eyeButton}
          >
            <Ionicons
              name={isPasswordVisible ? 'eye-off-outline' : 'eye-outline'}
              size={FONT_SIZES.lg}
              color={COLORS.textSecondary}
            />
          </Pressable>
        ) : null}
      </View>
      {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}
    </View>
  );
});

const styles = StyleSheet.create({
  fieldContainer: { marginBottom: SPACING.md },
  label: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    marginBottom: SPACING.xs,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.md,
  },
  multilineWrapper: { alignItems: 'flex-start' },
  input: {
    flex: 1,
    color: COLORS.text,
    fontSize: FONT_SIZES.md,
    paddingVertical: SPACING.sm + SPACING.xs,
  },
  multilineInput: {
    minHeight: SPACING.xxl * 2,
    textAlignVertical: 'top',
  },
  eyeButton: { paddingLeft: SPACING.sm },
  inputError: {
    borderColor: COLORS.error,
    backgroundColor: COLORS.errorSoft,
  },
  errorText: {
    color: COLORS.error,
    fontSize: FONT_SIZES.xs,
    marginTop: SPACING.xs,
    fontWeight: '500',
  },
});

export default FormInput;
