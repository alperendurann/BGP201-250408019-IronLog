import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { DefaultTheme, NavigationContainer, type Theme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { COLORS, FONT_SIZES } from '../constants/theme';
import { useAuth } from '../hooks/useAuth';
import EditWorkoutScreen from '../screens/EditWorkoutScreen';
import ExerciseDetailScreen from '../screens/ExerciseDetailScreen';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import WorkoutDetailScreen from '../screens/WorkoutDetailScreen';
import TabNavigator from './TabNavigator';
import type { AuthStackParamList, RootStackParamList } from './types';

const RootStack = createNativeStackNavigator<RootStackParamList>();
const AuthStack = createNativeStackNavigator<AuthStackParamList>();

const NAVIGATION_DARK_THEME: Theme = {
  ...DefaultTheme,
  dark: true,
  colors: {
    ...DefaultTheme.colors,
    primary: COLORS.primary,
    background: COLORS.background,
    card: COLORS.surface,
    text: COLORS.text,
    border: COLORS.border,
    notification: COLORS.accent,
  },
};

const SHARED_HEADER_OPTIONS = {
  headerTitleAlign: 'center' as const,
  headerShadowVisible: false,
  headerBackTitle: 'Geri',
  headerBackButtonDisplayMode: 'minimal' as const,
  headerStyle: { backgroundColor: COLORS.surface },
  headerTintColor: COLORS.text,
  headerTitleStyle: { fontWeight: '700' as const, fontSize: FONT_SIZES.lg },
  contentStyle: { backgroundColor: COLORS.background },
};

export default function AppNavigator(): React.JSX.Element {
  const { user, isAuthLoading } = useAuth();

  if (isAuthLoading) {
    return (
      <View style={styles.loadingScreen}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer theme={NAVIGATION_DARK_THEME}>
      {user ? (
        <RootStack.Navigator screenOptions={SHARED_HEADER_OPTIONS}>
          <RootStack.Screen
            name="MainTabs"
            component={TabNavigator}
            options={{ headerShown: false }}
          />
          <RootStack.Screen
            name="WorkoutDetail"
            component={WorkoutDetailScreen}
            options={{ title: 'Antrenman Detayı' }}
          />
          <RootStack.Screen
            name="EditWorkout"
            component={EditWorkoutScreen}
            options={{ title: 'Antrenmanı Düzenle' }}
          />
          <RootStack.Screen
            name="ExerciseDetail"
            component={ExerciseDetailScreen}
            options={{ title: 'Hareket Rehberi' }}
          />
        </RootStack.Navigator>
      ) : (
        <AuthStack.Navigator screenOptions={SHARED_HEADER_OPTIONS}>
          <AuthStack.Screen
            name="Login"
            component={LoginScreen}
            options={{ headerShown: false }}
          />
          <AuthStack.Screen
            name="Register"
            component={RegisterScreen}
            options={{ title: 'Hesap Oluştur' }}
          />
        </AuthStack.Navigator>
      )}
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  loadingScreen: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
