import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { BORDER_RADIUS, COLORS, FONT_SIZES, SPACING } from '../constants/theme';
import AddWorkoutScreen from '../screens/AddWorkoutScreen';
import ExercisesScreen from '../screens/ExercisesScreen';
import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';
import WorkoutListScreen from '../screens/WorkoutListScreen';
import type { MainTabParamList } from './types';

const Tab = createBottomTabNavigator<MainTabParamList>();
const HEADER_BUTTON_SIZE = 36;

function getTabIconName(
  routeName: keyof MainTabParamList,
  focused: boolean
): keyof typeof Ionicons.glyphMap {
  switch (routeName) {
    case 'Home':
      return focused ? 'home' : 'home-outline';
    case 'Workouts':
      return focused ? 'barbell' : 'barbell-outline';
    case 'Exercises':
      return focused ? 'compass' : 'compass-outline';
    case 'AddWorkout':
      return focused ? 'add-circle' : 'add-circle-outline';
    case 'Profile':
      return focused ? 'person' : 'person-outline';
  }
}

export default function TabNavigator(): React.JSX.Element {
  return (
    <Tab.Navigator
      screenOptions={({ route, navigation }) => ({
        headerTitleAlign: 'center',
        headerShadowVisible: false,
        headerStyle: {
          backgroundColor: COLORS.surface,
          borderBottomWidth: 1,
          borderBottomColor: COLORS.border,
        },
        headerTintColor: COLORS.text,
        headerTitleStyle: {
          fontWeight: '700',
          fontSize: FONT_SIZES.lg,
        },
        headerRight: () =>
          route.name !== 'Profile' ? (
            <Pressable
              onPress={() => navigation.navigate('Profile')}
              hitSlop={8}
              style={({ pressed }) => [
                styles.headerActionButton,
                pressed && styles.headerActionPressed,
              ]}
            >
              <Ionicons
                name="options-outline"
                size={FONT_SIZES.md}
                color={COLORS.textSecondary}
              />
            </Pressable>
          ) : null,
        tabBarStyle: {
          backgroundColor: COLORS.surface,
          borderTopColor: COLORS.border,
          borderTopWidth: 1,
        },
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textMuted,
        tabBarLabelStyle: {
          fontSize: FONT_SIZES.xs,
          fontWeight: '600',
        },
        tabBarIcon: ({ focused, color, size }) => (
          <Ionicons
            name={getTabIconName(route.name, focused)}
            size={size}
            color={color}
          />
        ),
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: 'IronLog' }}
      />
      <Tab.Screen
        name="Workouts"
        component={WorkoutListScreen}
        options={{ title: 'Günlük' }}
      />
      <Tab.Screen
        name="Exercises"
        component={ExercisesScreen}
        options={{ title: 'Keşfet' }}
      />
      <Tab.Screen
        name="AddWorkout"
        component={AddWorkoutScreen}
        options={{ title: 'Antrenman Ekle' }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ title: 'Profil ve Hedefler' }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  headerActionButton: {
    width: HEADER_BUTTON_SIZE,
    height: HEADER_BUTTON_SIZE,
    borderRadius: BORDER_RADIUS.pill,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  headerActionPressed: {
    opacity: 0.75,
  },
});
